import { getStripeSync } from './stripeClient';
import { storage } from './storage';

export class WebhookHandlers {
  static async processWebhook(payload: Buffer, signature: string, uuid: string): Promise<void> {
    if (!Buffer.isBuffer(payload)) {
      throw new Error(
        'STRIPE WEBHOOK ERROR: Payload must be a Buffer. ' +
        'Received type: ' + typeof payload + '. ' +
        'This usually means express.json() parsed the body before reaching this handler. ' +
        'FIX: Ensure webhook route is registered BEFORE app.use(express.json()).'
      );
    }

    const sync = await getStripeSync();
    await sync.processWebhook(payload, signature, uuid);
  }

  // Called after stripeSync has verified and processed the event.
  // Handles entitlement lifecycle: subscription changes and refunds.
  // Errors propagate so the webhook endpoint can return 400 and allow Stripe to retry.
  static async processEntitlementEvent(payload: Buffer): Promise<void> {
    const event = JSON.parse(payload.toString('utf8'));
    const type: string = event.type;
    const data = event.data?.object as any;

    if (!data) return;

    switch (type) {
      case 'customer.subscription.deleted': {
        // Subscription fully canceled — revoke premium immediately
        const customerId: string = data.customer;
        if (customerId) {
          const user = await storage.getUserByStripeCustomerId(customerId);
          if (user && user.isPremium && user.premiumProductType === 'subscription') {
            console.log(`[Webhook] Revoking premium for user ${user.id} — subscription deleted`);
            await storage.revokePremium(user.id);
          }
        }
        break;
      }

      case 'customer.subscription.updated': {
        const customerId: string = data.customer;
        const status: string = data.status;
        const periodEnd: number = data.current_period_end;

        if (!customerId) break;
        const user = await storage.getUserByStripeCustomerId(customerId);
        if (!user) break;

        if (status === 'canceled' || status === 'unpaid') {
          // Subscription is no longer usable — revoke premium
          if (user.isPremium && user.premiumProductType === 'subscription') {
            console.log(`[Webhook] Revoking premium for user ${user.id} — subscription status: ${status}`);
            await storage.revokePremium(user.id);
          }
        } else if (status === 'active' || status === 'trialing') {
          // Subscription renewed or updated — keep period end in sync
          if (periodEnd) {
            await storage.updateSubscriptionPeriodEnd(user.id, new Date(periodEnd * 1000));
          }
        }
        break;
      }

      case 'charge.refunded': {
        // A charge was refunded — revoke premium for this customer (covers both lifetime and subscription)
        const customerId: string = data.customer;
        if (customerId) {
          const user = await storage.getUserByStripeCustomerId(customerId);
          if (user && user.isPremium) {
            console.log(`[Webhook] Revoking premium for user ${user.id} — charge refunded`);
            await storage.revokePremium(user.id);
          }
        }
        break;
      }

      default:
        // No entitlement action needed for other event types
        break;
    }
  }
}
