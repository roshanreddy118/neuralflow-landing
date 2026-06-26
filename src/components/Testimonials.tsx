'use client';

import Image from 'next/image';
import { useState, useCallback } from 'react';

const TESTIMONIALS = [
  {
    name: 'Sarah Chen',
    role: 'Head of Data Engineering, Stripe',
    avatar: 'SC',
    quote:
      'NeuralFlow cut our pipeline deployment time from 3 weeks to 4 hours. The self-healing automation alone saved our team 40 hours a month.',
    metric: '10× faster deployment',
    accentColor: '#FFC801',
  },
  {
    name: 'Marcus Williams',
    role: 'CTO, FinEdge AI',
    avatar: 'MW',
    quote:
      'We process 2 billion events daily through NeuralFlow with sub-5ms latency. The predictive analytics engine caught an anomaly that saved us $2M in fraud.',
    metric: '2B events/day',
    accentColor: '#FF9932',
  },
  {
    name: 'Priya Nair',
    role: 'VP Engineering, Zomato',
    avatar: 'PN',
    quote:
      'The multi-region connector hub handles our entire data mesh. INR pricing with annual billing made it a no-brainer for our finance team.',
    metric: '99.99% uptime achieved',
    accentColor: '#D9E8E2',
  },
  {
    name: 'James Okafor',
    role: 'Staff Engineer, Plaid',
    avatar: 'JO',
    quote:
      'The WebAssembly-optimized stream processor runs at edge nodes with zero cold start. NeuralFlow is the only platform that didn\'t require us to rewrite our schemas.',
    metric: '<2ms edge latency',
    accentColor: '#FFC801',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const total = TESTIMONIALS.length;

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + total) % total);
  }, [total]);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % total);
  }, [total]);

  const t = TESTIMONIALS[current];

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      style={{
        padding: '100px 24px',
        background: 'var(--color-bg-primary)',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            fontWeight: 600,
            color: 'var(--color-accent-primary)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: 12,
          }}>
            Social Proof
          </span>
          <h2
            id="testimonials-heading"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
              fontWeight: 700,
              color: 'var(--color-text-primary)',
              letterSpacing: '-0.03em',
            }}
          >
            Trusted by{' '}
            <span className="text-gradient">Engineering Teams</span>
          </h2>
        </div>

        {/* Grid: 3 cards always visible + carousel on mobile */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 20,
            marginBottom: 40,
          }}
          className="testimonials-grid"
        >
          {TESTIMONIALS.map((item, i) => (
            <article
              key={item.name}
              aria-label={`Testimonial from ${item.name}`}
              style={{
                padding: '28px',
                borderRadius: 16,
                background: 'var(--color-bg-card)',
                border: `1px solid ${i === current ? item.accentColor + '50' : 'var(--color-border-subtle)'}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
                transition: `border-color ${175}ms ease-out, transform ${175}ms ease-out, box-shadow ${175}ms ease-out`,
                transform: i === current ? 'translateY(-4px)' : 'translateY(0)',
                boxShadow: i === current ? `0 12px 40px ${item.accentColor}18` : 'none',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = item.accentColor + '60';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
                (e.currentTarget as HTMLElement).style.boxShadow = `0 12px 40px ${item.accentColor}18`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = i === current ? item.accentColor + '50' : 'var(--color-border-subtle)';
                (e.currentTarget as HTMLElement).style.transform = i === current ? 'translateY(-4px)' : 'translateY(0)';
                (e.currentTarget as HTMLElement).style.boxShadow = i === current ? `0 12px 40px ${item.accentColor}18` : 'none';
              }}
            >
              {/* Metric badge */}
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '5px 12px',
                borderRadius: 8,
                background: `${item.accentColor}15`,
                border: `1px solid ${item.accentColor}30`,
                alignSelf: 'flex-start',
              }}>
                <Image src="/svgs/arrow-trending-up.svg" alt="" aria-hidden="true" width={12} height={12}
                  style={{ filter: 'invert(1)', opacity: 0.8 }} />
                <span style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  color: item.accentColor,
                  letterSpacing: '0.03em',
                }}>
                  {item.metric}
                </span>
              </div>

              {/* Quote */}
              <blockquote style={{ margin: 0, flex: 1 }}>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.925rem',
                  color: 'var(--color-text-secondary)',
                  lineHeight: 1.7,
                  fontStyle: 'italic',
                }}>
                  &ldquo;{item.quote}&rdquo;
                </p>
              </blockquote>

              {/* Author */}
              <footer style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div aria-hidden="true" style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: `linear-gradient(135deg, ${item.accentColor}40, ${item.accentColor}20)`,
                  border: `1px solid ${item.accentColor}50`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font-heading)', fontSize: '0.75rem', fontWeight: 700,
                  color: item.accentColor, flexShrink: 0,
                }}>
                  {item.avatar}
                </div>
                <div>
                  <cite style={{
                    fontFamily: 'var(--font-body)', fontStyle: 'normal',
                    fontSize: '0.875rem', fontWeight: 600,
                    color: 'var(--color-text-primary)', display: 'block',
                  }}>
                    {item.name}
                  </cite>
                  <span style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.75rem', color: 'var(--color-text-muted)',
                  }}>
                    {item.role}
                  </span>
                </div>
              </footer>
            </article>
          ))}
        </div>

        {/* Carousel nav — chevron-left & chevron-right used here */}
        <nav
          aria-label="Testimonial navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
          }}
        >
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            style={{
              width: 40, height: 40, borderRadius: '50%',
              background: 'var(--color-bg-card)',
              border: '1px solid var(--color-border)',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: `border-color ${175}ms ease-out, background ${175}ms ease-out`,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = '#FFC801';
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,200,1,0.1)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--color-border)';
              (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-bg-card)';
            }}
          >
            {/* chevron-left.svg */}
            <Image src="/svgs/chevron-left.svg" alt="" aria-hidden="true" width={16} height={16}
              style={{ filter: 'invert(0.7)' }} />
          </button>

          {/* Dot indicators */}
          <div role="tablist" aria-label="Testimonial slides" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === current}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setCurrent(i)}
                style={{
                  width: i === current ? 24 : 8,
                  height: 24,                    /* min touch target 24px */
                  minWidth: 24,                  /* ensure tappable area */
                  padding: 0,
                  borderRadius: 4,
                  border: 'none',
                  cursor: 'pointer',
                  background: i === current ? '#FFC801' : 'rgba(255,200,1,0.2)',
                  transition: `width ${350}ms ease-in-out, background ${175}ms ease-out`,
                  position: 'relative',
                }}
              >
                {/* Visual pill inside the touch target */}
                <span style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: i === current ? 24 : 8,
                  height: 8,
                  borderRadius: 4,
                  background: i === current ? '#FFC801' : 'rgba(255,200,1,0.4)',
                  transition: `width ${350}ms ease-in-out, background ${175}ms ease-out`,
                  display: 'block',
                }} />
              </button>
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next testimonial"
            style={{
              width: 40, height: 40, borderRadius: '50%',
              background: 'var(--color-bg-card)',
              border: '1px solid var(--color-border)',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: `border-color ${175}ms ease-out, background ${175}ms ease-out`,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = '#FFC801';
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,200,1,0.1)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--color-border)';
              (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-bg-card)';
            }}
          >
            {/* chevron-right.svg */}
            <Image src="/svgs/chevron-right.svg" alt="" aria-hidden="true" width={16} height={16}
              style={{ filter: 'invert(0.7)' }} />
          </button>
        </nav>
      </div>
    </section>
  );
}
