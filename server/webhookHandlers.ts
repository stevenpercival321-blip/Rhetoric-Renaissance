import { getStripeSync } from './stripeClient';
import { stripeService } from './stripeService';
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
    const eventId: string = event.id;
    const eventCreated: number = event.created;
    const data = event.data?.object as any;

    if (!data) return;

    switch (type) {
      case 'checkout.session.completed':
      case 'checkout.session.async_payment_succeeded': {
        const customerId: string | undefined =
          typeof data.customer === 'string' ? data.customer : data.customer?.id;
        if (!customerId) break;

        const user = await storage.getUserByStripeCustomerId(customerId);
        if (!user) break;

        // Retrieve current Stripe state instead of trusting an older event payload.
        // This rejects unrelated plans, inactive subscriptions, and refunded payments.
        const result = await stripeService.verifyCheckoutSession(data.id, customerId);
        if (!result.valid) break;

        if (result.mode === 'subscription') {
          await storage.applyStripeEntitlementEvent(
            user.id,
            customerId,
            eventId,
            eventCreated,
            1,
            'subscription',
            result.subscriptionPeriodEnd ?? undefined,
            result.purchasedAt ?? new Date(),
          );
        } else if (result.mode === 'payment') {
          await storage.applyStripeEntitlementEvent(
            user.id,
            customerId,
            eventId,
            eventCreated,
            1,
            'lifetime',
            undefined,
            result.purchasedAt ?? new Date(),
          );
        }
        break;
      }

      case 'customer.subscription.deleted': {
        const customerId: string = data.customer;
        if (customerId) {
          const user = await storage.getUserByStripeCustomerId(customerId);
          if (user && user.premiumProductType !== 'lifetime') {
            const entitlement = await stripeService.getCustomerEntitlement(customerId);
            if (entitlement.type !== 'none') {
              await storage.applyStripeEntitlementEvent(
                user.id,
                customerId,
                eventId,
                eventCreated,
                2,
                entitlement.type,
                entitlement.subscriptionPeriodEnd ?? undefined,
              );
            } else {
              console.log(`[Webhook] Revoking premium for user ${user.id} — subscription deleted`);
              await storage.applyStripeEntitlementEvent(
                user.id, customerId, eventId, eventCreated, 2, null
              );
            }
          }
        }
        break;
      }

      case 'customer.subscription.updated': {
        const customerId: string = data.customer;
        const status: string = data.status;

        if (!customerId) break;
        const user = await storage.getUserByStripeCustomerId(customerId);
        if (!user) break;

        if (status === 'canceled' || status === 'unpaid') {
          if (user.premiumProductType !== 'lifetime') {
            const entitlement = await stripeService.getCustomerEntitlement(customerId);
            if (entitlement.type !== 'none') {
              await storage.applyStripeEntitlementEvent(
                user.id,
                customerId,
                eventId,
                eventCreated,
                2,
                entitlement.type,
                entitlement.subscriptionPeriodEnd ?? undefined,
              );
            } else {
              console.log(`[Webhook] Revoking premium for user ${user.id} — subscription status: ${status}`);
              await storage.applyStripeEntitlementEvent(
                user.id, customerId, eventId, eventCreated, 2, null
              );
            }
          }
        } else if (status === 'active' || status === 'trialing') {
          const subscription = await stripeService.getActiveSubscription(customerId);
          const currentPeriodEnd = stripeService.getSubscriptionPeriodEnd(subscription);
          if (subscription && currentPeriodEnd && user.premiumProductType !== 'lifetime') {
            await storage.applyStripeEntitlementEvent(
              user.id, customerId, eventId, eventCreated, 1, 'subscription', currentPeriodEnd
            );
          }
        }
        break;
      }

      case 'charge.refunded': {
        const customerId: string = data.customer;
        if (customerId) {
          const user = await storage.getUserByStripeCustomerId(customerId);
          if (user) {
            const entitlement = await stripeService.getCustomerEntitlement(customerId);
            if (entitlement.type === 'none') {
              console.log(`[Webhook] Revoking premium for user ${user.id} — charge refunded`);
              await storage.applyStripeEntitlementEvent(
                user.id, customerId, eventId, eventCreated, 2, null
              );
            } else {
              await storage.applyStripeEntitlementEvent(
                user.id,
                customerId,
                eventId,
                eventCreated,
                2,
                entitlement.type,
                entitlement.subscriptionPeriodEnd ?? undefined,
              );
            }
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
