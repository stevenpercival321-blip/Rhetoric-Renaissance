---
name: Agent-directed site decisions
description: Responsibility context for reviewing the website and earlier recommendations.
---

Treat the website’s existing design, architecture, content structure, SEO setup, sitemap, and previously recommended changes as decisions designed or directed by Replit Agent, not as independent choices made by the user.

**Why:** The user followed the agent’s recommendations and wants accountability preserved, particularly when diagnosing indexing and reliability problems. Advice must not distance the agent from earlier decisions or imply that the user created the underlying setup.

**How to apply:** Before recommending another change, inspect and critically audit the existing implementation and earlier strategy. Clearly acknowledge uncertainty or flaws in prior advice, distinguish evidence from assumptions, and avoid placing responsibility on the user for following instructions.

Do not declare bare-domain forwarding fixed based only on application redirect middleware or a simulated Host header. Verify public DNS and real HTTP/HTTPS requests to both domain variants.

**Why:** Earlier agent-directed redirect work did not establish lasting public routing; registrar parking can intercept requests before the app receives them.

**How to apply:** For domain fixes, verify the external destination and redirect chain after the registrar or publishing configuration changes. App code cannot redirect traffic that never reaches the app.