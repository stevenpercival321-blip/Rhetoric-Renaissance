import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { serveStatic } from "./static";
import { createServer } from "http";
import { runMigrations } from 'stripe-replit-sync';
import { getStripeSync } from "./stripeClient";
import { WebhookHandlers } from "./webhookHandlers";
import { startReminderCron } from "./reminderCron";
import { storage } from "./storage";

const app = express();
const httpServer = createServer(app);

declare module "http" {
  interface IncomingMessage {
    rawBody: unknown;
  }
}

export function log(message: string, source = "express") {
  const formattedTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  console.log(`${formattedTime} [${source}] ${message}`);
}

async function initStripe() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    console.log('DATABASE_URL not found, skipping Stripe initialization');
    return;
  }

  try {
    console.log('Initializing Stripe schema...');
    await runMigrations({
      databaseUrl,
      schema: 'stripe'
    } as any);
    console.log('Stripe schema ready');

    const stripeSync = await getStripeSync();

    console.log('Setting up managed webhook...');
    const webhookBaseUrl = `https://${process.env.REPLIT_DOMAINS?.split(',')[0]}`;
    const { webhook, uuid } = await stripeSync.findOrCreateManagedWebhook(
      `${webhookBaseUrl}/api/stripe/webhook`,
      {
        enabled_events: ['*'],
        description: 'Managed webhook for Stripe sync',
      }
    );
    console.log(`Webhook configured: ${webhook.url} (UUID: ${uuid})`);

    console.log('Syncing Stripe data...');
    stripeSync.syncBackfill()
      .then(() => {
        console.log('Stripe data synced');
      })
      .catch((err: any) => {
        console.error('Error syncing Stripe data:', err);
      });
  } catch (error) {
    console.error('Failed to initialize Stripe:', error);
  }
}

(async () => {
  // Health check endpoint - responds immediately before any other setup
  app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok', timestamp: Date.now() });
  });

  // Redirect HTTP → HTTPS and non-www → www in production
  if (process.env.NODE_ENV === 'production') {
    app.use((req, res, next) => {
      const host = req.get('host') || '';
      const proto = req.get('x-forwarded-proto') || 'https';
      const cleanHost = host.replace(/:443$/, '').replace(/:80$/, '');
      const isHttp = proto === 'http';
      const isNonWww = cleanHost === 'witandword.co.uk';
      if (isHttp || isNonWww) {
        return res.redirect(301, `https://www.witandword.co.uk${req.originalUrl}`);
      }
      next();
    });
  }

  // Register Stripe webhook route BEFORE express.json()
  app.post(
    '/api/stripe/webhook/:uuid',
    express.raw({ type: 'application/json' }),
    async (req, res) => {
      const signature = req.headers['stripe-signature'];

      if (!signature) {
        return res.status(400).json({ error: 'Missing stripe-signature' });
      }

      try {
        const sig = Array.isArray(signature) ? signature[0] : signature;

        if (!Buffer.isBuffer(req.body)) {
          console.error('Webhook body is not a Buffer');
          return res.status(500).json({ error: 'Webhook processing error' });
        }

        const { uuid } = req.params;
        await WebhookHandlers.processWebhook(req.body as Buffer, sig, uuid);

        // Process entitlement changes synchronously so that if this throws,
        // the webhook returns 400 and Stripe will retry — preventing silent loss.
        await WebhookHandlers.processEntitlementEvent(req.body as Buffer);

        res.status(200).json({ received: true });
      } catch (error: any) {
        console.error('Webhook error:', error.message);
        res.status(400).json({ error: 'Webhook processing error' });
      }
    }
  );

  // Now apply JSON middleware for all other routes
  app.use(
    express.json({
      verify: (req, _res, buf) => {
        req.rawBody = buf;
      },
    }),
  );
  app.use(express.urlencoded({ extended: false }));

  // CSRF protection: enforce Origin header validation for state-changing requests.
  // The session cookie uses SameSite=None so it is sent cross-origin, meaning
  // without this check any website could silently trigger authenticated actions.
  app.use((req: Request, res: Response, next: NextFunction) => {
    const method = req.method.toUpperCase();
    if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') {
      return next();
    }
    // Stripe webhook is verified by its own cryptographic signature.
    if (req.path.startsWith('/api/stripe/webhook')) {
      return next();
    }

    const origin = req.get('Origin');
    const referer = req.get('Referer');
    const source = origin || referer;

    if (process.env.NODE_ENV === 'production') {
      const allowed = ['https://www.witandword.co.uk', 'https://witandword.co.uk'];
      if (!source) {
        return res.status(403).json({ message: "Forbidden" });
      }
      const valid = allowed.some(a => source === a || source.startsWith(a + '/'));
      if (!valid) {
        return res.status(403).json({ message: "Forbidden" });
      }
    }
    // In development/staging any origin is permitted.
    next();
  });

  // Logging middleware
  app.use((req, res, next) => {
    const start = Date.now();
    const path = req.path;
    let capturedJsonResponse: Record<string, any> | undefined = undefined;

    const originalResJson = res.json;
    res.json = function (bodyJson, ...args) {
      capturedJsonResponse = bodyJson;
      return originalResJson.apply(res, [bodyJson, ...args]);
    };

    res.on("finish", () => {
      const duration = Date.now() - start;
      if (path.startsWith("/api")) {
        let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
        if (capturedJsonResponse) {
          logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
        }

        log(logLine);
      }
    });

    next();
  });

  // Payment event ordering must be available before checkout or webhooks can arrive.
  await storage.ensureStripeEntitlementEventTable();
  await registerRoutes(httpServer, app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  if (process.env.NODE_ENV === "production") {
    serveStatic(app);
  } else {
    const { setupVite } = await import("./vite");
    await setupVite(httpServer, app);
  }

  const port = parseInt(process.env.PORT || "5000", 10);
  
  // Start listening FIRST, then run expensive background tasks
  httpServer.listen(
    {
      port,
      host: "0.0.0.0",
      reusePort: true,
    },
    () => {
      log(`serving on port ${port}`);
      
      // Defer expensive startup operations to run AFTER server is ready
      setTimeout(() => {
        // Initialize Stripe in background (don't block server)
        initStripe().catch(err => {
          console.error('Stripe initialization error:', err);
        });
        
        // Start the email reminder cron job
        startReminderCron();
        
        // Seed badges (idempotent - will skip if already exist)
        storage.seedBadges().catch(err => {
          console.error('Badge seeding error:', err);
        });
      }, 100);
    },
  );
})();
