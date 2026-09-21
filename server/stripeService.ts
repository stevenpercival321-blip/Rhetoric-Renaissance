import { storage } from './storage';
import { getUncachableStripeClient } from './stripeClient';
import { db } from './db';
import { sql } from 'drizzle-orm';

const APPROVED_PREMIUM_PLANS = [
  { currency: 'gbp', unitAmount: 399, isSubscription: true },
  { currency: 'usd', unitAmount: 499, isSubscription: true },
  { currency: 'gbp', unitAmount: 999, isSubscription: false },
  { currency: 'usd', unitAmount: 1299, isSubscription: false },
] as const;

export class StripeService {
  private getApprovedPlan(price: any, requireActive: boolean) {
    const product = typeof price?.product === 'string' ? null : price?.product;
    if (!product || product.deleted) return null;
    if (requireActive && (!price?.active || !product.active)) return null;
    if (product.metadata?.app !== 'garden-of-eloquence' || product.metadata?.tier !== 'premium') return null;

    const isSubscription = price.type === 'recurring';
    const approved = APPROVED_PREMIUM_PLANS.some(plan =>
      plan.currency === price.currency &&
      plan.unitAmount === price.unit_amount &&
      plan.isSubscription === isSubscription
    );
    return approved ? { priceId: price.id, isSubscription } : null;
  }

  getSubscriptionPeriodEnd(subscription: any): Date | null {
    const periodEnds = (subscription?.items?.data ?? [])
      .map((item: any) => item.current_period_end)
      .filter((value: unknown): value is number => typeof value === 'number');
    if (periodEnds.length === 0) return null;
    return new Date(Math.max(...periodEnds) * 1000);
  }

  async createCustomer(email: string, userId: string) {
    const stripe = await getUncachableStripeClient();
    return await stripe.customers.create({
      email,
      metadata: { userId },
    });
  }

  async createCheckoutSession(customerId: string, userId: string, priceId: string, successUrl: string, cancelUrl: string, isSubscription: boolean = false) {
    const stripe = await getUncachableStripeClient();
    
    return await stripe.checkout.sessions.create({
      customer: customerId,
      client_reference_id: userId,
      metadata: { userId },
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      mode: isSubscription ? 'subscription' : 'payment',
      success_url: successUrl,
      cancel_url: cancelUrl,
    });
  }

