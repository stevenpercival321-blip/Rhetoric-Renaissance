---
name: Stripe entitlement ordering
description: Durable rules for payment activation, refund, cancellation, and historical-plan validation.
---

Stripe entitlement changes must use durable monotonic event ordering. A newer refund or cancellation must not be overwritten by a delayed checkout-completion event or browser success callback; same-time revocation must outrank activation.

**Why:** Stripe webhooks and browser redirects can arrive late or out of order. Rechecking Stripe before writing is still vulnerable to a check-then-write race.

**How to apply:** Route every Stripe-driven activation or revocation through the ordering guard. Validate new checkout against active approved plans, but validate historical purchases against the approved plan identity and terms without requiring the price or product to remain active.