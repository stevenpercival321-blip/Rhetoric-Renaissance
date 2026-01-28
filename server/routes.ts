import type { Express, Request, Response, NextFunction } from "express";
import { type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replit_integrations/auth";
import { insertQuizResultSchema, insertUserProgressSchema, flashcardReviewSchema, createChallengeSchema, submitChallengeScoreSchema, requestMagicLinkSchema, submitFigureReportSchema, submitQuoteSuggestionSchema, TARGET_EXAMPLES_PER_FIGURE } from "@shared/schema";
import { processNewReport, runFullAnalysis } from "./reportAnalysisService";
import { stripeService } from "./stripeService";
import { getStripePublishableKey } from "./stripeClient";
import { sendMagicLinkEmail, verifyUnsubscribeToken } from "./emailService";
import crypto from "crypto";
import { figures } from "../client/src/lib/data";
import { db } from "./db";
import { magicLinkTokens, users } from "@shared/schema";
import { eq, and, gt, isNull, or } from "drizzle-orm";

const SOCIAL_BOT_UA = /Googlebot|bingbot|facebookexternalhit|Facebot|Twitterbot|LinkedInBot|Pinterest|Slackbot|WhatsApp|TelegramBot/i;

function isSocialBot(userAgent: string | undefined): boolean {
  return userAgent ? SOCIAL_BOT_UA.test(userAgent) : false;
}

// Admin email check - only the site owner can manage content
const ADMIN_EMAIL = process.env.ADMIN_ALERT_EMAIL;

function isAdminUser(email: string | null | undefined): boolean {
  if (!email || !ADMIN_EMAIL) return false;
  return email.toLowerCase() === ADMIN_EMAIL.toLowerCase();
}

// Helper to get user ID from either magic link session or Replit Auth
function getUserId(req: any): string | null {
  // Magic link session
  if (req.session?.userId) {
    return req.session.userId;
  }
  // Replit Auth
  if (req.user?.claims?.sub) {
    return req.user.claims.sub;
  }
  return null;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function unsubscribeHtml(success: boolean, message: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${success ? 'Unsubscribed' : 'Error'} - Garden of Eloquence</title>
  <style>
    body { font-family: Georgia, serif; line-height: 1.6; color: #1c1917; background-color: #faf5e6; margin: 0; padding: 40px 20px; }
    .container { max-width: 500px; margin: 0 auto; text-align: center; }
    .card { background: #fffbeb; border: 1px solid #d4c5a9; border-radius: 8px; padding: 40px; }
    h1 { color: #78350f; margin-bottom: 20px; }
    .icon { font-size: 48px; margin-bottom: 20px; }
    a { color: #78350f; }
  </style>
</head>
<body>
  <div class="container">
    <div class="card">
      <div class="icon">${success ? '✓' : '⚠'}</div>
      <h1>${success ? 'Unsubscribed' : 'Oops!'}</h1>
      <p>${escapeHtml(message)}</p>
      <p style="margin-top: 30px;"><a href="https://www.witandword.co.uk">Return to Wit and Word</a></p>
    </div>
  </div>
</body>
</html>`;
}

interface PageSEO {
  title: string;
  description: string;
  path: string;
  h1: string;
  content: string;
}

const pageSEOData: Record<string, PageSEO> = {
  '/': {
    title: 'Wit and Word - GCSE & A-Level English Rhetoric Revision',
    description: 'Master 210 rhetorical devices for GCSE and A-Level English. Covers AQA, Edexcel, OCR specifications. Interactive quizzes with examples from Shakespeare, Macbeth, and set texts.',
    path: '/',
    h1: 'Master Rhetorical Devices for GCSE & A-Level English',
    content: 'Learn 210 figures of speech from Henry Peacham\'s Garden of Eloquence (1577). Interactive flashcards, quizzes, and examples from Shakespeare and set texts.'
  },
  '/figures': {
    title: 'Complete Guide to 210 Rhetorical Figures | Wit and Word',
    description: 'Explore 210 rhetorical devices from Henry Peacham\'s Garden of Eloquence (1577). Definitions, examples from Shakespeare, and etymology for GCSE and A-Level English revision.',
    path: '/figures',
    h1: 'Complete Guide to Rhetorical Figures',
    content: 'Browse all 210 figures of speech organised by category: Grammar, Rhetoric, Logos, Pathos, and Ethos. Each figure includes definitions, pronunciation, etymology, and examples from Shakespeare and classical literature.'
  },
  '/students': {
    title: 'GCSE & A-Level English Revision for Students | Wit and Word',
    description: 'Free rhetorical devices revision for GCSE and A-Level English students. Learn persuasive techniques tested by AQA, Edexcel, and OCR with interactive quizzes and flashcards.',
    path: '/students',
    h1: 'English Revision for GCSE & A-Level Students',
    content: 'Master the rhetorical devices you need for your English exams. Interactive learning with examples from Macbeth, An Inspector Calls, and other set texts.'
  },
  '/educators': {
    title: 'Rhetorical Devices Teaching Resources | Wit and Word',
    description: 'Teaching resources for rhetoric and persuasive language. Help your GCSE and A-Level students master figures of speech with our interactive learning platform.',
    path: '/educators',
    h1: 'Resources for English Teachers & Educators',
    content: 'Support your students\' learning of rhetorical devices with our comprehensive platform featuring 210 figures of speech, quizzes, and flashcards.'
  },
  '/blog': {
    title: 'English Revision Blog - GCSE & A-Level Tips | Wit and Word',
    description: 'Tips, insights, and revision guides for GCSE and A-Level English. Learn about rhetorical devices, exam techniques, and how to analyse language effectively.',
    path: '/blog',
    h1: 'The Eloquence Blog',
    content: 'Revision tips, exam techniques, and insights for mastering rhetoric and excelling in English.'
  },
  '/glossary': {
    title: 'Glossary of Greek & Latin Roots in Rhetoric | Wit and Word',
    description: 'Learn the Greek and Latin roots used in rhetorical figure names. Understanding prefixes and suffixes helps you decode and remember 210 figures of speech.',
    path: '/glossary',
    h1: 'Glossary of Greek & Latin Roots',
    content: 'Decode rhetorical terminology by learning common prefixes like ana-, epi-, meta- and suffixes like -logia, -phora, -strophe.'
  },
  '/learning': {
    title: 'The Science of Learning Rhetoric | Wit and Word',
    description: 'Discover how spaced repetition and gamification help you master rhetorical figures. Evidence-based learning techniques for memorising literary devices.',
    path: '/learning',
    h1: 'The Science of Learning Rhetoric',
    content: 'How gamification and spaced repetition transform the way you master rhetorical figures from Tudor England and the Renaissance.'
  },
  '/why-rhetoric': {
    title: 'Why Learn Rhetorical Devices? | Wit and Word',
    description: 'Discover why learning rhetorical devices improves your writing, analysis skills, and exam performance. The timeless art of persuasion explained.',
    path: '/why-rhetoric',
    h1: 'Why Learn Rhetorical Devices?',
    content: 'Understanding rhetoric improves your writing, sharpens your analysis, and helps you excel in English exams.'
  },
  '/who-benefits': {
    title: 'Who Benefits from Learning Rhetoric? | Wit and Word',
    description: 'Students, writers, teachers, and professionals all benefit from mastering rhetorical devices. Learn how eloquence enriches communication.',
    path: '/who-benefits',
    h1: 'Who Benefits from Rhetorical Mastery?',
    content: 'The art of eloquent expression enriches communication for students, educators, writers, and professionals.'
  },
  '/about-research': {
    title: 'Our Research Methodology | Wit and Word',
    description: 'Learn about the scholarly sources behind Wit and Word, including Henry Peacham\'s Garden of Eloquence (1577) and modern rhetorical scholarship.',
    path: '/about-research',
    h1: 'About Our Research',
    content: 'Our content is based on Henry Peacham\'s Garden of Eloquence (1577) and verified against modern rhetorical scholarship.'
  }
};

function generateFiguresListHtml(): string {
  const baseUrl = 'https://www.witandword.co.uk';
  const categories = ['Grammar', 'Rhetoric', 'Logos', 'Pathos', 'Ethos'];
  
  let figureLinks = '';
  categories.forEach(category => {
    const categoryFigures = figures.filter(f => f.category === category);
    if (categoryFigures.length > 0) {
      figureLinks += `<h2>${category}</h2><ul>`;
      categoryFigures.forEach(f => {
        figureLinks += `<li><a href="${baseUrl}/figure/${f.id}">${escapeHtml(f.name)}</a> - ${escapeHtml(f.definition.slice(0, 100))}${f.definition.length > 100 ? '...' : ''}</li>`;
      });
      figureLinks += '</ul>';
    }
  });
  
  return figureLinks;
}

function generateStructuredData(seo: PageSEO): string {
  const baseUrl = 'https://www.witandword.co.uk';
  
  if (seo.path === '/figures') {
    const itemListElements = figures.slice(0, 50).map((f, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": f.name,
      "url": `${baseUrl}/figure/${f.id}`
    }));
    
    return JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Rhetorical Figures from The Garden of Eloquence",
      "description": "210 figures of speech catalogued by Henry Peacham in 1577",
      "numberOfItems": figures.length,
      "itemListElement": itemListElements
    });
  }
  
  if (seo.path === '/') {
    return JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Wit and Word",
      "alternateName": "The Garden of Eloquence",
      "url": baseUrl,
      "description": seo.description,
      "potentialAction": {
        "@type": "SearchAction",
        "target": `${baseUrl}/figures?search={search_term_string}`,
        "query-input": "required name=search_term_string"
      }
    });
  }
  
  if (seo.path === '/blog') {
    return JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Blog",
      "name": "The Eloquence Blog",
      "description": seo.description,
      "url": `${baseUrl}/blog`,
      "publisher": {
        "@type": "Organization",
        "name": "Wit and Word"
      }
    });
  }
  
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": seo.title,
    "description": seo.description,
    "url": `${baseUrl}${seo.path}`
  });
}

function generatePageHtml(seo: PageSEO): string {
  const baseUrl = 'https://www.witandword.co.uk';
  const pageUrl = `${baseUrl}${seo.path}`;
  const imageUrl = `${baseUrl}/opengraph.jpg`;
  const structuredData = generateStructuredData(seo);
  
  let additionalContent = '';
  
  if (seo.path === '/figures') {
    additionalContent = generateFiguresListHtml();
  } else if (seo.path === '/') {
    additionalContent = `
    <nav>
      <h2>Explore Rhetorical Devices</h2>
      <ul>
        <li><a href="${baseUrl}/figures">Browse All 210 Figures</a></li>
        <li><a href="${baseUrl}/students">For GCSE & A-Level Students</a></li>
        <li><a href="${baseUrl}/educators">For Teachers & Educators</a></li>
        <li><a href="${baseUrl}/blog">Revision Tips & Insights</a></li>
        <li><a href="${baseUrl}/glossary">Greek & Latin Roots Glossary</a></li>
      </ul>
    </nav>
    <section>
      <h2>Popular Rhetorical Devices</h2>
      <ul>
        <li><a href="${baseUrl}/figure/metaphor">Metaphor</a> - Comparing unlike things directly</li>
        <li><a href="${baseUrl}/figure/simile">Simile</a> - Comparison using like or as</li>
        <li><a href="${baseUrl}/figure/alliteration">Alliteration</a> - Repeated consonant sounds</li>
        <li><a href="${baseUrl}/figure/hyperbole">Hyperbole</a> - Deliberate exaggeration</li>
        <li><a href="${baseUrl}/figure/anaphora">Anaphora</a> - Repeated words at sentence starts</li>
        <li><a href="${baseUrl}/figure/antithesis">Antithesis</a> - Contrasting ideas in parallel</li>
        <li><a href="${baseUrl}/figure/irony">Irony</a> - Meaning opposite of words</li>
        <li><a href="${baseUrl}/figure/personification">Personification</a> - Giving human traits to objects</li>
      </ul>
    </section>`;
  } else if (seo.path === '/students') {
    additionalContent = `
    <section>
      <h2>GCSE English Revision</h2>
      <p>Master the persuasive techniques tested by AQA, Edexcel, and OCR exam boards. Our interactive quizzes and flashcards help you identify and analyse rhetorical devices in unseen texts.</p>
      <ul>
        <li><a href="${baseUrl}/figure/metaphor">Metaphor</a> - Essential for Paper 1 and Paper 2</li>
        <li><a href="${baseUrl}/figure/simile">Simile</a> - Common in fiction and non-fiction</li>
        <li><a href="${baseUrl}/figure/alliteration">Alliteration</a> - Sound device for emphasis</li>
        <li><a href="${baseUrl}/figure/hyperbole">Hyperbole</a> - Exaggeration for effect</li>
        <li><a href="${baseUrl}/figure/rhetorical-question">Rhetorical Question</a> - Engaging the reader</li>
      </ul>
    </section>
    <section>
      <h2>A-Level English Language</h2>
      <p>Deepen your understanding with 210 figures of speech from classical rhetoric. Perfect for Language Investigation and directed writing tasks.</p>
    </section>`;
  } else if (seo.path === '/blog') {
    additionalContent = `
    <section>
      <h2>Latest Articles</h2>
      <ul>
        <li><a href="${baseUrl}/blog#gcse-devices">5 Rhetorical Devices That Appear in Every GCSE English Paper</a></li>
        <li><a href="${baseUrl}/blog#cognitive-benefits">The Cognitive Benefits of Learning Rhetorical Devices</a></li>
        <li><a href="${baseUrl}/blog#rhetoric-revision">Why Rhetoric Matters: The Secret to Better Writing</a></li>
      </ul>
    </section>`;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(seo.title)}</title>
  <meta name="description" content="${escapeHtml(seo.description)}" />
  <meta property="og:title" content="${escapeHtml(seo.title)}" />
  <meta property="og:description" content="${escapeHtml(seo.description)}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${pageUrl}" />
  <meta property="og:image" content="${imageUrl}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:site_name" content="Wit and Word - The Garden of Eloquence" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(seo.title)}" />
  <meta name="twitter:description" content="${escapeHtml(seo.description)}" />
  <meta name="twitter:image" content="${imageUrl}" />
  <link rel="canonical" href="${pageUrl}" />
  <script type="application/ld+json">${structuredData}</script>
</head>
<body>
  <header>
    <a href="${baseUrl}">Wit and Word - The Garden of Eloquence</a>
  </header>
  <main>
    <h1>${escapeHtml(seo.h1)}</h1>
    <p>${escapeHtml(seo.content)}</p>
    ${additionalContent}
  </main>
  <footer>
    <nav>
      <a href="${baseUrl}/figures">All Figures</a> |
      <a href="${baseUrl}/students">For Students</a> |
      <a href="${baseUrl}/educators">For Educators</a> |
      <a href="${baseUrl}/blog">Blog</a> |
      <a href="${baseUrl}/glossary">Glossary</a>
    </nav>
    <p>Based on Henry Peacham's Garden of Eloquence (1577)</p>
  </footer>
</body>
</html>`;
}

function generateSocialBotHtml(figure: typeof figures[0]): string {
  const baseUrl = 'https://www.witandword.co.uk';
  const pageUrl = `${baseUrl}/figure/${figure.id}`;
  const title = `${figure.name} - Rhetorical Figure | Wit and Word`;
  const description = `${figure.definition.slice(0, 150)}${figure.definition.length > 150 ? '...' : ''} Example: "${figure.example}" — ${figure.exampleSource}`;
  const imageUrl = `${baseUrl}/opengraph.jpg`;
  
  const structuredData = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    "name": figure.name,
    "description": figure.definition,
    ...(figure.alsoKnownAs && { "alternateName": figure.alsoKnownAs }),
    "inDefinedTermSet": {
      "@type": "DefinedTermSet",
      "name": "The Garden of Eloquence",
      "description": "Henry Peacham's catalogue of rhetorical figures (1577)"
    },
    "termCode": figure.id,
    "url": pageUrl
  });
  
  const relatedFigures = figures
    .filter(f => f.category === figure.category && f.id !== figure.id)
    .slice(0, 5);
  
  const relatedLinks = relatedFigures.length > 0 
    ? `<section><h2>Related ${figure.category} Figures</h2><ul>${relatedFigures.map(f => 
        `<li><a href="${baseUrl}/figure/${f.id}">${escapeHtml(f.name)}</a></li>`
      ).join('')}</ul></section>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:type" content="article" />
  <meta property="og:url" content="${pageUrl}" />
  <meta property="og:image" content="${imageUrl}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:site_name" content="Wit and Word - The Garden of Eloquence" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${imageUrl}" />
  <link rel="canonical" href="${pageUrl}" />
  <script type="application/ld+json">${structuredData}</script>
</head>
<body>
  <header>
    <a href="${baseUrl}">Wit and Word - The Garden of Eloquence</a>
  </header>
  <main>
    <article>
      <h1>${escapeHtml(figure.name)}</h1>
      <p><strong>Category:</strong> ${escapeHtml(figure.category)}</p>
      ${figure.pronunciation ? `<p><strong>Pronunciation:</strong> ${escapeHtml(figure.pronunciation)}</p>` : ''}
      ${figure.etymology ? `<p><strong>Etymology:</strong> ${escapeHtml(figure.etymology)}</p>` : ''}
      <h2>Definition</h2>
      <p>${escapeHtml(figure.definition)}</p>
      <h2>Example</h2>
      <blockquote>"${escapeHtml(figure.example)}" — ${escapeHtml(figure.exampleSource)}</blockquote>
      ${figure.alsoKnownAs ? `<p><strong>Also Known As:</strong> ${escapeHtml(figure.alsoKnownAs)}</p>` : ''}
    </article>
    ${relatedLinks}
  </main>
  <footer>
    <nav>
      <a href="${baseUrl}/figures">All Figures</a> |
      <a href="${baseUrl}/students">For Students</a> |
      <a href="${baseUrl}/educators">For Educators</a> |
      <a href="${baseUrl}/blog">Blog</a>
    </nav>
    <p>Based on Henry Peacham's Garden of Eloquence (1577)</p>
  </footer>
</body>
</html>`;
}

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // SEO handler for key public pages - serves unique meta tags to Googlebot
  const seoPages = ['/', '/figures', '/students', '/educators', '/blog', '/glossary', '/learning', '/why-rhetoric', '/who-benefits', '/about-research'];
  
  seoPages.forEach(pagePath => {
    app.get(pagePath, (req: Request, res: Response, next: NextFunction) => {
      const userAgent = req.get('User-Agent');
      
      if (!isSocialBot(userAgent)) {
        return next();
      }

      const seo = pageSEOData[pagePath];
      if (!seo) {
        return next();
      }

      const html = generatePageHtml(seo);
      res.status(200).set({ 'Content-Type': 'text/html' }).send(html);
    });
  });

  // Social media bot handler for figure pages - serves dynamic OG tags
  app.get('/figure/:id', (req: Request, res: Response, next: NextFunction) => {
    const userAgent = req.get('User-Agent');
    
    if (!isSocialBot(userAgent)) {
      return next();
    }

    const figureId = req.params.id;
    const figure = figures.find(f => f.id === figureId);

    if (!figure) {
      return next();
    }

    const html = generateSocialBotHtml(figure);
    res.status(200).set({ 'Content-Type': 'text/html' }).send(html);
  });

  // Magic link auth routes
  app.post('/api/auth/magic-link', async (req: Request, res: Response) => {
    try {
      const validatedData = requestMagicLinkSchema.parse(req.body);
      const email = validatedData.email.toLowerCase().trim();
      
      // Generate secure token
      const token = crypto.randomBytes(32).toString('hex');
      const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes
      
      // Store token in database
      await db.insert(magicLinkTokens).values({
        email,
        token,
        expiresAt,
      });
      
      // Send magic link email - use www subdomain in production for valid SSL certificate
      // The paste handler uses relative URLs so iPhone PWA still works
      const host = req.get('host') || '';
      const canonicalHost = host.startsWith('www.') ? host : `www.${host}`;
      const baseUrl = process.env.NODE_ENV === 'production' 
        ? `https://${canonicalHost}`
        : `${req.protocol}://${host}`;
      const sent = await sendMagicLinkEmail({ to: email, token, baseUrl });
      
      if (!sent) {
        return res.status(500).json({ message: "Failed to send email. Please try again." });
      }
      
      res.json({ success: true, message: "Check your email for a sign-in link" });
    } catch (error: any) {
      console.error("Error sending magic link:", error);
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: "Please enter a valid email address" });
      }
      res.status(500).json({ message: "Failed to send magic link" });
    }
  });
  
  app.get('/api/auth/verify/:token', async (req: Request, res: Response) => {
    try {
      const { token } = req.params;
      
      // Find valid token - allow reuse within 60 seconds for iPhone PWA workaround
      // (Safari may consume the token before user can paste in PWA)
      const sixtySecondsAgo = new Date(Date.now() - 60 * 1000);
      
      const [tokenRecord] = await db
        .select()
        .from(magicLinkTokens)
        .where(
          and(
            eq(magicLinkTokens.token, token),
            gt(magicLinkTokens.expiresAt, new Date()),
            or(
              isNull(magicLinkTokens.usedAt),
              gt(magicLinkTokens.usedAt, sixtySecondsAgo) // Allow reuse within 60 seconds
            )
          )
        )
        .limit(1);
      
      if (!tokenRecord) {
        return res.redirect('/login?error=invalid');
      }
      
      // Mark token as used
      await db
        .update(magicLinkTokens)
        .set({ usedAt: new Date() })
        .where(eq(magicLinkTokens.id, tokenRecord.id));
      
      // Find or create user
      let [user] = await db
        .select()
        .from(users)
        .where(eq(users.email, tokenRecord.email))
        .limit(1);
      
      if (!user) {
        // Create new user
        const [newUser] = await db
          .insert(users)
          .values({
            email: tokenRecord.email,
          })
          .returning();
        user = newUser;
      }
      
      // Create session by setting req.user (we need to manually handle this)
      // Store user ID in session
      (req.session as any).userId = user.id;
      (req.session as any).userEmail = user.email;
      
      // Redirect to home
      res.redirect('/?loggedIn=true');
    } catch (error) {
      console.error("Error verifying magic link:", error);
      res.redirect('/login?error=server');
    }
  });
  
  app.post('/api/auth/logout', (req: Request, res: Response) => {
    req.session.destroy((err) => {
      if (err) {
        console.error("Error destroying session:", err);
        return res.status(500).json({ message: "Failed to logout" });
      }
      res.json({ success: true });
    });
  });

  // Auth routes
  app.get('/api/auth/user', async (req: any, res) => {
    // Prevent caching to avoid 304 responses that can hang the client
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.set('Pragma', 'no-cache');
    res.set('Expires', '0');
    
    try {
      // First check for magic link session
      if (req.session?.userId) {
        const user = await storage.getUser(req.session.userId);
        if (user) {
          return res.status(200).json({ ...user, isAdmin: isAdminUser(user.email) });
        }
      }
      
      // Then check for Replit Auth
      if (req.isAuthenticated() && req.user?.claims?.sub) {
        const userId = req.user.claims.sub;
        const user = await storage.getUser(userId);
        if (user) {
          return res.status(200).json({ ...user, isAdmin: isAdminUser(user.email) });
        }
        return res.status(200).json(null);
      }
      
      return res.status(200).json(null);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Quiz results routes
  const FREE_DAILY_QUESTION_LIMIT = 20;
  
  app.post('/api/quiz-results', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      // Parse incoming quiz data first
      const validatedData = insertQuizResultSchema.parse({
        ...req.body,
        userId,
      });
      
      // Check daily question limit for free users
      const user = await storage.getUser(userId);
      const isPremium = user?.isPremium === 1;
      
      if (!isPremium) {
        const todayQuestionCount = await storage.getTodayQuestionCount(userId);
        const incomingQuestions = validatedData.questionCount;
        
        // Block if already at limit OR if this quiz would exceed limit
        if (todayQuestionCount >= FREE_DAILY_QUESTION_LIMIT) {
          return res.status(429).json({ 
            message: "Daily question limit reached",
            limit: FREE_DAILY_QUESTION_LIMIT,
            count: todayQuestionCount
          });
        }
        
        // Block if this quiz would exceed daily limit
        if (todayQuestionCount + incomingQuestions > FREE_DAILY_QUESTION_LIMIT) {
          return res.status(429).json({ 
            message: "Quiz would exceed daily question limit",
            limit: FREE_DAILY_QUESTION_LIMIT,
            count: todayQuestionCount,
            remaining: FREE_DAILY_QUESTION_LIMIT - todayQuestionCount
          });
        }
      }
      
      const result = await storage.createQuizResult(validatedData);
      
      // Record activity for streak tracking (non-blocking)
      storage.recordUserActivity(userId).catch(err => 
        console.error("Error recording activity:", err)
      );
      
      res.json(result);
    } catch (error) {
      console.error("Error creating quiz result:", error);
      res.status(400).json({ message: "Failed to create quiz result" });
    }
  });

  app.get('/api/quiz-results', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const results = await storage.getUserQuizResults(userId, limit);
      res.json(results);
    } catch (error) {
      console.error("Error fetching quiz results:", error);
      res.status(500).json({ message: "Failed to fetch quiz results" });
    }
  });

  // Daily quiz usage for free users
  app.get('/api/quiz-usage/today', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const user = await storage.getUser(userId);
      const isPremium = user?.isPremium === 1;
      
      // Premium users have unlimited quizzes
      if (isPremium) {
        return res.json({ count: 0, limit: -1, unlimited: true });
      }
      
      const count = await storage.getTodayQuestionCount(userId);
      const remaining = Math.max(0, FREE_DAILY_QUESTION_LIMIT - count);
      res.json({ count, limit: FREE_DAILY_QUESTION_LIMIT, remaining, unlimited: false });
    } catch (error) {
      console.error("Error fetching quiz usage:", error);
      res.status(500).json({ message: "Failed to fetch quiz usage" });
    }
  });

  // User progress routes
  app.get('/api/progress', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const progress = await storage.getUserProgress(userId);
      res.json(progress);
    } catch (error) {
      console.error("Error fetching user progress:", error);
      res.status(500).json({ message: "Failed to fetch user progress" });
    }
  });

  app.post('/api/progress', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const validatedData = insertUserProgressSchema.parse({
        ...req.body,
        userId,
      });
      
      const progress = await storage.updateUserProgress(validatedData);
      res.json(progress);
    } catch (error) {
      console.error("Error updating user progress:", error);
      res.status(400).json({ message: "Failed to update user progress" });
    }
  });

  // Spaced repetition routes
  app.get('/api/flashcards/due', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 20;
      const dueCards = await storage.getDueFlashcards(userId, limit);
      res.json(dueCards);
    } catch (error) {
      console.error("Error fetching due flashcards:", error);
      res.status(500).json({ message: "Failed to fetch due flashcards" });
    }
  });

  app.post('/api/flashcards/review', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const validatedData = flashcardReviewSchema.parse(req.body);
      
      const progress = await storage.recordFlashcardReview(userId, validatedData);
      
      // Record activity for streak tracking (non-blocking)
      storage.recordUserActivity(userId).catch(err => 
        console.error("Error recording activity:", err)
      );
      
      res.json(progress);
    } catch (error) {
      console.error("Error recording flashcard review:", error);
      res.status(400).json({ message: "Failed to record flashcard review" });
    }
  });

  // Stripe routes
  app.get('/api/stripe/publishable-key', async (req, res) => {
    try {
      const key = await getStripePublishableKey();
      res.json({ publishableKey: key });
    } catch (error) {
      console.error("Error getting Stripe key:", error);
      res.status(500).json({ message: "Failed to get Stripe key" });
    }
  });

  app.get('/api/products', async (req, res) => {
    try {
      const products = await stripeService.listProductsWithPrices();
      res.json({ data: products });
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.post('/api/checkout', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const user = await storage.getUser(userId);
      const { priceId, isSubscription } = req.body;

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      let customerId = user.stripeCustomerId;
      if (!customerId) {
        const customer = await stripeService.createCustomer(user.email || '', userId);
        await storage.updateUserStripeCustomerId(userId, customer.id);
        customerId = customer.id;
      }

      const session = await stripeService.createCheckoutSession(
        customerId,
        priceId,
        `${req.protocol}://${req.get('host')}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        `${req.protocol}://${req.get('host')}/checkout/cancel`,
        isSubscription
      );

      res.json({ url: session.url });
    } catch (error: any) {
      console.error("Error creating checkout session:", error);
      const errorMessage = error?.message || "Unknown error";
      const errorType = error?.type || "unknown";
      res.status(500).json({ 
        message: "Failed to create checkout session",
        error: errorMessage,
        type: errorType
      });
    }
  });

  app.post('/api/verify-payment', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const { sessionId } = req.body;

      if (!sessionId) {
        return res.status(400).json({ message: "Session ID required" });
      }

      const user = await storage.getUser(userId);
      if (!user || !user.stripeCustomerId) {
        return res.status(400).json({ message: "No Stripe customer found for user" });
      }

      const result = await stripeService.verifyCheckoutSession(sessionId, user.stripeCustomerId);
      
      if (result.valid) {
        // Determine product type from session mode (subscription vs payment)
        const productType = result.mode === 'subscription' ? 'subscription' : 'lifetime';
        
        // Record premium purchase with product type (for refund eligibility tracking)
        await storage.recordPremiumPurchase(userId, productType);
        res.json({ success: true, isPremium: true });
      } else {
        console.log(`Payment verification failed: ${result.reason}`);
        res.json({ success: false, isPremium: false, reason: result.reason });
      }
    } catch (error) {
      console.error("Error verifying payment:", error);
      res.status(500).json({ message: "Failed to verify payment" });
    }
  });

  // Stripe Customer Portal for subscription management
  app.post('/api/billing-portal', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const user = await storage.getUser(userId);
      if (!user || !user.stripeCustomerId) {
        return res.status(400).json({ message: "No billing account found" });
      }

      // Store cancellation feedback if provided
      const { reason, feedback } = req.body;
      if (reason || feedback) {
        await storage.saveCancellationFeedback(userId, reason, feedback);
      }

      const returnUrl = `${req.protocol}://${req.get('host')}/settings`;
      const session = await stripeService.createBillingPortalSession(user.stripeCustomerId, returnUrl);
      
      res.json({ url: session.url });
    } catch (error) {
      console.error("Error creating billing portal session:", error);
      res.status(500).json({ message: "Failed to open billing portal" });
    }
  });

  // Get subscription status
  app.get('/api/subscription-status', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const user = await storage.getUser(userId);
      if (!user || !user.stripeCustomerId) {
        return res.json({ hasSubscription: false, subscription: null });
      }

      const subscription = await stripeService.getActiveSubscription(user.stripeCustomerId) as any;
      
      res.json({ 
        hasSubscription: !!subscription,
        subscription: subscription ? {
          status: subscription.status,
          currentPeriodEnd: subscription.current_period_end,
          cancelAtPeriodEnd: subscription.cancel_at_period_end,
        } : null
      });
    } catch (error) {
      console.error("Error getting subscription status:", error);
      res.status(500).json({ message: "Failed to get subscription status" });
    }
  });

  // Refund eligibility check
  app.get('/api/refund/eligibility', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const eligibility = await storage.isEligibleForRefund(userId);
      res.json(eligibility);
    } catch (error) {
      console.error("Error checking refund eligibility:", error);
      res.status(500).json({ message: "Failed to check refund eligibility" });
    }
  });

  // Request refund (14-day money-back guarantee)
  app.post('/api/refund/request', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      // Check eligibility
      const eligibility = await storage.isEligibleForRefund(userId);
      if (!eligibility.eligible) {
        return res.status(400).json({ 
          message: eligibility.reason || "Not eligible for refund" 
        });
      }
      
      const { reason } = req.body;
      
      // Create the refund request
      const request = await storage.createRefundRequest(userId, reason || null);
      
      // Send notification email to admin
      const user = await storage.getUser(userId);
      const adminEmail = process.env.ADMIN_ALERT_EMAIL || "scholar@witandword.co.uk";
      
      try {
        const { Resend } = await import('resend');
        const resend = new Resend(process.env.RESEND_API_KEY);
        
        await resend.emails.send({
          from: "Wit and Word <scholar@witandword.co.uk>",
          to: adminEmail,
          subject: "New Refund Request",
          html: `
            <h2>New Refund Request</h2>
            <p><strong>User:</strong> ${user?.email || userId}</p>
            <p><strong>Product Type:</strong> ${user?.premiumProductType || "Unknown"}</p>
            <p><strong>Purchased:</strong> ${user?.premiumPurchasedAt?.toLocaleDateString() || "Unknown"}</p>
            <p><strong>Reason:</strong> ${reason || "Not provided"}</p>
            <p><strong>Request ID:</strong> ${request.id}</p>
            <hr>
            <p>Please process this refund in the Stripe dashboard within 3 business days.</p>
          `,
        });
      } catch (emailError) {
        console.error("Failed to send refund notification email:", emailError);
        // Don't fail the request if email fails
      }
      
      res.json({ 
        success: true, 
        message: "Refund request submitted. You will receive a confirmation email within 3 business days.",
        requestId: request.id 
      });
    } catch (error) {
      console.error("Error creating refund request:", error);
      res.status(500).json({ message: "Failed to submit refund request" });
    }
  });

  // Email reminder settings
  app.put('/api/settings/email-reminders', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const { enabled } = req.body;

      if (typeof enabled !== 'boolean') {
        return res.status(400).json({ message: "enabled must be a boolean" });
      }

      await storage.updateEmailReminders(userId, enabled);
      res.json({ success: true, emailReminders: enabled });
    } catch (error) {
      console.error("Error updating email reminders:", error);
      res.status(500).json({ message: "Failed to update email reminders" });
    }
  });

  // One-click unsubscribe endpoint (no auth required - uses HMAC-signed token)
  app.get('/api/unsubscribe/:token', async (req: Request, res: Response) => {
    try {
      const tokenData = verifyUnsubscribeToken(req.params.token);
      
      if (!tokenData || !tokenData.id) {
        return res.status(400).send(unsubscribeHtml(false, "Invalid unsubscribe link. The link may have been tampered with."));
      }

      // Token expires after 30 days
      const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
      if (tokenData.ts && Date.now() - tokenData.ts > thirtyDaysMs) {
        return res.status(400).send(unsubscribeHtml(false, "This link has expired. Please visit Settings to manage your email preferences."));
      }

      await storage.updateEmailReminders(tokenData.id, false);
      res.send(unsubscribeHtml(true, "You have been unsubscribed from email reminders."));
    } catch (error) {
      console.error("Error processing unsubscribe:", error);
      res.status(400).send(unsubscribeHtml(false, "Invalid unsubscribe link"));
    }
  });

  // Username update (premium only)
  app.put('/api/users/username', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const { username } = req.body;

      if (!username || typeof username !== 'string') {
        return res.status(400).json({ message: "Username is required" });
      }

      // Validate username format (alphanumeric, 3-20 chars)
      const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
      if (!usernameRegex.test(username)) {
        return res.status(400).json({ message: "Username must be 3-20 characters, letters, numbers, and underscores only" });
      }

      // Check if user is premium
      const user = await storage.getUser(userId);
      if (!user || !user.isPremium) {
        return res.status(403).json({ message: "Premium subscription required to set username" });
      }

      // Check if username is already taken
      const existingUser = await storage.getUserByUsername(username);
      if (existingUser && existingUser.id !== userId) {
        return res.status(409).json({ message: "Username already taken" });
      }

      const updatedUser = await storage.updateUsername(userId, username);
      res.json(updatedUser);
    } catch (error) {
      console.error("Error updating username:", error);
      res.status(500).json({ message: "Failed to update username" });
    }
  });

  // Challenge routes
  app.post('/api/challenges', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const validatedData = createChallengeSchema.parse(req.body);

      // Check if user is premium
      const user = await storage.getUser(userId);
      if (!user || !user.isPremium) {
        return res.status(403).json({ message: "Premium subscription required to create challenges" });
      }

      // Generate unique challenge code
      const code = crypto.randomBytes(6).toString('hex');

      // Select random figures based on difficulty
      const { figures } = await import('../shared/figures');
      let pool = figures;
      if (validatedData.difficulty !== "All") {
        pool = figures.filter((f) => f.difficulty === validatedData.difficulty);
      }

      // Shuffle and select figure IDs
      const shuffled = [...pool].sort(() => 0.5 - Math.random());
      const selectedFigures = shuffled.slice(0, Math.min(validatedData.questionCount, pool.length));
      const figureIds = JSON.stringify(selectedFigures.map((f) => f.id));

      // Set expiration to 7 days from now
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 7);

      const challenge = await storage.createChallenge({
        code,
        creatorId: userId,
        difficulty: validatedData.difficulty,
        questionCount: validatedData.questionCount,
        figureIds,
        status: "pending",
        expiresAt,
      });

      res.json({ challenge, code, figureIds: selectedFigures.map((f) => f.id) });
    } catch (error) {
      console.error("Error creating challenge:", error);
      res.status(400).json({ message: "Failed to create challenge" });
    }
  });

  app.get('/api/challenges', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const challenges = await storage.getUserChallenges(userId);
      res.json(challenges);
    } catch (error) {
      console.error("Error fetching challenges:", error);
      res.status(500).json({ message: "Failed to fetch challenges" });
    }
  });

  app.get('/api/challenges/:code', isAuthenticated, async (req: any, res) => {
    try {
      const { code } = req.params;
      const challenge = await storage.getChallengeByCode(code);

      if (!challenge) {
        return res.status(404).json({ message: "Challenge not found" });
      }

      res.json(challenge);
    } catch (error) {
      console.error("Error fetching challenge:", error);
      res.status(500).json({ message: "Failed to fetch challenge" });
    }
  });

  app.post('/api/challenges/:code/accept', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const { code } = req.params;

      const challenge = await storage.getChallengeByCode(code);

      if (!challenge) {
        return res.status(404).json({ message: "Challenge not found" });
      }

      if (challenge.creatorId === userId) {
        return res.status(400).json({ message: "You cannot accept your own challenge" });
      }

      if (challenge.status !== "pending") {
        return res.status(400).json({ message: "Challenge has already been accepted or completed" });
      }

      // Check if challenge has expired
      if (challenge.expiresAt && new Date() > new Date(challenge.expiresAt)) {
        return res.status(400).json({ message: "Challenge has expired" });
      }

      const updatedChallenge = await storage.acceptChallenge(code, userId);
      res.json(updatedChallenge);
    } catch (error) {
      console.error("Error accepting challenge:", error);
      res.status(500).json({ message: "Failed to accept challenge" });
    }
  });

  app.post('/api/challenges/:code/submit', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const { code } = req.params;
      const validatedData = submitChallengeScoreSchema.parse(req.body);

      const challenge = await storage.getChallengeByCode(code);

      if (!challenge) {
        return res.status(404).json({ message: "Challenge not found" });
      }

      let updatedChallenge;
      
      if (challenge.creatorId === userId) {
        // Creator is submitting their score
        if (challenge.creatorScore !== null) {
          return res.status(400).json({ message: "You have already submitted your score" });
        }
        updatedChallenge = await storage.submitCreatorScore(code, validatedData.score);
      } else if (challenge.opponentId === userId) {
        // Opponent is submitting their score
        if (challenge.opponentScore !== null) {
          return res.status(400).json({ message: "You have already submitted your score" });
        }
        updatedChallenge = await storage.submitOpponentScore(code, validatedData.score);
      } else {
        return res.status(403).json({ message: "You are not a participant in this challenge" });
      }

      res.json(updatedChallenge);
    } catch (error) {
      console.error("Error submitting challenge score:", error);
      res.status(500).json({ message: "Failed to submit challenge score" });
    }
  });

  // Figure report routes
  app.post('/api/figure-reports', async (req: any, res) => {
    try {
      const validatedData = submitFigureReportSchema.parse(req.body);
      
      // Get user info if logged in
      const userId = getUserId(req);
      let userEmail: string | undefined;
      
      if (userId) {
        const user = await storage.getUser(userId);
        userEmail = user?.email || undefined;
      }
      
      const report = await storage.createFigureReport({
        figureId: validatedData.figureId,
        figureName: validatedData.figureName,
        reportType: validatedData.reportType,
        comment: validatedData.comment || null,
        userEmail: userEmail || null,
        userId: userId || null,
      });
      
      // Trigger analysis in background (don't await to keep response fast)
      processNewReport(validatedData.figureId, validatedData.figureName).catch(err => {
        console.error("Error processing report analysis:", err);
      });
      
      res.status(201).json({ message: "Thank you! Your report has been submitted.", report });
    } catch (error) {
      console.error("Error submitting figure report:", error);
      res.status(500).json({ message: "Failed to submit report" });
    }
  });

  // Admin routes for report insights (requires admin user)
  app.get('/api/admin/report-insights', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const user = await storage.getUser(userId);
      if (!isAdminUser(user?.email)) {
        return res.status(403).json({ message: "Admin access required" });
      }
      
      const status = req.query.status as string | undefined;
      const insights = await storage.getFigureReportInsights(status);
      res.json(insights);
    } catch (error) {
      console.error("Error fetching report insights:", error);
      res.status(500).json({ message: "Failed to fetch insights" });
    }
  });

  app.post('/api/admin/report-insights/:figureId/status', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const user = await storage.getUser(userId);
      if (!isAdminUser(user?.email)) {
        return res.status(403).json({ message: "Admin access required" });
      }
      
      const { figureId } = req.params;
      const { status } = req.body;
      
      if (!["pending_review", "under_review", "resolved"].includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
      }
      
      const updated = await storage.updateInsightStatus(figureId, status);
      res.json(updated);
    } catch (error) {
      console.error("Error updating insight status:", error);
      res.status(500).json({ message: "Failed to update status" });
    }
  });

  app.post('/api/admin/run-analysis', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const user = await storage.getUser(userId);
      if (!isAdminUser(user?.email)) {
        return res.status(403).json({ message: "Admin access required" });
      }
      
      const result = await runFullAnalysis();
      res.json({ message: "Analysis complete", ...result });
    } catch (error) {
      console.error("Error running analysis:", error);
      res.status(500).json({ message: "Failed to run analysis" });
    }
  });

  // Quote Suggestion Endpoints
  
  // Get example count and examples for a figure
  app.get('/api/figures/:figureId/examples', async (req, res) => {
    try {
      const { figureId } = req.params;
      const approvedExamples = await storage.getApprovedExamplesByFigure(figureId);
      const count = approvedExamples.length;
      
      res.json({
        figureId,
        approvedCount: count,
        targetCount: TARGET_EXAMPLES_PER_FIGURE,
        canSuggest: count < TARGET_EXAMPLES_PER_FIGURE,
        examples: approvedExamples,
      });
    } catch (error) {
      console.error("Error fetching figure examples:", error);
      res.status(500).json({ message: "Failed to fetch examples" });
    }
  });

  // Submit a quote suggestion (requires authentication)
  app.post('/api/figures/:figureId/examples/suggest', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Please sign in to suggest quotes" });
      
      const user = await storage.getUser(userId);
      
      // Rate limiting: max 5 suggestions per day
      const dailyCount = await storage.getUserDailySuggestionCount(userId);
      if (dailyCount >= 5) {
        return res.status(429).json({ message: "You've reached the daily limit of 5 suggestions. Please try again tomorrow." });
      }
      
      // Check if figure has reached target
      const { figureId } = req.params;
      const currentCount = await storage.getApprovedExampleCount(figureId);
      if (currentCount >= TARGET_EXAMPLES_PER_FIGURE) {
        return res.status(400).json({ message: "This figure already has enough examples. Thank you for your interest!" });
      }
      
      // Validate request body
      const validation = submitQuoteSuggestionSchema.safeParse({
        ...req.body,
        figureId,
      });
      
      if (!validation.success) {
        return res.status(400).json({ message: validation.error.errors[0].message });
      }
      
      const suggestion = await storage.createQuoteSuggestion({
        figureId: validation.data.figureId,
        figureName: validation.data.figureName,
        quoteText: validation.data.quoteText,
        quoteSource: validation.data.quoteSource,
        submitterId: userId,
        submitterEmail: user?.email || null,
      });
      
      res.status(201).json({ message: "Thank you for your suggestion! It will be reviewed shortly.", suggestion });
    } catch (error) {
      console.error("Error submitting quote suggestion:", error);
      res.status(500).json({ message: "Failed to submit suggestion" });
    }
  });

  // Admin: Get all users
  app.get('/api/admin/users', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const user = await storage.getUser(userId);
      if (!isAdminUser(user?.email)) {
        return res.status(403).json({ message: "Admin access required" });
      }
      
      const allUsers = await storage.getAllUsers();
      res.json(allUsers);
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).json({ message: "Failed to fetch users" });
    }
  });

  // Admin: Get all pending suggestions
  app.get('/api/admin/quote-suggestions', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const user = await storage.getUser(userId);
      if (!isAdminUser(user?.email)) {
        return res.status(403).json({ message: "Admin access required" });
      }
      
      const status = req.query.status as string | undefined;
      const suggestions = await storage.getQuoteSuggestions(status);
      res.json(suggestions);
    } catch (error) {
      console.error("Error fetching quote suggestions:", error);
      res.status(500).json({ message: "Failed to fetch suggestions" });
    }
  });

  // Admin: Approve a suggestion
  app.post('/api/admin/quote-suggestions/:id/approve', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const user = await storage.getUser(userId);
      if (!isAdminUser(user?.email)) {
        return res.status(403).json({ message: "Admin access required" });
      }
      
      const { id } = req.params;
      const suggestion = await storage.getQuoteSuggestionById(id);
      
      if (!suggestion) {
        return res.status(404).json({ message: "Suggestion not found" });
      }
      
      // Check if figure has reached target before approving
      const currentCount = await storage.getApprovedExampleCount(suggestion.figureId);
      if (currentCount >= TARGET_EXAMPLES_PER_FIGURE) {
        await storage.updateSuggestionStatus(id, "rejected", "Figure has reached target example count");
        return res.status(400).json({ message: "Figure already has maximum examples" });
      }
      
      // Create approved example
      await storage.createApprovedExample({
        figureId: suggestion.figureId,
        quoteText: suggestion.quoteText,
        quoteSource: suggestion.quoteSource,
        contributorId: suggestion.submitterId,
        isCanonical: 0,
      });
      
      // Update suggestion status
      await storage.updateSuggestionStatus(id, "approved", req.body.notes);
      
      res.json({ message: "Suggestion approved and added to figure examples" });
    } catch (error) {
      console.error("Error approving suggestion:", error);
      res.status(500).json({ message: "Failed to approve suggestion" });
    }
  });

  // Admin: Reject a suggestion
  app.post('/api/admin/quote-suggestions/:id/reject', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const user = await storage.getUser(userId);
      if (!isAdminUser(user?.email)) {
        return res.status(403).json({ message: "Admin access required" });
      }
      
      const { id } = req.params;
      const { notes } = req.body;
      
      await storage.updateSuggestionStatus(id, "rejected", notes);
      
      res.json({ message: "Suggestion rejected" });
    } catch (error) {
      console.error("Error rejecting suggestion:", error);
      res.status(500).json({ message: "Failed to reject suggestion" });
    }
  });

  // Leaderboard endpoint
  app.get('/api/leaderboard', async (req: any, res) => {
    try {
      const leaderboard = await storage.getLeaderboard(10);
      const userId = getUserId(req);
      
      let userRank = null;
      if (userId) {
        userRank = await storage.getUserRank(userId);
      }
      
      res.json({ leaderboard, userRank });
    } catch (error) {
      console.error("Error fetching leaderboard:", error);
      res.status(500).json({ message: "Failed to fetch leaderboard" });
    }
  });

  // Badge endpoints
  app.get('/api/badges', async (req, res) => {
    try {
      const allBadges = await storage.getAllBadges();
      res.json(allBadges);
    } catch (error) {
      console.error("Error fetching badges:", error);
      res.status(500).json({ message: "Failed to fetch badges" });
    }
  });

  app.get('/api/badges/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const userBadges = await storage.getUserBadges(userId);
      res.json(userBadges);
    } catch (error) {
      console.error("Error fetching user badges:", error);
      res.status(500).json({ message: "Failed to fetch user badges" });
    }
  });

  // Streak endpoint
  app.get('/api/streak', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const streak = await storage.getUserStreak(userId);
      res.json(streak || { currentStreak: 0, longestStreak: 0 });
    } catch (error) {
      console.error("Error fetching streak:", error);
      res.status(500).json({ message: "Failed to fetch streak" });
    }
  });

  // Seed badges on startup (admin only, or can be called once)
  app.post('/api/admin/seed-badges', isAuthenticated, async (req: any, res) => {
    try {
      const userId = getUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const user = await storage.getUser(userId);
      if (!isAdminUser(user?.email)) {
        return res.status(403).json({ message: "Admin access required" });
      }
      
      await storage.seedBadges();
      res.json({ message: "Badges seeded successfully" });
    } catch (error) {
      console.error("Error seeding badges:", error);
      res.status(500).json({ message: "Failed to seed badges" });
    }
  });

  return httpServer;
}
