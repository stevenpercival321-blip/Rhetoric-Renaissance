---
name: SEO rendering constraint
description: Constraint for redesigning server-rendered SEO output without degrading the public interface.
---

Any replacement for crawler-specific SEO output must preserve the existing interactive React experience while giving browsers and search crawlers equivalent meaningful initial content.

**Why:** Serving the existing static SEO templates to every visitor produced correct indexable documents but replaced the designed application with plain, non-interactive pages. That regression was rejected rather than shipped.

**How to apply:** Use proper SSR, pre-rendering with hydration, or another architecture that keeps route-specific titles, canonicals and substantive HTML consistent without bypassing the React application for ordinary visitors.