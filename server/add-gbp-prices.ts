import { getUncachableStripeClient } from './stripeClient';

async function addGbpPrices() {
  console.log('Adding GBP prices to Stripe...');
  const stripe = await getUncachableStripeClient();

  const existingProducts = await stripe.products.list({ limit: 100 });
  const scholarLicense = existingProducts.data.find(p => p.name === "Scholar's License");
  
  if (!scholarLicense) {
    console.error("Scholar's License product not found!");
    return;
  }

  console.log("Found Scholar's License:", scholarLicense.id);

  const existingPrices = await stripe.prices.list({ product: scholarLicense.id, limit: 100 });
  
  const hasGbpLifetime = existingPrices.data.some(p => p.unit_amount === 999 && p.currency === 'gbp' && !p.recurring && p.active);
  const hasGbpMonthly = existingPrices.data.some(p => p.unit_amount === 399 && p.currency === 'gbp' && p.recurring?.interval === 'month' && p.active);

  if (!hasGbpLifetime) {
    console.log('Creating £9.99 lifetime price...');
    const lifetimePrice = await stripe.prices.create({
      product: scholarLicense.id,
      unit_amount: 999,
      currency: 'gbp',
    });
    console.log('Created GBP lifetime price:', lifetimePrice.id);
  } else {
    console.log('GBP lifetime price already exists');
  }

  if (!hasGbpMonthly) {
    console.log('Creating £3.99/month price...');
    const monthlyPrice = await stripe.prices.create({
      product: scholarLicense.id,
      unit_amount: 399,
      currency: 'gbp',
      recurring: { interval: 'month' },
    });
    console.log('Created GBP monthly price:', monthlyPrice.id);
  } else {
    console.log('GBP monthly price already exists');
  }

  console.log('\nDone! GBP prices added. Restart the app to sync.');
}

addGbpPrices().catch(console.error);
