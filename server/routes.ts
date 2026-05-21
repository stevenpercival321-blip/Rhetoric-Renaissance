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
import { blogBodyContent, markdownToHtml } from "./blogContent";
import { db } from "./db";
import { magicLinkTokens, users } from "@shared/schema";
import { eq, and, gt, isNull, or } from "drizzle-orm";

const SOCIAL_BOT_UA = /Googlebot|Google-InspectionTool|Google-Safety|bingbot|facebookexternalhit|FacebookBot|Facebot|Twitterbot|LinkedInBot|Pinterest|Slackbot|WhatsApp|TelegramBot/i;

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
    title: 'Rhetorical Devices & Persuasive Techniques - GCSE & A-Level English Revision',
    description: 'Free revision guide to 210 rhetorical devices and persuasive techniques for GCSE English Language and A-Level. AQA, Edexcel, OCR exam boards. Examples from Macbeth, An Inspector Calls, and Paper 2 texts.',
    path: '/',
    h1: 'Rhetorical Devices & Persuasive Techniques for GCSE and A-Level English',
    content: 'The complete guide to language techniques for your English exams. Learn metaphors, similes, alliteration, hyperbole, and 200+ more persuasive devices with definitions and examples from Shakespeare and set texts.'
  },
  '/figures': {
    title: 'List of 210 Rhetorical Devices with Examples - GCSE English Revision',
    description: 'Complete list of rhetorical devices and language techniques for GCSE and A-Level English. Definitions, examples, and how to identify them in unseen texts. AQA Paper 2, Edexcel Language Analysis.',
    path: '/figures',
    h1: 'Complete List of Rhetorical Devices and Language Techniques',
    content: 'Browse 210 persuasive techniques used in GCSE English Language Paper 1 and Paper 2. Each device includes a clear definition, example from literature, and tips for identifying it in exam texts.'
  },
  '/students': {
    title: 'GCSE English Language Revision - Rhetorical Devices & Language Techniques',
    description: 'GCSE and A-Level English revision made easy. Master persuasive techniques, language devices, and rhetorical figures tested by AQA, Edexcel, and OCR. Free quizzes and flashcards.',
    path: '/students',
    h1: 'GCSE & A-Level English Language Revision',
    content: 'Everything you need to identify and analyse language techniques in your English exams. Interactive quizzes test your knowledge of metaphors, similes, alliteration, rhetorical questions, and more.'
  },
  '/educators': {
    title: 'Rhetorical Devices Teaching Resources - GCSE English | Wit and Word',
    description: 'Free teaching resources for GCSE and A-Level English Language. Help students master persuasive techniques and rhetorical devices with interactive quizzes and comprehensive definitions.',
    path: '/educators',
    h1: 'Teaching Resources for GCSE & A-Level English',
    content: 'Support your students with 210 rhetorical devices, interactive quizzes, and spaced repetition flashcards. Covers all language techniques tested by AQA, Edexcel, and OCR exam boards.'
  },
  '/blog': {
    title: 'GCSE English Revision Tips - Language Techniques Blog | Wit and Word',
    description: 'Revision tips and exam techniques for GCSE and A-Level English. How to identify rhetorical devices, analyse language, and write about persuasive techniques in your essays.',
    path: '/blog',
    h1: 'GCSE & A-Level English Revision Blog',
    content: 'Expert revision tips for English Language exams. Learn how to spot persuasive techniques in unseen texts, write effective analysis paragraphs, and boost your marks.'
  },
  '/glossary': {
    title: 'Language Techniques Glossary - Greek & Latin Roots | Wit and Word',
    description: 'Learn the meaning behind rhetorical device names. Understanding Greek and Latin roots like meta-, hyper-, and -phora helps you remember and identify language techniques in exams.',
    path: '/glossary',
    h1: 'Language Techniques Glossary - Greek & Latin Roots',
    content: 'Decode the names of rhetorical devices by learning common prefixes and suffixes. Knowing that "hyper" means "over" helps you remember hyperbole means exaggeration.'
  },
  '/learning': {
    title: 'How to Revise Rhetorical Devices - Study Techniques | Wit and Word',
    description: 'Evidence-based revision techniques for learning rhetorical devices. How spaced repetition and active recall help you remember language techniques for your GCSE and A-Level English exams.',
    path: '/learning',
    h1: 'How to Revise Rhetorical Devices Effectively',
    content: 'Research-backed study methods help you memorise language techniques faster and remember them longer. Our flashcards use spaced repetition to boost your retention.'
  },
  '/why-rhetoric': {
    title: 'Why Learn Rhetorical Devices for GCSE English? | Wit and Word',
    description: 'Why rhetorical devices matter for your GCSE and A-Level English exams. Understanding persuasive techniques improves your language analysis and helps you write more persuasively.',
    path: '/why-rhetoric',
    h1: 'Why Learn Rhetorical Devices for Your English Exams?',
    content: 'Knowing rhetorical devices helps you analyse texts more effectively and write more persuasively. These skills are essential for GCSE English Language Paper 1 and Paper 2.'
  },
  '/who-benefits': {
    title: 'Who Should Learn Rhetorical Devices? GCSE & A-Level Students | Wit and Word',
    description: 'Rhetorical devices are essential for GCSE English Language, A-Level English, and anyone who wants to write more persuasively. Learn who benefits most from studying rhetoric.',
    path: '/who-benefits',
    h1: 'Who Benefits from Learning Rhetorical Devices?',
    content: 'GCSE and A-Level English students, essay writers, public speakers, and anyone who wants to communicate more effectively. Rhetoric is a skill that lasts a lifetime.'
  },
  '/about-research': {
    title: 'Our Sources - Henry Peacham\'s Garden of Eloquence | Wit and Word',
    description: 'Our rhetorical devices come from Henry Peacham\'s Garden of Eloquence (1577), a trusted scholarly source used in universities. Verified against modern rhetorical scholarship.',
    path: '/about-research',
    h1: 'About Our Research and Sources',
    content: 'All 210 rhetorical devices are sourced from Henry Peacham\'s Garden of Eloquence (1577) and verified against modern academic sources. Accurate, scholarly content for serious students.'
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
    const itemListElements = figures.map((f, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": f.name,
      "url": `${baseUrl}/figure/${f.id}`
    }));
    
    return JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Complete List of Rhetorical Devices for GCSE and A-Level English",
      "description": "210 language techniques and persuasive devices with definitions and examples. Essential revision for AQA, Edexcel, and OCR English exams.",
      "numberOfItems": figures.length,
      "itemListElement": itemListElements
    });
  }
  
  if (seo.path === '/') {
    return JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "name": "Wit and Word",
          "alternateName": "GCSE English Rhetorical Devices Revision",
          "url": baseUrl,
          "description": seo.description,
          "potentialAction": {
            "@type": "SearchAction",
            "target": `${baseUrl}/figures?search={search_term_string}`,
            "query-input": "required name=search_term_string"
          }
        },
        {
          "@type": "Course",
          "name": "Rhetorical Devices for GCSE & A-Level English",
          "description": "Master 210 persuasive techniques and language devices tested in GCSE and A-Level English Language exams",
          "provider": {
            "@type": "Organization",
            "name": "Wit and Word"
          },
          "educationalLevel": "GCSE, A-Level",
          "about": ["Rhetorical Devices", "Persuasive Techniques", "Language Analysis", "English Language"],
          "teaches": ["Metaphor", "Simile", "Alliteration", "Hyperbole", "Rhetorical Question", "Anaphora", "Antithesis"],
          "hasCourseInstance": {
            "@type": "CourseInstance",
            "courseMode": "online",
            "courseWorkload": "Self-paced"
          }
        }
      ]
    });
  }
  
  if (seo.path === '/students') {
    return JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "GCSE & A-Level English Language Revision",
      "description": seo.description,
      "url": `${baseUrl}/students`,
      "educationalLevel": ["GCSE", "A-Level"],
      "learningResourceType": "Revision Guide",
      "about": ["Rhetorical Devices", "Persuasive Techniques", "Language Analysis"],
      "audience": {
        "@type": "EducationalAudience",
        "educationalRole": "student",
        "audienceType": "GCSE and A-Level English students"
      },
      "assesses": ["Language Analysis", "Identifying Persuasive Techniques", "Writing Skills"],
      "competencyRequired": "Basic English reading comprehension"
    });
  }
  
  if (seo.path === '/blog') {
    return JSON.stringify([
      {
        "@context": "https://schema.org",
        "@type": "Blog",
        "name": "GCSE English Revision Tips and Exam Techniques",
        "description": seo.description,
        "url": `${baseUrl}/blog`,
        "about": ["GCSE English", "A-Level English", "Rhetorical Devices", "Exam Revision"],
        "publisher": { "@type": "Organization", "name": "Wit and Word" }
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is a semantic field?",
            "acceptedAnswer": { "@type": "Answer", "text": "A semantic field is a group of words in a text that share a common theme, topic, or area of meaning. When a writer clusters related vocabulary — words about darkness, war, money, or nature — those words form a semantic field. The pattern is deliberate: by grouping related words, the writer creates atmosphere, reinforces a theme, or steers the reader's emotions in a particular direction." }
          },
          {
            "@type": "Question",
            "name": "Is semantic field a language technique or a structural technique?",
            "acceptedAnswer": { "@type": "Answer", "text": "Semantic field is a language technique, not a structural technique. It describes a pattern of word choices — the way a writer clusters related vocabulary to build atmosphere or reinforce meaning. Because it operates at the level of individual words and their shared meanings (their semantics), it is classified as a language technique in GCSE English exams. When a question asks 'how does the writer use language?', semantic field is a strong and highly rewarded answer." }
          },
          {
            "@type": "Question",
            "name": "What is a semantic field example in Macbeth?",
            "acceptedAnswer": { "@type": "Answer", "text": "In Macbeth, Shakespeare builds a semantic field of darkness and evil that runs throughout the play: 'Come, thick night... the dunnest smoke of hell... black and deep desires... Stars, hide your fires.' Words such as 'thick night', 'dunnest smoke of hell', 'black', and 'deep desires' form a semantic field of darkness and moral corruption. The field begins with the witches in Act 1 and deepens as Macbeth's crimes accumulate." }
          },
          {
            "@type": "Question",
            "name": "What is the effect of a semantic field?",
            "acceptedAnswer": { "@type": "Answer", "text": "A semantic field creates atmosphere, reinforces theme, reveals character, and builds emotional pressure on the reader. The effect is cumulative: no single word is as powerful as the pattern they form together. Common effects include: creating a threatening atmosphere before anything frightening happens, suggesting a theme runs through the entire text, revealing what a character values, and building an emotional response that grows stronger as more words from the same field appear." }
          },
          {
            "@type": "Question",
            "name": "How do you write about a semantic field in a GCSE exam?",
            "acceptedAnswer": { "@type": "Answer", "text": "Use this structure: 'The writer constructs a semantic field of [theme] through words such as \"...\", \"...\", and \"...\" — this suggests that...' For example: 'Dickens creates a semantic field of poverty through words such as \"ragged\", \"threadbare\", and \"want\". The accumulation of these related terms suggests that the Cratchits' hardship is not one problem but a condition that touches every aspect of their lives.' Name the semantic field, list two or three examples, and explain what the overall pattern achieves." }
          }
        ]
      }
    ]);
  }
  
  if (seo.path === '/educators') {
    return JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Rhetorical Devices Teaching Resources",
      "description": seo.description,
      "url": `${baseUrl}/educators`,
      "educationalLevel": ["GCSE", "A-Level"],
      "learningResourceType": "Teaching Resource",
      "audience": {
        "@type": "EducationalAudience",
        "educationalRole": "teacher"
      }
    });
  }
  
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": seo.title,
    "description": seo.description,
    "url": `${baseUrl}${seo.path}`,
    "about": "GCSE and A-Level English revision"
  });
}

