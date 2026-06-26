// Multi-dimensional pricing configuration matrix
// No hardcoded UI values — all prices computed from this config

export type Currency = 'INR' | 'USD' | 'EUR';
export type BillingCycle = 'monthly' | 'annual';
export type TierKey = 'starter' | 'pro' | 'enterprise';

export interface PricingTier {
  key: TierKey;
  name: string;
  description: string;
  features: string[];
  highlighted: boolean;
  badge?: string;
  ctaLabel: string;   // distinct CTA per tier
  ctaHref: string;    // anchor per tier
}

// Base monthly rates in USD
const BASE_RATES_USD: Record<TierKey, number> = {
  starter: 29,
  pro: 79,
  enterprise: 199,
};

// Regional tariff multipliers (accounts for purchasing power parity + regional pricing)
const REGIONAL_TARIFFS: Record<Currency, number> = {
  USD: 1.0,
  INR: 83.5,   // 1 USD = 83.5 INR (with regional tariff adjustment)
  EUR: 0.92,   // 1 USD = 0.92 EUR (with regional tariff adjustment)
};

// Annual discount multiplier
const ANNUAL_DISCOUNT = 0.80; // 20% off

// Currency formatting config
export const CURRENCY_CONFIG: Record<Currency, { symbol: string; locale: string; code: string }> = {
  USD: { symbol: '$', locale: 'en-US', code: 'USD' },
  INR: { symbol: '₹', locale: 'en-IN', code: 'INR' },
  EUR: { symbol: '€', locale: 'de-DE', code: 'EUR' },
};

// The pricing matrix computation function
export function computePrice(
  tier: TierKey,
  currency: Currency,
  cycle: BillingCycle
): number {
  const baseUSD = BASE_RATES_USD[tier];
  const tariff = REGIONAL_TARIFFS[currency];
  const cycleMultiplier = cycle === 'annual' ? ANNUAL_DISCOUNT : 1.0;
  return Math.round(baseUSD * tariff * cycleMultiplier);
}

export function formatPrice(amount: number, currency: Currency): string {
  const { symbol } = CURRENCY_CONFIG[currency];
  if (currency === 'INR') {
    return `${symbol}${amount.toLocaleString('en-IN')}`;
  }
  return `${symbol}${amount.toLocaleString('en-US')}`;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    key: 'starter',
    name: 'Starter',
    description: 'Perfect for solo builders and small teams getting started with AI automation.',
    highlighted: false,
    ctaLabel: 'Start for free',
    ctaHref: '#contact',
    features: [
      'Up to 10,000 API calls/mo',
      '3 automated pipelines',
      'Basic analytics dashboard',
      'CSV & JSON data connectors',
      'Community support',
      '99.5% uptime SLA',
    ],
  },
  {
    key: 'pro',
    name: 'Pro',
    description: 'For growing teams that need advanced automation and real-time intelligence.',
    highlighted: true,
    badge: 'Most Popular',
    ctaLabel: 'Start Pro',
    ctaHref: '#pricing',
    features: [
      'Up to 500,000 API calls/mo',
      'Unlimited pipelines',
      'Advanced AI analytics',
      '50+ data connectors',
      'Priority support 24/7',
      '99.9% uptime SLA',
      'Custom model fine-tuning',
      'Team collaboration tools',
    ],
  },
  {
    key: 'enterprise',
    name: 'Enterprise',
    description: 'Mission-critical deployments with dedicated infrastructure and compliance.',
    highlighted: false,
    ctaLabel: 'Contact Sales',
    ctaHref: '#contact',
    features: [
      'Unlimited API calls',
      'Dedicated compute cluster',
      'Real-time stream processing',
      'SOC2 & GDPR compliance',
      'Dedicated success manager',
      '99.99% uptime SLA',
      'On-premise deployment',
      'Custom SLA & contracts',
    ],
  },
];
