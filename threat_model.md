# Threat Model

## Project Overview

Wit and Word is a public-facing educational web application deployed on Replit at `https://www.witandword.co.uk`. The production stack is a React frontend with an Express/Node.js backend and PostgreSQL storage via Drizzle ORM. Authentication uses either Replit OIDC or passwordless magic links sent by email. Payments and subscription management use Stripe. The deployment is public, so all browser-accessible routes and API endpoints should be treated as internet-reachable. Replit handles TLS termination for deployed traffic.

## Assets

- **User accounts and sessions** — session cookies, Replit OIDC session state, and magic-link sign-in capability. Compromise allows account takeover and access to user progress, purchases, and premium features.
- **User personal data** — email addresses, usernames, quiz history, flashcard progress, refund requests, and user-submitted content. This is sensitive educational and account data that should stay scoped to the correct user and admin.
- **Payment and subscription state** — Stripe customer IDs, checkout session state, subscription status, refund eligibility, and premium entitlements. Tampering here can create free premium access or unauthorized refund/payment operations.
- **Admin-only moderation and user-management data** — report insights, quote suggestions, and full user lists. Exposure or unauthorized mutation would let attackers influence content moderation or access broad user records.
- **Application secrets and signing material** — `SESSION_SECRET`, `DATABASE_URL`, Replit identity tokens, Stripe connector secrets, and Resend credentials. Compromise would undermine session integrity, mail authenticity, and payment trust.
- **Email trust** — magic-link emails, reminder emails, unsubscribe links, and admin alert emails. These flows cross a trust boundary between the application and user/admin inboxes and can be abused for phishing or unwanted actions if URL construction and output encoding are weak.

## Trust Boundaries

- **Browser to API** — all client input is untrusted. Every API route must validate input and enforce authorization server-side.
- **Cross-site web to session cookie boundary** — the app uses cookie-backed sessions. Because browser cookies can be sent automatically, state-changing routes must defend against cross-site request forgery.
- **API to PostgreSQL** — the backend has direct access to core user, session, payment, and moderation tables. Injection or broken authorization at the API layer can expose or alter the full dataset.
- **API to email provider** — the backend sends login links, reminders, and admin alerts through Resend. Any attacker-controlled content or URL generation here can turn the app into a phishing or spam relay.
- **API to Stripe** — the backend creates checkout and billing-portal sessions and trusts Stripe session state to grant premium access. Request parameters and callback state must remain bound to the authenticated user.
- **Public / authenticated / admin boundary** — public marketing/blog routes, authenticated user routes, premium-only features, and owner-only admin routes all coexist in one server. These checks must be enforced on the backend, not just in the UI.
- **Production / dev-only boundary** — `server/index.ts`, `server/routes.ts`, `server/storage.ts`, `server/emailService.ts`, `server/stripe*.ts`, `server/webhookHandlers.ts`, `shared/schema.ts`, and security-relevant client code are production scope. `server/vite.ts`, local scripts, and dev tooling should usually be ignored unless a production path reaches them.

## Scan Anchors

- **Production entry points:** `server/index.ts`, `server/routes.ts`, `server/replit_integrations/auth/replitAuth.ts`, `client/src/main.tsx`.
- **Highest-risk code areas:** magic-link auth in `server/routes.ts`; session config in `server/replit_integrations/auth/replitAuth.ts`; payment flows in `server/routes.ts`, `server/stripeService.ts`, `server/stripeClient.ts`; moderation/admin flows in `server/routes.ts`, `server/reportAnalysisService.ts`, `server/emailService.ts`.
- **Public surfaces:** landing/blog/figure pages, `/api/auth/magic-link`, `/api/products`, `/api/leaderboard`, `/api/figure-reports`, `/api/unsubscribe/:token`.
- **Authenticated surfaces:** quiz/progress/flashcards, checkout verification, billing portal, refund requests, quote suggestions, challenge endpoints.
- **Admin surfaces:** `/api/admin/*` endpoints gated by the configured admin email.
- **Dev-only areas to usually ignore:** Vite/dev server integration, local build scripts, and non-production tooling under `script/` and `scripts/` unless a production route invokes them.

## Threat Categories

### Spoofing

The application allows sign-in through Replit OIDC and through emailed magic links. The system must ensure that login URLs, callback URLs, and session state are bound to the real deployment origin and the intended user. Admin privileges are derived from a single configured email address, so identity assertions reaching that boundary must stay trustworthy.

### Tampering

Users can submit quiz progress, flashcard reviews, challenge actions, report submissions, quote suggestions, refund requests, and billing actions. The server must validate all request bodies and enforce ownership and premium/admin checks server-side. Stripe-related state changes must stay tied to the authenticated user rather than attacker-controlled request parameters.

### Information Disclosure

The application stores user emails, progress history, challenge state, moderation submissions, and refund records. Protected endpoints must only return the current user's data unless the route is truly admin-only. Error messages, logs, and emails must not leak secrets, sensitive user data, or attacker-controlled content in ways that expose other users or internal state.

### Denial of Service

Public endpoints that send emails or trigger processing — especially magic-link requests and report-analysis flows — can be abused for spam, inbox flooding, or backend cost amplification if they lack effective abuse controls. The application should keep expensive public work bounded and rate limited.

### Elevation of Privilege

Premium-only and admin-only actions share the same backend as public features. The server must prevent unauthorized users from reaching admin routes, mutating moderation state, granting themselves premium access, or acting on other users' resources. Cookie-backed authenticated routes must also defend against CSRF so a third-party site cannot silently exercise a victim's privileges.