const blogPostMetadata = [
  {
    slug: "what-is-a-semantic-field-definition-examples-gcse",
    title: "What is a Semantic Field? Definition, Examples & GCSE Exam Tips",
    excerpt: "A semantic field is one of the most powerful — and most underused — language techniques in GCSE English analysis. Here's what it is, how to spot it, and exactly how to write about it for top marks.",
    date: "2026-05-16",
    author: "The Wit & Word Team",
    category: "Language Techniques"
  },
  {
    slug: "language-techniques-commonly-confused-gcse",
    title: "Metaphor or Simile? Hyperbole or Exaggeration? 6 Language Technique Mix-Ups Explained",
    excerpt: "These six pairs of language techniques trip up GCSE students every year. Here's exactly how to tell them apart — and how to explain the difference in your exam.",
    date: "2026-05-16",
    author: "The Wit & Word Team",
    category: "Exam Technique"
  },
  {
    slug: "language-techniques-macbeth-gcse",
    title: "Language Techniques in Macbeth: 20 Key Examples for GCSE",
    excerpt: "From 'Fair is foul' to 'Tomorrow, and tomorrow, and tomorrow' — master the rhetorical devices Shakespeare uses in Macbeth and learn exactly how to write about them in your GCSE English exam.",
    date: "2026-05-14",
    author: "The Wit & Word Team",
    category: "Set Text Analysis"
  },
  {
    slug: "rhetorical-devices-in-speeches",
    title: "Rhetorical Devices in Speeches: From Churchill to Greta Thunberg",
    excerpt: "The greatest speeches in history share the same persuasive techniques. Learn to identify anaphora, tricolon, and rhetorical questions in famous speeches—then use them in your own Paper 2 writing.",
    date: "2026-02-02",
    author: "The Wit & Word Team",
    category: "Speech Analysis"
  },
  {
    slug: "5-rhetorical-devices-gcse-english",
    title: "5 Rhetorical Devices That Appear in Every GCSE English Paper",
    excerpt: "These five techniques show up again and again in GCSE English exams. Master them and you'll be ready to analyse any unseen text or craft persuasive writing that scores top marks.",
    date: "2026-01-28",
    author: "The Wit & Word Team",
    category: "GCSE Revision"
  },
  {
    slug: "cognitive-benefits-rhetorical-devices",
    title: "The Cognitive Benefits of Learning Rhetorical Devices: What Science Says",
    excerpt: "Learning rhetorical devices doesn't just help with exams—it strengthens your brain. Here's what cognitive science research tells us about pattern recognition, memory, and language mastery.",
    date: "2026-01-12",
    author: "The Wit & Word Team",
    category: "Learning Science"
  },
  {
    slug: "why-rhetoric-matters-gcse-english",
    title: "Why Rhetoric Matters: How Rhetorical Devices Are Tested in GCSE English",
    excerpt: "Rhetorical devices aren't just fancy terms — they're explicitly tested in your GCSE exams. Here's what the mark schemes actually say and how to use this knowledge.",
    date: "2026-01-05",
    author: "The Wit & Word Team",
    category: "Study Tips"
  }
];

