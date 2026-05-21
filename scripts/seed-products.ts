import { getUncachableStripeClient } from './stripeClient';

async function seedProducts() {
  console.log('Creating products in Stripe...');
  const stripe = await getUncachableStripeClient();

  // Check if product already exists
  const existingProducts = await stripe.products.list({ limit: 100 });
  const scholarLicense = existingProducts.data.find(p => p.name === "Scholar's License");
  
  if (scholarLicense) {
    console.log("Scholar's License already exists:", scholarLicense.id);
    
    // Check existing prices
    const existingPrices = await stripe.prices.list({ product: scholarLicense.id, limit: 100 });
    console.log('Existing prices:');
    existingPrices.data.forEach(p => {
      const recurring = p.recurring ? `/${p.recurring.interval}` : ' (one-time)';
      console.log(`  - ${p.id}: $${(p.unit_amount || 0) / 100}${recurring} (active: ${p.active})`);
    });
    
    // Check if we need to create missing prices
    const hasLifetime = existingPrices.data.some(p => p.unit_amount === 1299 && !p.recurring && p.active);
    const hasMonthly = existingPrices.data.some(p => p.unit_amount === 499 && p.recurring?.interval === 'month' && p.active);
    
    if (!hasLifetime) {
      console.log('Creating $12.99 lifetime price...');
      const lifetimePrice = await stripe.prices.create({
        product: scholarLicense.id,
        unit_amount: 1299,
        currency: 'usd',
      });
      console.log('Created lifetime price:', lifetimePrice.id);
    }
    
    if (!hasMonthly) {
      console.log('Creating $4.99/month price...');
      const monthlyPrice = await stripe.prices.create({
        product: scholarLicense.id,
        unit_amount: 499,
        currency: 'usd',
        recurring: { interval: 'month' },
      });
      console.log('Created monthly price:', monthlyPrice.id);
    }
    
    return;
  }

  // Create new product
  console.log("Creating Scholar's License product...");
  const product = await stripe.products.create({
    name: "Scholar's License",
    description: "Unlock the full Garden of Eloquence: 200+ rhetorical figures, unlimited quiz questions, battle mode against friends, and exclusive Shakespearean examples.",
    metadata: {
      app: 'garden-of-eloquence',
      tier: 'premium',
    },
  });
  console.log('Created product:', product.id);

  // Create lifetime price ($12.99 one-time)
  console.log('Creating $12.99 lifetime price...');
  const lifetimePrice = await stripe.prices.create({
    product: product.id,
    unit_amount: 1299,
    currency: 'usd',
  });
  console.log('Created lifetime price:', lifetimePrice.id);

  // Create monthly price ($4.99/month)
  console.log('Creating $4.99/month price...');
  const monthlyPrice = await stripe.prices.create({
    product: product.id,
    unit_amount: 499,
    currency: 'usd',
    recurring: { interval: 'month' },
  });
  console.log('Created monthly price:', monthlyPrice.id);

  console.log('\nDone! Products created in Stripe. They will sync automatically.');
  console.log('Restart the app to sync the new prices.');
}

seedProducts().catch(console.error);
