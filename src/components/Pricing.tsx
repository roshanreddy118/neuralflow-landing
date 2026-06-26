'use client';

/**
 * Feature 1: Matrix-Driven Pricing & Performance-Isolated Currency Switcher
 *
 * Rules followed:
 * - Multi-dimensional config matrix (no hardcoded UI values)
 * - Currency/billing toggle updates ONLY the targeted price text nodes
 * - Zero global re-renders — using useRef + direct DOM mutation for price text
 * - State isolation verified: parent component does NOT re-render on toggle
 */

import { useRef, useCallback, useEffect } from 'react';
import Image from 'next/image';
import {
  PRICING_TIERS,
  CURRENCY_CONFIG,
  computePrice,
  type Currency,
  type BillingCycle,
  type TierKey,
} from '@/data/pricing';

// ─── Isolated Price Updater ──────────────────────────────────────
// Uses direct DOM refs to update only the price text nodes.
// The parent Pricing component never re-renders when currency/cycle changes.

interface PriceRefs {
  currency: React.MutableRefObject<Currency>;
  cycle: React.MutableRefObject<BillingCycle>;
  priceNodes: React.MutableRefObject<Record<TierKey, HTMLSpanElement | null>>;
  cycleLabelNodes: React.MutableRefObject<Record<TierKey, HTMLSpanElement | null>>;
  annualSavingsNodes: React.MutableRefObject<Record<TierKey, HTMLSpanElement | null>>;
  currencyBtnRefs: React.MutableRefObject<Record<Currency, HTMLButtonElement | null>>;
  cycleBtnMonthlyRef: React.MutableRefObject<HTMLButtonElement | null>;
  cycleBtnAnnualRef: React.MutableRefObject<HTMLButtonElement | null>;
}

function updatePriceDOM(refs: PriceRefs) {
  const { currency, cycle, priceNodes, cycleLabelNodes, annualSavingsNodes } = refs;
  const cur = currency.current;
  const cyc = cycle.current;
  const { symbol } = CURRENCY_CONFIG[cur];

  PRICING_TIERS.forEach(({ key }) => {
    const priceEl = priceNodes.current[key];
    const labelEl = cycleLabelNodes.current[key];
    const savingsEl = annualSavingsNodes.current[key];
    if (!priceEl) return;

    const amount = computePrice(key, cur, cyc);
    priceEl.textContent = `${symbol}${amount.toLocaleString(cur === 'INR' ? 'en-IN' : 'en-US')}`;

    if (labelEl) labelEl.textContent = cyc === 'annual' ? '/ mo, billed annually' : '/ month';

    if (savingsEl) {
      if (cyc === 'annual') {
        const monthlyAmount = computePrice(key, cur, 'monthly');
        const annualAmount = computePrice(key, cur, 'annual');
        const saved = (monthlyAmount - annualAmount) * 12;
        savingsEl.textContent = `Save ${symbol}${saved.toLocaleString(cur === 'INR' ? 'en-IN' : 'en-US')}/yr`;
        savingsEl.style.opacity = '1';
      } else {
        savingsEl.style.opacity = '0';
      }
    }
  });

  // Update currency button active states — use official palette colors
  (Object.keys(refs.currencyBtnRefs.current) as Currency[]).forEach((c) => {
    const btn = refs.currencyBtnRefs.current[c];
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(c === cur));
    if (c === cur) {
      btn.style.background = 'linear-gradient(135deg, #FFC801, #FF9932)';
      btn.style.color = '#172B36';
      btn.style.borderColor = 'transparent';
    } else {
      btn.style.background = 'transparent';
      btn.style.color = 'var(--color-text-secondary)';
      btn.style.borderColor = 'rgba(255,200,1,0.25)';
    }
  });

  // Update cycle toggle — use official palette colors
  const monthlyBtn = refs.cycleBtnMonthlyRef.current;
  const annualBtn = refs.cycleBtnAnnualRef.current;
  if (monthlyBtn && annualBtn) {
    monthlyBtn.setAttribute('aria-pressed', String(cyc === 'monthly'));
    annualBtn.setAttribute('aria-pressed', String(cyc === 'annual'));
    if (cyc === 'monthly') {
      monthlyBtn.style.background = '#FFC801';
      monthlyBtn.style.color = '#172B36';
      annualBtn.style.background = 'transparent';
      annualBtn.style.color = 'var(--color-text-secondary)';
    } else {
      annualBtn.style.background = '#FFC801';
      annualBtn.style.color = '#172B36';
      monthlyBtn.style.background = 'transparent';
      monthlyBtn.style.color = 'var(--color-text-secondary)';
    }
  }
}

