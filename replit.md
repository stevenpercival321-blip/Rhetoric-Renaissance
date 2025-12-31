# Wit and Word - The Garden of Eloquence

**Domain:** www.witandword.co.uk (live)

## Overview

A gamified educational web application for learning rhetorical figures from Tudor England and Renaissance literature. Users explore 190+ rhetorical devices from Henry Peacham's "Garden of Eloquence" (1577), take quizzes to test their knowledge, and can upgrade to premium for full access. The app features a parchment-themed aesthetic inspired by Shakespearean manuscripts.

## Monetization

**Freemium Model - Scholar's License:**
- **Guest Mode:** 4 quizzes total before requiring account, progress saved locally only, 20 questions/day limit
- **Free Tier (Signed In):** 49 Apprentice figures, 10 questions max per quiz, 20 questions/day, solo mode only, progress synced
- **Premium ($12.99 one-time or $4.99/month):** All 190+ figures, unlimited questions, battle mode, Scholar & Master difficulties, 14-day money-back guarantee

**Payment Processing:** Stripe integration with secure session verification

## User Preferences

Preferred communication style: Simple, everyday language.

**IMPORTANT - URL Format:** Always use `https://www.witandword.co.uk` (with www.) for all external links, social sharing, meta tags, and canonical URLs. Never use the non-www version as it causes security warnings for users.

**Admin Page:** Access at `/peacham1` (obscured for security)

## Copyright Policy for Literary Examples

**Rule:** Prefer works that are public domain in BOTH UK and US jurisdictions. Short educational quotes (1-2 sentences) from copyrighted works are acceptable under fair use/fair dealing.

**Safe Sources (Public Domain in Both UK & US):**
- Shakespeare, Dickens, Keats, Blake, Milton, Donne, Austen
- King James Bible (1611)
- The Great Gatsby (Fitzgerald, 1925) - US public domain since 2021
- Works by authors who died before 1954 (UK: life+70, US: published before 1928)