function generateBlogPostHtml(post: typeof blogPostMetadata[0]): string {
  const baseUrl = 'https://www.witandword.co.uk';
  const pageUrl = `${baseUrl}/blog/${post.slug}`;
  const imageUrl = `${baseUrl}/opengraph.jpg`;
  const dateFormatted = new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  const structuredData = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        "headline": post.title,
        "description": post.excerpt,
        "datePublished": post.date,
        "dateModified": post.date,
        "author": { "@type": "Organization", "name": "Wit and Word", "url": baseUrl },
        "publisher": { "@type": "Organization", "name": "Wit and Word", "logo": { "@type": "ImageObject", "url": imageUrl } },
        "url": pageUrl,
        "mainEntityOfPage": pageUrl,
        "image": imageUrl,
        "articleSection": post.category
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": baseUrl },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${baseUrl}/blog` },
          { "@type": "ListItem", "position": 3, "name": post.title, "item": pageUrl }
        ]
      }
    ]
  });

  const bodyMarkdown = blogBodyContent[post.slug] || '';
  const articleBody = bodyMarkdown ? markdownToHtml(bodyMarkdown) : `<p>${escapeHtml(post.excerpt)}</p>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(post.title)} | Wit and Word</title>
  <meta name="description" content="${escapeHtml(post.excerpt)}" />
  <link rel="canonical" href="${pageUrl}" />
  <meta property="og:title" content="${escapeHtml(post.title)}" />
  <meta property="og:description" content="${escapeHtml(post.excerpt)}" />
  <meta property="og:url" content="${pageUrl}" />
  <meta property="og:type" content="article" />
  <meta property="og:image" content="${imageUrl}" />
  <meta property="article:published_time" content="${post.date}T00:00:00Z" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(post.title)}" />
  <meta name="twitter:description" content="${escapeHtml(post.excerpt)}" />
  <meta name="twitter:image" content="${imageUrl}" />
  <script type="application/ld+json">${structuredData}</script>
  <style>
    body { font-family: Georgia, serif; max-width: 800px; margin: 0 auto; padding: 20px; color: #1c1917; line-height: 1.7; }
    header { margin-bottom: 40px; }
    nav { margin-bottom: 16px; font-size: 14px; }
    nav a { color: #78350f; text-decoration: none; }
    .category { background: #fef3c7; color: #92400e; padding: 4px 12px; border-radius: 12px; font-size: 14px; display: inline-block; margin-bottom: 12px; }
    h1 { color: #78350f; font-size: 2em; margin: 12px 0; line-height: 1.3; }
    h2 { color: #78350f; font-size: 1.5em; margin: 36px 0 16px; border-bottom: 1px solid #e7e5e4; padding-bottom: 8px; }
    h3 { color: #1c1917; font-size: 1.2em; margin: 24px 0 10px; }
    .meta { color: #78716c; font-size: 14px; margin-bottom: 32px; }
    p { line-height: 1.8; margin-bottom: 16px; }
    ul { padding-left: 24px; margin-bottom: 16px; }
    li { margin-bottom: 8px; line-height: 1.7; }
    blockquote { border-left: 3px solid #d97706; margin: 20px 0; padding: 8px 16px; background: #fffbeb; color: #44403c; font-style: italic; }
    hr { border: none; border-top: 1px solid #e7e5e4; margin: 32px 0; }
    a { color: #78350f; }
    strong { color: #1c1917; }
    code { background: #f5f5f4; padding: 2px 5px; border-radius: 3px; font-size: 0.9em; font-family: monospace; }
    .cta { background: #fffbeb; border: 1px solid #fcd34d; border-radius: 8px; padding: 20px 24px; margin-top: 40px; }
    footer { margin-top: 60px; border-top: 1px solid #e7e5e4; padding-top: 20px; font-size: 14px; color: #78716c; }
  </style>
</head>
<body>
  <header>
    <nav><a href="${baseUrl}">Wit and Word</a> › <a href="${baseUrl}/blog">The Eloquence Blog</a> › ${escapeHtml(post.title)}</nav>
    <span class="category">${escapeHtml(post.category)}</span>
    <h1>${escapeHtml(post.title)}</h1>
    <div class="meta">By ${escapeHtml(post.author)} · ${dateFormatted} · <a href="${baseUrl}/blog/${post.slug}">Read interactive version</a></div>
    <p><strong>${escapeHtml(post.excerpt)}</strong></p>
  </header>
  <main>
    <article>
      ${articleBody}
    </article>
    <div class="cta">
      <p><strong>Explore further:</strong> <a href="${baseUrl}/figures">Browse all 210 rhetorical devices</a> — or <a href="${baseUrl}/login">sign up free</a> to practise with interactive quizzes and spaced-repetition flashcards.</p>
      <ul>
        <li><a href="${baseUrl}/blog">More exam tips and revision strategies</a></li>
        <li><a href="${baseUrl}/students">GCSE &amp; A-Level revision guide</a></li>
        <li><a href="${baseUrl}/glossary">Rhetorical devices glossary</a></li>
      </ul>
    </div>
  </main>
  <footer>
    <nav>
      <a href="${baseUrl}/figures">All Language Techniques</a> |
      <a href="${baseUrl}/students">GCSE Revision</a> |
      <a href="${baseUrl}/blog">Revision Tips</a> |
      <a href="${baseUrl}/glossary">Glossary</a>
    </nav>
    <p>Wit and Word — 210 rhetorical devices from Henry Peacham's Garden of Eloquence (1577).</p>
  </footer>
</body>
</html>`;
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
    <section>
      <h2>What Are Rhetorical Devices?</h2>
      <p>Rhetorical devices (also called persuasive techniques or language techniques) are tools writers use to persuade, engage, and move their readers. In your GCSE and A-Level English exams, you need to identify these devices in unseen texts and explain their effects.</p>
    </section>
    <section>
      <h2>Essential Language Techniques for GCSE English</h2>
      <p>These are the most common persuasive devices you'll encounter in AQA, Edexcel, and OCR English Language papers:</p>
      <ul>
        <li><a href="${baseUrl}/figure/metaphor">Metaphor</a> - Comparing two unlike things directly (e.g., "Life is a journey")</li>
        <li><a href="${baseUrl}/figure/simile">Simile</a> - Comparison using "like" or "as" (e.g., "She ran like the wind")</li>
        <li><a href="${baseUrl}/figure/alliteration">Alliteration</a> - Repeated consonant sounds at the start of words (e.g., "Peter Piper picked")</li>
        <li><a href="${baseUrl}/figure/hyperbole">Hyperbole</a> - Deliberate exaggeration for effect (e.g., "I've told you a million times")</li>
        <li><a href="${baseUrl}/figure/anaphora">Anaphora</a> - Repeating words at the start of sentences for emphasis</li>
        <li><a href="${baseUrl}/figure/antithesis">Antithesis</a> - Contrasting ideas in parallel structure (e.g., "It was the best of times, it was the worst of times")</li>
        <li><a href="${baseUrl}/figure/rhetorical-question">Rhetorical Question</a> - Questions asked for effect, not expecting an answer</li>
        <li><a href="${baseUrl}/figure/emotive-language">Emotive Language</a> - Words chosen to provoke an emotional response</li>
        <li><a href="${baseUrl}/figure/triplet">Rule of Three (Tricolon)</a> - Grouping ideas in threes for impact</li>
        <li><a href="${baseUrl}/figure/personification">Personification</a> - Giving human qualities to non-human things</li>
      </ul>
    </section>
    <section>
      <h2>GCSE English Language Paper 2</h2>
      <p>Paper 2 (Writers' Viewpoints and Perspectives) tests your ability to identify persuasive techniques in non-fiction texts. You'll need to analyse how writers use language to influence readers.</p>
      <p><a href="${baseUrl}/figures">Browse all 210 language techniques</a> | <a href="${baseUrl}/students">GCSE revision guide</a></p>
    </section>
    <section>
      <h2>Set Text Examples</h2>
      <p>See how Shakespeare and other set text authors use rhetorical devices:</p>
      <ul>
        <li><strong>Macbeth:</strong> "Is this a dagger which I see before me?" - <a href="${baseUrl}/figure/rhetorical-question">Rhetorical Question</a></li>
        <li><strong>Romeo and Juliet:</strong> "Parting is such sweet sorrow" - <a href="${baseUrl}/figure/oxymoron">Oxymoron</a></li>
        <li><strong>An Inspector Calls:</strong> "We are members of one body" - <a href="${baseUrl}/figure/metaphor">Metaphor</a></li>
        <li><strong>A Christmas Carol:</strong> "A squeezing, wrenching, grasping, scraping, clutching, covetous old sinner" - <a href="${baseUrl}/figure/accumulation">Accumulation</a></li>
      </ul>
    </section>
    <nav>
      <h2>Start Your Revision</h2>
      <ul>
        <li><a href="${baseUrl}/figures">Complete List of 210 Rhetorical Devices</a></li>
        <li><a href="${baseUrl}/students">GCSE & A-Level Revision Guide</a></li>
        <li><a href="${baseUrl}/blog">Exam Tips & Revision Strategies</a></li>
        <li><a href="${baseUrl}/glossary">Greek & Latin Roots Glossary</a></li>
      </ul>
    </nav>`;
  } else if (seo.path === '/students') {
    additionalContent = `
    <section>
      <h2>AQA GCSE English Language</h2>
      <p>AQA English Language (8700) tests your ability to analyse language in both fiction and non-fiction texts. Paper 1 focuses on explorations in creative reading, while Paper 2 covers writers' viewpoints and perspectives.</p>
      <h3>Key Language Techniques for AQA</h3>
      <ul>
        <li><a href="${baseUrl}/figure/metaphor">Metaphor</a> - Creates vivid imagery by comparing unlike things</li>
        <li><a href="${baseUrl}/figure/simile">Simile</a> - Makes comparisons explicit with "like" or "as"</li>
        <li><a href="${baseUrl}/figure/alliteration">Alliteration</a> - Creates rhythm and emphasis through repeated sounds</li>
        <li><a href="${baseUrl}/figure/hyperbole">Hyperbole</a> - Exaggerates for dramatic or humorous effect</li>
        <li><a href="${baseUrl}/figure/rhetorical-question">Rhetorical Question</a> - Engages the reader directly</li>
        <li><a href="${baseUrl}/figure/emotive-language">Emotive Language</a> - Appeals to readers' emotions</li>
      </ul>
    </section>
    <section>
      <h2>Edexcel GCSE English Language</h2>
      <p>Edexcel English Language focuses on reading and writing skills across fiction, non-fiction, and transactional texts. Understanding persuasive techniques is essential for both papers.</p>
    </section>
    <section>
      <h2>OCR GCSE English Language</h2>
      <p>OCR English Language emphasises close reading and analysis of language. You'll need to identify how writers craft their texts using rhetorical devices.</p>
    </section>
    <section>
      <h2>A-Level English Language</h2>
      <p>A-Level English Language goes deeper into linguistic analysis. Understanding the full range of rhetorical devices helps you write sophisticated essays for coursework and exams.</p>
      <ul>
        <li><a href="${baseUrl}/figure/chiasmus">Chiasmus</a> - Reversed parallel structure (ABBA pattern)</li>
        <li><a href="${baseUrl}/figure/anadiplosis">Anadiplosis</a> - Repeating the end word at the start of the next clause</li>
        <li><a href="${baseUrl}/figure/litotes">Litotes</a> - Understatement through double negatives</li>
        <li><a href="${baseUrl}/figure/synecdoche">Synecdoche</a> - Using a part to represent the whole</li>
        <li><a href="${baseUrl}/figure/metonymy">Metonymy</a> - Substituting a related term for the original</li>
      </ul>
    </section>
    <section>
      <h2>How to Analyse Language in Your Exam</h2>
      <p>Use the WHAT-HOW-WHY structure: identify WHAT technique is used, explain HOW it works, and analyse WHY the writer chose it.</p>
      <p><a href="${baseUrl}/blog">Read our exam technique guides</a></p>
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

  const breadcrumbItems: Array<{[key: string]: string | number}> = [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": baseUrl }
  ];
  if (seo.path !== '/') {
    const pageName = seo.h1 || seo.title.split(' - ')[0];
    breadcrumbItems.push({ "@type": "ListItem", "position": 2, "name": pageName, "item": pageUrl });
  }
  const breadcrumbData = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbItems
  });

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
  <script type="application/ld+json">${breadcrumbData}</script>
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
  const alsoKnownAs = figure.alsoKnownAs ? ` (${figure.alsoKnownAs})` : '';
  const title = figure.alsoKnownAs
    ? `${figure.name} (${figure.alsoKnownAs}): GCSE Examples & Exam Technique | Wit & Word`
    : `${figure.name}: GCSE Examples & Exam Technique | Wit & Word`;
  const description = `${figure.name}${alsoKnownAs} — definition, worked literary examples, and a model WHAT–HOW–WHY exam paragraph for GCSE and A-Level English. Learn how to identify it and write about it for top marks.`;
  const imageUrl = `${baseUrl}/opengraph.jpg`;

  const examLevelLabel = figure.examLevel === 'GCSE Core' ? 'GCSE Core (essential for all students)'
    : figure.examLevel === 'GCSE Higher' ? 'GCSE Higher Tier'
    : figure.examLevel === 'A-Level' ? 'A-Level English Language & Literature'
    : 'GCSE & A-Level English';

  const difficultyLabel = figure.difficulty === 'Apprentice' ? 'foundational'
    : figure.difficulty === 'Scholar' ? 'intermediate'
    : 'advanced';

  const categoryDescription: Record<string, string> = {
    Grammar: 'a grammatical figure — it works by altering the expected form or structure of words and sentences to create a particular effect',
    Rhetoric: 'a rhetorical scheme — it works through the arrangement and repetition of words to create rhythm, emphasis, or persuasive force',
    Logos: 'a figure of logical appeal — it constructs or presents an argument in a way designed to appeal to reason and evidence',
    Pathos: 'a figure of emotional appeal — it is designed to evoke a feeling in the audience, such as sympathy, fear, indignation, or joy',
    Ethos: 'a figure of ethical appeal — it works to establish the speaker\'s credibility, authority, or moral character',
  };

  const categoryExamTip: Record<string, string> = {
    Grammar: `When you spot ${escapeHtml(figure.name.toLowerCase())} in an unseen text, focus your analysis on why the writer chose to alter the normal grammatical pattern. This kind of structural deviation draws the reader's eye and creates emphasis — explain the specific effect it has on pace, tone, or meaning.`,
    Rhetoric: `In GCSE Paper 2 (Writers' Viewpoints and Perspectives) and A-Level Language Analysis, identifying ${escapeHtml(figure.name.toLowerCase())} shows your ability to move beyond surface features. Discuss how the patterning of language shapes the reader's experience — what mood, argument, or feeling does it reinforce?`,
    Logos: `Examiners reward students who can identify how a writer constructs an argument. When you find ${escapeHtml(figure.name.toLowerCase())} in a non-fiction text, explain how it strengthens or structures the writer's reasoning, and consider whether it makes the argument more or less convincing.`,
    Pathos: `Emotional appeal is central to persuasive writing. When ${escapeHtml(figure.name.toLowerCase())} appears in a speech, article, or literary text, analyse the specific emotion the writer is targeting and how effectively the technique achieves it. Higher-mark answers connect the technique directly to the writer's purpose.`,
    Ethos: `Writers use figures of ethical appeal to build trust or authority. When you identify ${escapeHtml(figure.name.toLowerCase())}, consider what impression the writer is trying to create of themselves and how this serves their overall purpose — whether to persuade, reassure, or position themselves as credible.`,
  };

  const firstSentence = escapeHtml(figure.definition.split('.')[0]);
  const categoryIdentifyTip: Record<string, string> = {
    Grammar: `Look for places where the sentence structure feels unusual — where a writer has broken a grammatical convention deliberately. ${escapeHtml(figure.name)} involves: ${firstSentence}.`,
    Rhetoric: `Look for patterns in the language — repetition, mirroring, or parallel structure. ${escapeHtml(figure.name)} is characterised by: ${firstSentence}.`,
    Logos: `Look for the logical structure of the argument — how claims are set up, supported, or deflected. ${escapeHtml(figure.name)} involves: ${firstSentence}.`,
    Pathos: `Look for language that is charged with feeling — strong adjectives, vivid imagery, or direct address. ${escapeHtml(figure.name)} works by: ${firstSentence}.`,
    Ethos: `Look for moments where the writer draws attention to their own authority, experience, or values. ${escapeHtml(figure.name)} involves: ${firstSentence}.`,
  };

  const whatHowWhy = {
    what: `Point to the exact word, phrase, or passage where you see ${escapeHtml(figure.name.toLowerCase())} in use. Name the technique clearly — examiners reward precise use of terminology.`,
    how: `Explain how ${escapeHtml(figure.name.toLowerCase())} works in this specific context. ${categoryDescription[figure.category] || `It functions as a ${escapeHtml(figure.category.toLowerCase())} device`}. Describe what the writer is doing with the language at this moment.`,
    why: `Analyse the effect on the reader. What does the use of ${escapeHtml(figure.name.toLowerCase())} make the reader think, feel, or understand? Connect it to the writer's purpose — to argue, to persuade, to create atmosphere, or to characterise.`,
  };

  const additionalExamplesHtml = figure.additionalExamples && figure.additionalExamples.length > 0
    ? `<h2>More Examples of ${escapeHtml(figure.name)} in Literature</h2>
       <p>Here are further examples from literary texts, speeches, and set texts that GCSE and A-Level students commonly study:</p>
       ${figure.additionalExamples.map(ex =>
         `<blockquote>"${escapeHtml(ex.text)}" <cite>— ${escapeHtml(ex.source)}</cite></blockquote>`
       ).join('\n       ')}`
    : '';

  const etymologyHtml = figure.etymology
    ? `<h2>Word Origin of ${escapeHtml(figure.name)}</h2>
       <p>${escapeHtml(figure.etymology)}. Understanding the etymology helps you remember the meaning: the root reveals the core action the figure performs on language.</p>`
    : '';

  const relatedFigures = figures
    .filter(f => f.category === figure.category && f.id !== figure.id)
    .slice(0, 8);

  const relatedLinksHtml = relatedFigures.length > 0
    ? `<section>
        <h2>Related ${escapeHtml(figure.category)} Techniques</h2>
        <p>These language techniques belong to the same category as ${escapeHtml(figure.name)} and are often tested alongside it in GCSE and A-Level exams:</p>
        <ul>${relatedFigures.map(f =>
          `<li><a href="${baseUrl}/figure/${f.id}">${escapeHtml(f.name)}</a>${f.alsoKnownAs ? ` (also known as ${escapeHtml(f.alsoKnownAs)})` : ''} — ${escapeHtml(f.definition.slice(0, 80))}${f.definition.length > 80 ? '...' : ''}</li>`
        ).join('')}</ul>
       </section>`
    : '';

  const primarySourcesHtml = figure.primarySources && figure.primarySources.length > 0
    ? `<section>
        <h2>Scholarly Sources</h2>
        <ul>${figure.primarySources.map(s =>
          `<li>${escapeHtml(s.author)}, <em>${escapeHtml(s.work)}</em> (${escapeHtml(String(s.year))})${s.note ? ` — ${escapeHtml(s.note)}` : ''}</li>`
        ).join('')}</ul>
       </section>`
    : '';

  const structuredData = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    "name": figure.name,
    "description": figure.definition,
    ...(figure.alsoKnownAs && { "alternateName": figure.alsoKnownAs }),
    "inDefinedTermSet": {
      "@type": "DefinedTermSet",
      "name": "Rhetorical Devices for GCSE and A-Level English",
      "url": `${baseUrl}/figures`,
      "description": "210 language techniques and persuasive devices from Henry Peacham's Garden of Eloquence, essential for GCSE and A-Level English revision"
    },
    "termCode": figure.id,
    "url": pageUrl,
    "educationalLevel": figure.examLevel || "Secondary",
    "teaches": `How to identify and analyse ${figure.name} in literary and non-fiction texts`,
    "hasPart": figure.additionalExamples?.slice(0, 3).map(ex => ({
      "@type": "Quotation",
      "text": ex.text,
      "citation": ex.source
    })) || []
  });

  const identifyAnswer = (categoryIdentifyTip[figure.category] || `Look for the deliberate use of ${figure.name.toLowerCase()} — ${firstSentence.toLowerCase()}.`) +
    ` When scanning an unseen text, ask yourself whether the writer appears to be using a deliberate structural or linguistic choice here that matches this pattern.`;

  const examAnswer = `Use the WHAT–HOW–WHY framework. First, WHAT: name ${figure.name.toLowerCase()} and point to the exact word, phrase, or passage. Then, HOW: explain how it works — ${(categoryDescription[figure.category] || `it functions as a ${figure.category.toLowerCase()} device`).replace(/^a /, '')}. Finally, WHY: analyse the effect on the reader — what does this make them think, feel, or understand, and how does it serve the writer's purpose?`;

  const baseFAQs = [
    {
      "@type": "Question",
      "name": `What is ${figure.name.toLowerCase()}${figure.alsoKnownAs ? ` (${figure.alsoKnownAs.toLowerCase()})` : ''}?`,
      "acceptedAnswer": { "@type": "Answer", "text": figure.definition }
    },
    {
      "@type": "Question",
      "name": `How do you identify ${figure.name.toLowerCase()} in a text?`,
      "acceptedAnswer": { "@type": "Answer", "text": identifyAnswer }
    },
    {
      "@type": "Question",
      "name": `How do you write about ${figure.name.toLowerCase()} in a GCSE exam?`,
      "acceptedAnswer": { "@type": "Answer", "text": examAnswer }
    },
    {
      "@type": "Question",
      "name": `Can you give an example of ${figure.name.toLowerCase()} in literature?`,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": `"${figure.example}" — ${figure.exampleSource}${figure.additionalExamples && figure.additionalExamples.length > 0 ? `. Another example: "${figure.additionalExamples[0].text}" — ${figure.additionalExamples[0].source}` : ''}`
      }
    }
  ];

  const customFAQs = (figure.faqs || []).map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
  }));

  const faqData = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [...baseFAQs, ...customFAQs]
  });

  const breadcrumbData = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${baseUrl}` },
      { "@type": "ListItem", "position": 2, "name": "All Figures", "item": `${baseUrl}/figures` },
      { "@type": "ListItem", "position": 3, "name": figure.name, "item": pageUrl }
    ]
  });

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
  <meta property="og:site_name" content="Wit and Word - GCSE English Revision" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${imageUrl}" />
  <link rel="canonical" href="${pageUrl}" />
  <script type="application/ld+json">${structuredData}</script>
  <script type="application/ld+json">${faqData}</script>
  <script type="application/ld+json">${breadcrumbData}</script>
</head>
<body>
  <header>
    <nav><a href="${baseUrl}">Wit and Word</a> › <a href="${baseUrl}/figures">All Figures</a> › ${escapeHtml(figure.name)}</nav>
  </header>
  <main>
    <article>
      <h1>${escapeHtml(figure.name)}${figure.alsoKnownAs ? ` (${escapeHtml(figure.alsoKnownAs)})` : ''}</h1>
      <p><strong>Category:</strong> ${escapeHtml(figure.category)} | <strong>Level:</strong> ${escapeHtml(examLevelLabel)} | <strong>Difficulty:</strong> ${escapeHtml(difficultyLabel)}</p>
      ${figure.pronunciation ? `<p><strong>Pronunciation:</strong> ${escapeHtml(figure.pronunciation)}</p>` : ''}
      ${figure.alsoKnownAs ? `<p><strong>Also known as:</strong> ${escapeHtml(figure.alsoKnownAs)}</p>` : ''}

      <h2>What is ${escapeHtml(figure.name)}?</h2>
      <p>${escapeHtml(figure.definition)}</p>
      <p>${escapeHtml(figure.name)} is ${escapeHtml(categoryDescription[figure.category] || `a figure of ${figure.category.toLowerCase()}`)}, making it a ${escapeHtml(difficultyLabel)}-level technique${figure.examLevel ? ` most relevant to students studying at ${escapeHtml(figure.examLevel)} level` : ''}. It was catalogued by Henry Peacham in <em>The Garden of Eloquence</em> (1577) as part of his comprehensive survey of rhetorical devices used by classical orators and Renaissance writers.</p>

      ${etymologyHtml}

      <h2>Example of ${escapeHtml(figure.name)}</h2>
      <blockquote>"${escapeHtml(figure.example)}" <cite>— ${escapeHtml(figure.exampleSource)}</cite></blockquote>

      ${additionalExamplesHtml}

      <h2>How to Identify ${escapeHtml(figure.name)} in a Text</h2>
      <p>${categoryIdentifyTip[figure.category] || `Look carefully at the structure and word choice of the passage.`}</p>
      <p>When scanning an unseen text in your exam, ask yourself: does the writer appear to be using a deliberate pattern, repetition, or structural choice here? If the effect matches the definition of ${escapeHtml(figure.name)} — ${firstSentence} — you have likely found it.</p>

      <section>
        <h2>How to Analyse ${escapeHtml(figure.name)} in Your Exam (WHAT, HOW, WHY)</h2>
        <p>Examiners at GCSE and A-Level want you to go beyond simply naming a technique. Use the WHAT–HOW–WHY framework to structure a high-scoring analytical point:</p>
        <ul>
          <li><strong>WHAT:</strong> ${whatHowWhy.what}</li>
          <li><strong>HOW:</strong> ${whatHowWhy.how}</li>
          <li><strong>WHY:</strong> ${whatHowWhy.why}</li>
        </ul>
        <p>${categoryExamTip[figure.category] || ''}</p>
      </section>

      <section>
        <h2>Exam Advice for ${escapeHtml(examLevelLabel)}</h2>
        ${figure.examLevel === 'GCSE Core' || figure.examLevel === 'GCSE Higher' ? `
        <p>This technique — ${escapeHtml(figure.name.toLowerCase())} — may appear in AQA, Edexcel, and OCR English Language and English Literature papers. In Language papers, it is most likely to feature in the reading section (analysing a non-fiction or literary non-fiction extract) and the writing section (when crafting your own persuasive or descriptive piece). In Literature papers, look for it when analysing the language of poems, plays, or prose.</p>
        <p>For AQA English Language Paper 2 Question 3 (language analysis) and Question 4 (comparison), identifying ${escapeHtml(figure.name.toLowerCase())} and explaining its effect on the reader is exactly the kind of evidence that moves answers into the higher mark bands.</p>
        ` : figure.examLevel === 'A-Level' ? `
        <p>At A-Level, ${escapeHtml(figure.name.toLowerCase())} is particularly valuable: examiners expect students to discuss a wide range of linguistic and rhetorical features with precision and depth. You should not only identify the technique but also consider its historical and cultural context, the writer's likely intent, and how a reader's interpretation might vary.</p>
        <p>In A-Level Language Investigation and Comparative Study tasks, awareness of ${escapeHtml(figure.name.toLowerCase())} demonstrates the kind of sophisticated linguistic toolkit that distinguishes top-grade responses.</p>
        ` : `
        <p>${escapeHtml(figure.name)} is an advanced rhetorical figure studied at university level and by those with a specialist interest in classical rhetoric, Renaissance literature, or the history of the English language. While it falls outside the standard GCSE and A-Level specifications, it appears in the works of Shakespeare, Milton, and other canonical writers — and recognising it demonstrates a depth of linguistic knowledge that goes well beyond the examination classroom.</p>
        <p>For A-Level students pushing into the highest mark bands, awareness of figures like ${escapeHtml(figure.name.toLowerCase())} can enrich comparative and language investigation work. Describing it accurately as a deliberate structural or linguistic choice — and explaining its specific effect on the reader — shows the kind of sophisticated analytical vocabulary that distinguishes the most exceptional responses. At undergraduate level and beyond, ${escapeHtml(figure.name.toLowerCase())} is part of the complete toolkit of classical rhetoric as catalogued by Peacham, Puttenham, and Quintilian.</p>
        <p>If you encounter ${escapeHtml(figure.name.toLowerCase())} in an unseen text or in independent reading, the analytical approach remains the same: identify the pattern, explain how it works structurally or semantically, and consider what effect the writer achieves by using this particular figure rather than a simpler alternative.</p>
        `}
      </section>
    </article>

    ${relatedLinksHtml}

    ${primarySourcesHtml}

    <section>
      <h2>Practice ${escapeHtml(figure.name)} with Interactive Quizzes</h2>
      <p>The best way to remember rhetorical devices is to practise identifying them. Wit and Word offers free interactive quizzes covering all 210 figures from Peacham's Garden of Eloquence, with examples drawn from Shakespeare, Dickens, and other set texts.</p>
      <ul>
        <li><a href="${baseUrl}/figures">Browse all 210 language techniques</a></li>
        <li><a href="${baseUrl}/students">GCSE &amp; A-Level revision guide</a></li>
        <li><a href="${baseUrl}/blog">Exam tips and revision strategies</a></li>
        <li><a href="${baseUrl}/glossary">Rhetorical devices glossary</a></li>
      </ul>
    </section>
  </main>
  <footer>
    <nav>
      <a href="${baseUrl}/figures">All Language Techniques</a> |
      <a href="${baseUrl}/students">GCSE Revision</a> |
      <a href="${baseUrl}/educators">For Teachers</a> |
      <a href="${baseUrl}/blog">Revision Tips</a> |
      <a href="${baseUrl}/glossary">Glossary</a>
    </nav>
    <p>Wit and Word — 210 rhetorical devices from Henry Peacham's Garden of Eloquence (1577). Essential revision for GCSE and A-Level English.</p>
  </footer>
</body>
</html>`;
}

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {

  // Dynamic sitemap — always reflects current figure data and lastmod dates
  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    const baseUrl = 'https://www.witandword.co.uk';
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

    const corePages = [
      { path: '/',               priority: '1.0', changefreq: 'weekly' },
      { path: '/figures',        priority: '0.95', changefreq: 'weekly' },
      { path: '/students',       priority: '0.90', changefreq: 'weekly' },
      { path: '/educators',      priority: '0.85', changefreq: 'weekly' },
      { path: '/glossary',       priority: '0.85', changefreq: 'weekly' },
      { path: '/blog',           priority: '0.80', changefreq: 'weekly' },
      { path: '/learning',       priority: '0.75', changefreq: 'monthly' },
      { path: '/why-rhetoric',   priority: '0.70', changefreq: 'monthly' },
      { path: '/who-benefits',   priority: '0.70', changefreq: 'monthly' },
      { path: '/about-research', priority: '0.65', changefreq: 'monthly' },
      { path: '/privacy',        priority: '0.20', changefreq: 'yearly' },
      { path: '/terms',          priority: '0.20', changefreq: 'yearly' },
    ];

    const coreXml = corePages.map(p => `  <url>
    <loc>${baseUrl}${p.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`).join('\n');

    const getFigurePriority = (f: typeof figures[0]) => {
      if (f.difficulty === 'Apprentice') return '0.92';
      if (f.difficulty === 'Scholar') return '0.82';
      return '0.70';
    };
    const getFigureChangefreq = (f: typeof figures[0]) => {
      if (f.difficulty === 'Apprentice') return 'weekly';
      if (f.difficulty === 'Scholar') return 'monthly';
      return 'yearly';
    };

    const figureXml = figures.map(f => `  <url>
    <loc>${baseUrl}/figure/${f.id}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${getFigureChangefreq(f)}</changefreq>
    <priority>${getFigurePriority(f)}</priority>
  </url>`).join('\n');

    const blogXml = blogPostMetadata.map(p => `  <url>
    <loc>https://www.witandword.co.uk/blog/${p.slug}</loc>
    <lastmod>${p.date}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
  </url>`).join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${coreXml}
${blogXml}
${figureXml}
</urlset>`;

    res.set('Content-Type', 'application/xml').send(xml);
  });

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

  // Bot handler for individual blog post pages
  // Social bot handler for shared quiz results — generates score-specific OG tags
  app.get('/quiz/result', (req: Request, res: Response, next: NextFunction) => {
    const userAgent = req.get('User-Agent');
    if (!isSocialBot(userAgent)) {
      return next();
    }
    const score = parseInt(req.query.score as string) || 0;
    const total = parseInt(req.query.total as string) || 10;
    const difficulty = (req.query.difficulty as string) || 'Apprentice';
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;

    const rankLabel = pct === 100 ? 'Master of Rhetoric'
      : pct >= 80 ? 'Scholar of Rhetoric'
      : pct >= 60 ? 'Apprentice Rhetorician'
      : 'Rhetoric Student';

    const ogTitle = `I scored ${score}/${total} on the ${difficulty} quiz — can you beat it? | Wit & Word`;
    const ogDesc = `${score} out of ${total} correct — ${rankLabel}. Test your own knowledge of rhetorical figures from Shakespeare, Dickens & Milton. Free to play at Wit & Word.`;
    const canonicalUrl = `https://www.witandword.co.uk/quiz/result?score=${score}&total=${total}&difficulty=${encodeURIComponent(difficulty)}`;

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${ogTitle}</title>
  <meta name="description" content="${ogDesc}" />
  <meta name="robots" content="noindex" />
  <link rel="canonical" href="${canonicalUrl}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:title" content="${ogTitle}" />
  <meta property="og:description" content="${ogDesc}" />
  <meta property="og:image" content="https://www.witandword.co.uk/opengraph.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:site_name" content="Wit and Word — Garden of Eloquence" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${ogTitle}" />
  <meta name="twitter:description" content="${ogDesc}" />
  <meta name="twitter:image" content="https://www.witandword.co.uk/opengraph.jpg" />
</head>
<body>
  <h1>Quiz Result: ${score}/${total} — ${difficulty} Level</h1>
  <p>${ogDesc}</p>
  <p><a href="https://www.witandword.co.uk/figures">Browse all 210 rhetorical figures</a> or <a href="https://www.witandword.co.uk/">take the quiz yourself</a>.</p>
</body>
</html>`;
    res.status(200).set({ 'Content-Type': 'text/html' }).send(html);
  });

  app.get('/blog/:slug', (req: Request, res: Response, next: NextFunction) => {
    const userAgent = req.get('User-Agent');
    if (!isSocialBot(userAgent)) {
      return next();
    }
    const post = blogPostMetadata.find(p => p.slug === req.params.slug);
    if (!post) {
      return next();
    }
    const html = generateBlogPostHtml(post);
    res.status(200).set({ 'Content-Type': 'text/html' }).send(html);
  });

  // Redirect common alternative names to their canonical figure IDs
  const FIGURE_ALIASES: Record<string, string> = {
    'rhetorical-question': 'erotema',
    'emotive-language': 'pathopoeia',
    'triplet': 'tricolon',
    'congeries': 'accumulation',
  };
  app.get('/figure/:id', (req: Request, res: Response, next: NextFunction) => {
    const alias = FIGURE_ALIASES[req.params.id];
    if (alias) {
      return res.redirect(301, `https://www.witandword.co.uk/figure/${alias}`);
    }
    next();
  });

  // Block literal search template URL from indexing
  app.get('/figures', (req: Request, res: Response, next: NextFunction) => {
    if (req.query.search === '{search_term_string}') {
      return res.redirect(301, '/figures');
    }
    next();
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