// ─── Main Pricing Component ──────────────────────────────────────
export default function Pricing() {
  // These refs hold current state WITHOUT causing re-renders
  const currencyRef = useRef<Currency>('USD');
  const cycleRef = useRef<BillingCycle>('monthly');
  const priceNodes = useRef<Record<TierKey, HTMLSpanElement | null>>({
    starter: null, pro: null, enterprise: null,
  });
  const cycleLabelNodes = useRef<Record<TierKey, HTMLSpanElement | null>>({
    starter: null, pro: null, enterprise: null,
  });
  const annualSavingsNodes = useRef<Record<TierKey, HTMLSpanElement | null>>({
    starter: null, pro: null, enterprise: null,
  });
  const currencyBtnRefs = useRef<Record<Currency, HTMLButtonElement | null>>({
    USD: null, INR: null, EUR: null,
  });
  const cycleBtnMonthlyRef = useRef<HTMLButtonElement | null>(null);
  const cycleBtnAnnualRef = useRef<HTMLButtonElement | null>(null);

  const refs: PriceRefs = {
    currency: currencyRef,
    cycle: cycleRef,
    priceNodes,
    cycleLabelNodes,
    annualSavingsNodes,
    currencyBtnRefs,
    cycleBtnMonthlyRef,
    cycleBtnAnnualRef,
  };

  // Initialize DOM on mount
  useEffect(() => { updatePriceDOM(refs); }, []);

  const handleCurrencyChange = useCallback((cur: Currency) => {
    currencyRef.current = cur;
    updatePriceDOM(refs);
  }, []);

  const handleCycleChange = useCallback((cyc: BillingCycle) => {
    cycleRef.current = cyc;
    updatePriceDOM(refs);
  }, []);

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      style={{
        padding: '100px 24px',
        background: 'var(--color-bg-secondary)',   /* Nocturnal Expedition #114C5A */
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* bg glow — Forsythia palette */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%,-50%)',
        width: 800,
        height: 400,
        background: 'radial-gradient(ellipse, rgba(255,200,1,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            fontWeight: 600,
            color: 'var(--color-accent-primary)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: 12,
          }}>Pricing</span>
          <h2
            id="pricing-heading"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
              fontWeight: 700,
              color: 'var(--color-text-primary)',
              letterSpacing: '-0.03em',
              marginBottom: 16,
            }}
          >
            Transparent Pricing.{' '}
            <span className="text-gradient">No Surprises.</span>
          </h2>
          <p style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--color-text-secondary)',
            fontSize: '1rem',
            maxWidth: 480,
            margin: '0 auto 36px',
            lineHeight: 1.7,
          }}>
            Scale from prototype to production without breaking the bank.
            Switch currencies and billing cycles — all computed in real time.
          </p>

          {/* Controls row */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            flexWrap: 'wrap',
          }}>
            {/* Billing cycle toggle */}
            <div
              role="group"
              aria-label="Billing cycle"
              style={{
                display: 'inline-flex',
                padding: 4,
                background: 'var(--color-bg-card)',
                borderRadius: 10,
                border: '1px solid var(--color-border-subtle)',
              }}
            >
              {(['monthly', 'annual'] as BillingCycle[]).map((cyc) => (
                <button
                  key={cyc}
                  ref={cyc === 'monthly' ? cycleBtnMonthlyRef : cycleBtnAnnualRef}
                  aria-pressed={cyc === 'monthly'}
                  onClick={() => handleCycleChange(cyc)}
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    padding: '7px 16px',
                    borderRadius: 7,
                    border: 'none',
                    cursor: 'pointer',
                    transition: `background ${175}ms ease-out, color ${175}ms ease-out`,
                    background: cyc === 'monthly' ? 'var(--color-accent-primary)' : 'transparent',
                    color: cyc === 'monthly' ? '#172B36' : 'var(--color-text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  {cyc === 'monthly' ? 'Monthly' : 'Annual'}
                  {cyc === 'annual' && (
                    <span style={{
                      fontSize: '0.65rem',
                      padding: '2px 6px',
                      borderRadius: 4,
                      background: 'rgba(255,153,50,0.25)',
                      color: '#FF9932',
                      fontWeight: 800,
                      border: '1px solid rgba(255,153,50,0.4)',
                    }}>
                      −20%
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Currency selector */}
            <div
              role="group"
              aria-label="Currency selector"
              style={{
                display: 'inline-flex',
                gap: 8,
              }}
            >
              {(Object.keys(CURRENCY_CONFIG) as Currency[]).map((cur) => (
                <button
                  key={cur}
                  ref={(el) => { currencyBtnRefs.current[cur] = el; }}
                  aria-pressed={cur === 'USD'}
                  onClick={() => handleCurrencyChange(cur)}
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    padding: '7px 14px',
                    borderRadius: 8,
                    border: `1px solid ${cur === 'USD' ? 'transparent' : 'var(--color-border)'}`,
                    cursor: 'pointer',
                    transition: `background ${175}ms ease-out, color ${175}ms ease-out, border-color ${175}ms ease-out`,
                    background: cur === 'USD'
                      ? 'linear-gradient(135deg, #FFC801, #FF9932)'
                      : 'transparent',
                    color: cur === 'USD' ? '#172B36' : 'var(--color-text-secondary)',
                  }}
                >
                  {CURRENCY_CONFIG[cur].symbol} {cur}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Pricing cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 20,
          alignItems: 'stretch',
        }}>
          {PRICING_TIERS.map((tier) => (
            <article
              key={tier.key}
              aria-label={`${tier.name} pricing plan`}
              style={{
                borderRadius: 16,
                padding: '32px 28px',
                border: tier.highlighted
                  ? '1px solid rgba(255,200,1,0.5)'
                  : '1px solid var(--color-border-subtle)',
                background: tier.highlighted
                  ? 'linear-gradient(160deg, rgba(255,200,1,0.08) 0%, var(--color-bg-card) 60%)'
                  : 'var(--color-bg-card)',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: tier.highlighted ? '0 0 40px rgba(255,200,1,0.12)' : 'none',
              }}
            >
              {/* Popular badge */}
              {tier.badge && (
                <div style={{
                  position: 'absolute',
                  top: -12,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  padding: '4px 16px',
                  borderRadius: 100,
                  background: 'linear-gradient(135deg, #FFC801, #FF9932)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  color: '#172B36',
                  whiteSpace: 'nowrap',
                  letterSpacing: '0.05em',
                }}>
                  {tier.badge}
                </div>
              )}

              {/* Tier name */}
              <div style={{ marginBottom: 16 }}>
                <h3 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: 'var(--color-text-secondary)',
                  marginBottom: 6,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}>
                  {tier.name}
                </h3>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  color: 'var(--color-text-muted)',
                  lineHeight: 1.5,
                }}>
                  {tier.description}
                </p>
              </div>

              {/* Price — direct DOM ref, no re-render on toggle */}
              <div style={{ marginBottom: 4 }}>
                <span
                  ref={(el) => { priceNodes.current[tier.key] = el; }}
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '2.5rem',
                    fontWeight: 800,
                    color: 'var(--color-text-primary)',
                    letterSpacing: '-0.04em',
                  }}
                >
                  ${computePrice(tier.key, 'USD', 'monthly').toLocaleString('en-US')}
                </span>
              </div>
              <div style={{ marginBottom: 4 }}>
                <span
                  ref={(el) => { cycleLabelNodes.current[tier.key] = el; }}
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.8rem',
                    color: 'var(--color-text-muted)',
                  }}
                >
                  / month
                </span>
              </div>
              <div style={{ marginBottom: 24, minHeight: 20 }}>
                <span
                  ref={(el) => { annualSavingsNodes.current[tier.key] = el; }}
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.75rem',
                    color: '#FF9932',
                    fontWeight: 600,
                    opacity: 0,
                    transition: `opacity ${175}ms ease-out`,
                  }}
                >
                  {/* filled by DOM updater */}
                </span>
              </div>

              {/* CTA — link-solid used as icon */}
              <a
                href={tier.ctaHref}
                aria-label={`${tier.ctaLabel} — ${tier.name} plan`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  textAlign: 'center',
                  padding: '12px',
                  borderRadius: 10,
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  marginBottom: 24,
                  transition: `transform ${175}ms ease-out, opacity ${175}ms ease-out`,
                  background: tier.highlighted
                    ? 'linear-gradient(135deg, #FFC801, #FF9932)'
                    : 'transparent',
                  color: tier.highlighted ? '#172B36' : 'var(--color-text-primary)',
                  border: tier.highlighted
                    ? 'none'
                    : '1px solid var(--color-border)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-1px)';
                  (e.currentTarget as HTMLAnchorElement).style.opacity = '0.9';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
                  (e.currentTarget as HTMLAnchorElement).style.opacity = '1';
                }}
              >
                {tier.ctaLabel}
                <Image
                  src="/svgs/link-solid.svg"
                  alt=""
                  aria-hidden="true"
                  width={13}
                  height={13}
                  style={{
                    filter: tier.highlighted
                      ? 'invert(0) brightness(0)'
                      : 'invert(0.7)',
                  }}
                />
              </a>

              {/* Feature list */}
              <ul
                role="list"
                aria-label={`${tier.name} plan features`}
                style={{
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  marginTop: 'auto',
                }}
              >
                {tier.features.map((feat) => (
                  <li
                    key={feat}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 10,
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.85rem',
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    <span aria-hidden="true" style={{
                      color: 'var(--color-accent-primary)',
                      fontSize: '1rem',
                      lineHeight: 1.4,
                      flexShrink: 0,
                    }}>✓</span>
                    {feat}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
