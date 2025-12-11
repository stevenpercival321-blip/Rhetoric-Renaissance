import { getUncachableStripeClient } from '../server/stripeClient';

async function createProducts() {
  const stripe = await getUncachableStripeClient();

  // Check if product already exists
  const existingProducts = await stripe.products.search({ query: "name:'Scholar\\'s License'" });
  if (existingProducts.data.length > 0) {
    console.log('Scholar\'s License product already exists:', existingProducts.data[0].id);
    return;
  }

  // Create the Scholar's License product
  const product = await stripe.products.create({
    name: "Scholar's License",
    description: "Unlock the full Garden of Eloquence: 200+ rhetorical figures, unlimited quiz questions, battle mode against friends, and exclusive Shakespearean examples.",
    metadata: {
      tier: 'premium',
      app: 'garden-of-eloquence'
    }
  });

  console.log('Created product:', product.id);

  // Create one-time payment price ($6.99)
  const oneTimePrice = await stripe.prices.create({
    product: product.id,
    unit_amount: 699,
    currency: 'usd',
    metadata: {
      type: 'one_time',
      display: 'Lifetime Access'
    }
  });

  console.log('Created one-time price:', oneTimePrice.id, '- $6.99');

  // Create monthly subscription price ($2.99/month)
  const monthlyPrice = await stripe.prices.create({
    product: product.id,
    unit_amount: 299,
    currency: 'usd',
    recurring: { interval: 'month' },
    metadata: {
      type: 'subscription',
      display: 'Monthly'
    }
  });

  console.log('Created monthly price:', monthlyPrice.id, '- $2.99/month');

  console.log('\n✅ Products created successfully!');
  console.log('Product ID:', product.id);
  console.log('One-time Price ID:', oneTimePrice.id);
  console.log('Monthly Price ID:', monthlyPrice.id);
}

createProducts()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('Error creating products:', error);
    process.exit(1);
  });
