import { storage } from './storage';
import { getUncachableStripeClient } from './stripeClient';
import { db } from './db';
import { sql } from 'drizzle-orm';

export class StripeService {
  async createCustomer(email: string, userId: string) {
    const stripe = await getUncachableStripeClient();
    return await stripe.customers.create({
      email,
      metadata: { userId },
    });
  }

  async createCheckoutSession(customerId: string, priceId: string, successUrl: string, cancelUrl: string, isSubscription: boolean = false) {
    const stripe = await getUncachableStripeClient();
    
    // For one-time payments, we can include PayPal
    // For subscriptions, only card is supported with PayPal in some regions
    const paymentMethodTypes: ('card' | 'paypal' | 'link')[] = isSubscription 
      ? ['card', 'link']  // Link is Stripe's one-click checkout
      : ['card', 'paypal', 'link'];  // PayPal available for one-time payments
    
    return await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: paymentMethodTypes,
      line_items: [{ price: priceId, quantity: 1 }],
      mode: isSubscription ? 'subscription' : 'payment',
      success_url: successUrl,
      cancel_url: cancelUrl,
    });
  }

  async verifyCheckoutSession(sessionId: string, expectedCustomerId: string) {
    const stripe = await getUncachableStripeClient();
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    
    // Verify the session belongs to the requesting user
    if (session.customer !== expectedCustomerId) {
      return { valid: false, reason: 'customer_mismatch' };
    }
    
    if (session.payment_status !== 'paid') {
      return { valid: false, reason: 'not_paid' };
    }
    
    return { valid: true, reason: null };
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
}

export const stripeService = new StripeService();