**Avoid (Extended Copyrighted Excerpts):**
- George Orwell (1984, Animal Farm) - US copyright until 2045
- J.B. Priestley (An Inspector Calls) - UK copyright until 2054
- Margaret Atwood (The Handmaid's Tale) - actively copyrighted

**Fair Use Exception (Short Quotes Acceptable):**
- Short quotes (1-2 sentences) with attribution for educational commentary qualify as fair use/fair dealing
- Churchill wartime speeches - short excerpts for rhetoric education
- MLK "I Have a Dream" - brief excerpts for rhetoric education
- Modern political speeches (Obama, etc.) - brief educational citations

**Set Text Examples:** Focus on Macbeth, Romeo & Juliet, A Christmas Carol, Othello, King Lear, The Great Gatsby

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack React Query for server state, local React state for UI
- **Styling**: Tailwind CSS v4 with shadcn/ui component library (New York style)
- **Animations**: Framer Motion for page transitions and UI effects
- **Build Tool**: Vite with custom plugins for Replit integration

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ESM modules
- **API Pattern**: RESTful endpoints under `/api/*`
- **Authentication**: Replit OpenID Connect (OIDC) with Passport.js
- **Session Storage**: PostgreSQL-backed sessions via connect-pg-simple

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` (shared between client/server)
- **Tables**: users, sessions, quizResults, userProgress, challenges
- **Migrations**: Drizzle Kit with `db:push` command

### Authentication & Authorization
- **Primary Method**: Magic Link (passwordless email login via Resend)
  - User enters email → receives magic link → clicks to sign in
  - Tokens: 32-byte random, 15-minute expiry, single-use enforced
  - Schema: `magic_link_tokens` table with token, email, expiresAt, usedAt
  - API: `POST /api/auth/magic-link`, `GET /api/auth/verify/:token`, `POST /api/auth/logout`
- **Fallback Method**: Replit Auth via OpenID Connect (legacy, still supported)
- **Session**: Express sessions stored in PostgreSQL (supports both auth methods)
- **Premium Access**: Boolean flag on user record, gated features in frontend

### Payment Integration
- **Provider**: Stripe (via Replit connector)
- **Products**: Scholar's License with one-time ($12.99) and monthly ($4.99) options
- **Webhooks**: Managed webhook processing via stripe-replit-sync
- **Schema**: Stripe data synced to separate `stripe` schema in PostgreSQL

### Key Design Patterns
- **Monorepo Structure**: Client (`client/`), server (`server/`), shared types (`shared/`)
- **Path Aliases**: `@/` for client src, `@shared/` for shared code
- **API Client**: Custom fetch wrapper with React Query integration
- **Type Safety**: Zod schemas for validation, Drizzle-Zod for DB types

### Spaced Repetition System
- **Algorithm**: SM-2 with ease factor (starting 2.5, min 1.3), interval scheduling
- **Schema Fields**: `easeFactor`, `interval`, `nextReviewDate`, `repetitions` on userProgress table
- **API Endpoints**: `GET /api/flashcards/due`, `POST /api/flashcards/review`
- **UI**: Flashcards page with "Spaced Repetition" toggle showing due cards
- **Email Reminders**:
  - Daily cron checks for users with due flashcards and `emailReminders: true`
  - Maximum 1 email per 24 hours (tracked via `lastReminderSentAt` field)
  - One-click unsubscribe via HMAC-signed token (30-day expiry, uses SESSION_SECRET)
  - Endpoint: `GET /api/unsubscribe/:token` - verifies signature and disables reminders
  - Settings page toggle for manual preference management

### Figure of the Day
- **Location**: `client/src/components/FigureOfTheDay.tsx`
- **Algorithm**: Deterministic daily selection based on day-of-year modulo total figures
- **Display**: Shows on Landing page with definition, example, and category

### Challenge a Friend (Premium Feature)
- **Location**: `client/src/pages/Challenge.tsx`
- **Schema**: `challenges` table with code, creatorId, opponentId, scores, figureIds, difficulty, status
- **Flow**: Create challenge → Share 12-char code → Friend accepts → Both take same quiz → Compare scores
- **API Endpoints**: 
  - `POST /api/challenges` - Create challenge (premium only)
  - `GET /api/challenges` - List user's challenges
  - `GET /api/challenges/:code` - Get single challenge
  - `POST /api/challenges/:code/accept` - Accept challenge
  - `POST /api/challenges/:code/submit` - Submit score
  - `PUT /api/users/username` - Set username (premium only)
- **Expiration**: Challenges expire after 7 days

### User Content Reporting System
- **Location**: `client/src/components/ReportFigure.tsx`
- **Schema**: `figure_reports` table for individual reports, `figure_report_insights` for aggregated analysis
- **Report Types**: wrong_answer, unclear_definition, bad_example, other
- **UI**: Flag icon appears on Quiz (after answering) and individual Figure pages
- **Automated Analysis**:
  - Threshold: 3+ reports triggers email alert to admin
  - Email sent to scholar@witandword.co.uk with figure name, report count, dominant issue, sample comments
  - Service: `server/reportAnalysisService.ts` handles aggregation and alerting
- **Admin API Endpoints** (premium users only):
  - `GET /api/admin/report-insights` - View all flagged figures
  - `POST /api/admin/report-insights/:figureId/status` - Update review status
  - `POST /api/admin/run-analysis` - Manually trigger full analysis

### User Quote Suggestion System
- **Location**: `client/src/components/SuggestQuote.tsx`, `client/src/pages/Admin.tsx`
- **Schema**: `figure_example_suggestions` for pending submissions, `figure_examples` for approved quotes
- **Target**: 20 examples per figure (button auto-hides when reached)
- **Flow**: User clicks "Suggest Quote" → enters quote + source → submits for review → admin approves/rejects
- **Rate Limiting**: Maximum 5 suggestions per user per day
- **UI**: "Suggest Quote" button on figure detail pages (Examples section)
- **Admin Page**: `/admin` - Review pending suggestions, approve/reject with one click
- **API Endpoints**:
  - `GET /api/figures/:id/examples` - Get approved examples and suggestion availability
  - `POST /api/figures/:id/examples/suggest` - Submit new suggestion (auth required)
  - `GET /api/admin/quote-suggestions` - List all suggestions (premium only)
  - `POST /api/admin/quote-suggestions/:id/approve` - Approve suggestion (premium only)
  - `POST /api/admin/quote-suggestions/:id/reject` - Reject suggestion (premium only)

### Refund Request System (14-Day Money-Back Guarantee)
- **Location**: `client/src/pages/Settings.tsx` (UI), `server/routes.ts` (API)
- **Schema**: `refund_requests` table with userId, reason, status, stripeRefundId, processedAt
- **User Fields**: `premiumPurchasedAt`, `premiumProductType` on users table to track purchase date
- **Eligibility**: Premium users within 14 days of purchase, no existing pending/approved refund
- **Flow**: User clicks "Request Refund" in Settings → enters optional reason → submits → admin receives email → processes in Stripe dashboard
- **UI**: "Money-Back Guarantee" card appears in Settings when eligible (shows days remaining)
- **API Endpoints**:
  - `GET /api/refund/eligibility` - Check if user can request refund
  - `POST /api/refund/request` - Submit refund request (sends email to ADMIN_ALERT_EMAIL)
- **Messaging**: Upgrade page displays 14-day guarantee badge

## External Dependencies

### Third-Party Services
- **Stripe**: Payment processing for premium subscriptions
- **Replit Auth**: User authentication via OIDC
- **PostgreSQL**: Primary database (provisioned via Replit)

### Key NPM Packages
- **Database**: drizzle-orm, pg, connect-pg-simple
- **Auth**: passport, openid-client, express-session
- **Payments**: stripe, stripe-replit-sync
- **UI**: @radix-ui/* components, framer-motion, canvas-confetti
- **Validation**: zod, @hookform/resolvers

### Environment Variables Required
- `DATABASE_URL`: PostgreSQL connection string
- `SESSION_SECRET`: Express session encryption key
- `RESEND_API_KEY`: Resend API key for magic link emails
- `ISSUER_URL`: Replit OIDC issuer (defaults to https://replit.com/oidc)
- `REPL_ID`: Replit environment identifier
- Stripe credentials via Replit connector

## Scholarly Content Enhancement (Ongoing)

### Primary Source for Figure Definitions
- **Henry Peacham's "Garden of Eloquence" (1593)** - Full text available at:
  - Perseus Digital Library: https://www.perseus.tufts.edu/hopper/collection?collection=Perseus:collection:Peachum_Garden
  - Tropes section: https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.03.0082
  - Schemes section: https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.03.0096
- Licensed under Creative Commons Attribution-ShareAlike 3.0

### Figures Already Enhanced with Peacham Commentary
- metaphor, synecdoche, anadiplosis, epizeuxis, climax, catachresis

### Enhancement Pattern
When updating figure definitions:
1. Fetch Peacham's original definition from Perseus
2. Adapt the Tudor English for modern readability while preserving scholarly flavor
3. Include Peacham's practical notes on usage (e.g., "serveth to expresse a vehement affection")
4. Add warnings or cautions Peacham mentions (e.g., "unfit among ignorant hearers")

### Remaining Work
- ~190+ figures could still benefit from Peacham's scholarly commentary
- Focus on commonly-used figures first (anaphora, antithesis, chiasmus, etc.)

### Pending A/B Test Idea (Remind User: Early January 2025)
- **Suggestion**: Test whether placing the "When you sign up, you'll unlock" benefits box *above* the "Begin Your Study" button converts better than below
- **Rationale**: Showing value before the CTA may increase sign-up conversions
- **Status**: Awaiting user decision to implement test

### SEO: Modern Equivalents (alsoKnownAs Field)
- **Purpose**: Improve searchability by adding common modern names for archaic rhetorical terms
- **Field**: `alsoKnownAs?: string` on Figure interface
- **UI Display**: Shows "Also known as: [term]" on FigureDetail page below the figure name
- **SEO Enhancement**: Included in page title, meta description, and schema.org `alternateName`
- **Figures with Modern Names**:
  - Sarcasmus → Sarcasm
  - Litotes → Understatement
  - Synecdoche → Part for Whole
  - Metonymy → Name Substitution
  - Anaphora → Repetition at the Start
  - Antithesis → Contrast
  - Chiasmus → Reverse Parallelism (ABBA Pattern)
  - Hyperbole → Exaggeration