  async verifyCheckoutSession(sessionId: string, expectedCustomerId: string) {
    const stripe = await getUncachableStripeClient();
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: [
        'line_items.data.price.product',
        'subscription',
        'payment_intent.latest_charge',
      ],
    });
    
    // Verify the session belongs to the requesting user
    if (session.customer !== expectedCustomerId) {
      return { valid: false, reason: 'customer_mismatch', mode: null, purchasedAt: null, subscriptionPeriodEnd: null };
    }
    
    if (session.payment_status !== 'paid' || session.status !== 'complete') {
      return { valid: false, reason: 'not_paid', mode: null, purchasedAt: null, subscriptionPeriodEnd: null };
    }

    const price = session.line_items?.data[0]?.price;
    const plan = this.getApprovedPlan(price, false);
    if (!plan || plan.isSubscription !== (session.mode === 'subscription')) {
      return { valid: false, reason: 'invalid_plan', mode: null, purchasedAt: null, subscriptionPeriodEnd: null };
    }

    let subscriptionPeriodEnd: Date | null = null;
    if (session.mode === 'subscription') {
      if (!session.subscription || typeof session.subscription !== 'object') {
        return { valid: false, reason: 'inactive_subscription', mode: null, purchasedAt: null, subscriptionPeriodEnd: null };
      }
      const subscription = session.subscription as any;
      if (subscription.status !== 'active' && subscription.status !== 'trialing') {
        return { valid: false, reason: 'inactive_subscription', mode: null, purchasedAt: null, subscriptionPeriodEnd: null };
      }
      subscriptionPeriodEnd = this.getSubscriptionPeriodEnd(subscription);
      if (!subscriptionPeriodEnd) {
        return { valid: false, reason: 'missing_subscription_period', mode: null, purchasedAt: null, subscriptionPeriodEnd: null };
      }
    } else {
      if (!session.payment_intent || typeof session.payment_intent !== 'object') {
        return { valid: false, reason: 'missing_payment', mode: null, purchasedAt: null, subscriptionPeriodEnd: null };
      }
      const paymentIntent = session.payment_intent as any;
      const charge = paymentIntent.latest_charge;
      if (paymentIntent.status !== 'succeeded' || !charge || typeof charge !== 'object' || charge.refunded) {
        return { valid: false, reason: 'refunded_or_incomplete', mode: null, purchasedAt: null, subscriptionPeriodEnd: null };
      }
    }
    
    return {
      valid: true,
      reason: null,
      mode: session.mode,
      purchasedAt: new Date(session.created * 1000),
      subscriptionPeriodEnd,
    };
  }

  async getCheckoutPlan(priceId: string) {
    const stripe = await getUncachableStripeClient();
    const price = await stripe.prices.retrieve(priceId, { expand: ['product'] });
    return this.getApprovedPlan(price, true);
  }

  async getHistoricalCheckoutPlan(priceId: string) {
    const stripe = await getUncachableStripeClient();
    const price = await stripe.prices.retrieve(priceId, { expand: ['product'] });
    return this.getApprovedPlan(price, false);
  }

  async getProduct(productId: string) {
    const result = await db.execute(
      sql`SELECT * FROM stripe.products WHERE id = ${productId}`
    );
    return result.rows[0] || null;
  }

  async listProducts(active = true) {
    const result = await db.execute(
      sql`SELECT * FROM stripe.products WHERE active = ${active}`
    );
    return result.rows;
  }

  async listProductsWithPrices(active = true) {
    const result = await db.execute(
      sql`
        SELECT 
          p.id as product_id,
          p.name as product_name,
          p.description as product_description,
          p.active as product_active,
          p.metadata as product_metadata,
          pr.id as price_id,
          pr.unit_amount,
          pr.currency,
          pr.active as price_active
        FROM stripe.products p
        LEFT JOIN stripe.prices pr ON pr.product = p.id AND pr.active = true
        WHERE p.active = ${active}
        ORDER BY p.id, pr.unit_amount
      `
    );
    return result.rows;
  }

  async getPrice(priceId: string) {
    const result = await db.execute(
      sql`SELECT * FROM stripe.prices WHERE id = ${priceId}`
    );
    return result.rows[0] || null;
  }

  async createPrice(productId: string, unitAmount: number, currency: string = 'usd', recurring?: { interval: 'month' | 'year' }) {
    const stripe = await getUncachableStripeClient();
    const priceData: any = {
      product: productId,
      unit_amount: unitAmount,
      currency,
    };
    if (recurring) {
      priceData.recurring = recurring;
    }
    return await stripe.prices.create(priceData);
  }

  async deactivatePrice(priceId: string) {
    const stripe = await getUncachableStripeClient();
    return await stripe.prices.update(priceId, { active: false });
  }

  async createBillingPortalSession(customerId: string, returnUrl: string) {
    const stripe = await getUncachableStripeClient();
    return await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: returnUrl,
    });
  }

  async getActiveSubscription(customerId: string) {
    const stripe = await getUncachableStripeClient();
    const subscriptions = await stripe.subscriptions.list({
      customer: customerId,
      status: 'all',
      limit: 10,
    });
    for (const subscription of subscriptions.data) {
      if (subscription.status !== 'active' && subscription.status !== 'trialing') continue;
      for (const item of subscription.items.data) {
        const plan = await this.getHistoricalCheckoutPlan(item.price.id);
        if (plan?.isSubscription) return subscription;
      }
    }
    return null;
  }

  async getCustomerEntitlement(customerId: string) {
    const stripe = await getUncachableStripeClient();
    const [activeSubscription, sessions] = await Promise.all([
      this.getActiveSubscription(customerId),
      stripe.checkout.sessions.list({ customer: customerId, limit: 100 }),
    ]);

    for (const session of sessions.data) {
      if (session.mode !== 'payment' || session.payment_status !== 'paid' || session.status !== 'complete') continue;
      const result = await this.verifyCheckoutSession(session.id, customerId);
      if (result.valid && result.mode === 'payment') {
        return { type: 'lifetime' as const, subscriptionPeriodEnd: null };
      }
    }

    if (activeSubscription) {
      const periodEnd = this.getSubscriptionPeriodEnd(activeSubscription);
      return {
        type: 'subscription' as const,
        subscriptionPeriodEnd: periodEnd,
      };
    }

    return { type: 'none' as const, subscriptionPeriodEnd: null };
  }
}

export const stripeService = new StripeService();
