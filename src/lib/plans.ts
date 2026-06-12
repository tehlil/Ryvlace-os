export const plans = [
  {
    name: 'Free',
    price: 0,
    priceId: '',
    features: ['Basic Engineering Health', '1 Project', '7-day History'],
  },
  {
    name: 'Pro',
    price: 49,
    priceId: 'price_pro_id', // This should be replaced with real Stripe Price ID
    features: ['Advanced AI Insights', 'Unlimited Projects', '30-day History', 'Custom Alerts'],
  },
  {
    name: 'Enterprise',
    price: 199,
    priceId: 'price_enterprise_id', // This should be replaced with real Stripe Price ID
    features: ['Predictive Risk Detection', 'Multi-team Support', 'Unlimited History', 'Dedicated Support', 'SSO'],
  },
];
