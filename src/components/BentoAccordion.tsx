'use client';

/**
 * Feature 2: Bento-to-Accordion Wrapper with State Persistence
 *
 * Rules followed:
 * - Zero external UI/animation libraries
 * - Context lock: active bento hover index is transferred to accordion on resize
 * - All transitions via native CSS (var(--ease-layout) = 350ms ease-in-out)
 * - Built entirely from scratch
 */

import { useEffect, useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import { FEATURES } from '@/data/features';

const MOBILE_BREAKPOINT = 768;

export default function BentoAccordion() {
  const [isMobile, setIsMobile] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  // Ref to track the currently hovered bento index without triggering re-renders
  const hoveredBentoRef = useRef<number | null>(null);

  // Check viewport on mount and on resize
  useEffect(() => {
    const check = () => {
      const mobile = window.innerWidth <= MOBILE_BREAKPOINT;
      setIsMobile((prev) => {
        // Context lock: when transitioning from desktop → mobile,
        // transfer hovered bento index to accordion open state
        if (!prev && mobile && hoveredBentoRef.current !== null) {
          setActiveIndex(hoveredBentoRef.current);
        }
        return mobile;
      });
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handleBentoHover = useCallback((index: number | null) => {
    hoveredBentoRef.current = index;
    setActiveIndex(index);
  }, []);

  const toggleAccordion = useCallback((index: number) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  }, []);

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      style={{
        padding: '100px 24px',
        maxWidth: 1200,
        margin: '0 auto',
      }}
    >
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
          Platform Capabilities
        </span>
        <h2
          id="features-heading"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            letterSpacing: '-0.03em',
            marginBottom: 16,
          }}
        >
          Built for the Speed of{' '}
          <span className="text-gradient">Modern Data</span>
        </h2>
        <p style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--color-text-secondary)',
          fontSize: '1.05rem',
          maxWidth: 520,
          margin: '0 auto',
          lineHeight: 1.7,
        }}>
          Six core capabilities engineered to take your data infrastructure from
          reactive to autonomous.
        </p>
      </div>

      {/* Conditional layout: Bento (desktop) or Accordion (mobile) */}
      {isMobile ? (
        <AccordionList
          activeIndex={activeIndex}
          onToggle={toggleAccordion}
        />
      ) : (
        <BentoGrid
          activeIndex={activeIndex}
          onHover={handleBentoHover}
        />
      )}
    </section>
  );
}

/* ─── Bento Grid (Desktop) ──────────────────────────────────────── */
function BentoGrid({
  activeIndex,
  onHover,
}: {
  activeIndex: number | null;
  onHover: (i: number | null) => void;
}) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gridTemplateRows: 'auto auto',
        gap: 16,
      }}
    >
      {FEATURES.map((feature, i) => {
        const isActive = activeIndex === i;
        const isLarge = feature.size === 'large';
        return (
          <article
            key={feature.id}
            aria-label={feature.title}
            onMouseEnter={() => onHover(i)}
            onMouseLeave={() => onHover(null)}
            style={{
              gridColumn: isLarge ? 'span 2' : 'span 1',
              padding: '28px 28px 32px',
              borderRadius: 16,
              border: `1px solid ${isActive ? feature.accentColor + '50' : 'var(--color-border-subtle)'}`,
              background: isActive
                ? `linear-gradient(135deg, ${feature.accentColor}10 0%, var(--color-bg-card) 100%)`
                : 'var(--color-bg-card)',
              cursor: 'default',
              transition: `border-color ${175}ms ease-out, background ${175}ms ease-out, transform ${175}ms ease-out, box-shadow ${175}ms ease-out`,
              transform: isActive ? 'translateY(-3px)' : 'translateY(0)',
              boxShadow: isActive ? `0 12px 40px ${feature.accentColor}20` : 'none',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Glow corner accent */}
            <div aria-hidden="true" style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: 120,
              height: 120,
              borderRadius: '0 16px 0 120px',
              background: `radial-gradient(circle at top right, ${feature.accentColor}15, transparent)`,
              opacity: isActive ? 1 : 0,
              transition: `opacity ${175}ms ease-out`,
            }} />

            <div style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: `${feature.accentColor}20`,
              border: `1px solid ${feature.accentColor}40`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 18,
            }}>
              <Image
                src={feature.icon}
                alt=""
                aria-hidden="true"
                width={22}
                height={22}
                style={{
                  filter: 'invert(1)',
                  opacity: 0.9,
                }}
              />
            </div>

            <h3 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: isLarge ? '1.15rem' : '1rem',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              marginBottom: 10,
              letterSpacing: '-0.01em',
            }}>
              {feature.title}
            </h3>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.875rem',
              color: 'var(--color-text-secondary)',
              lineHeight: 1.65,
            }}>
              {feature.description}
            </p>
          </article>
        );
      })}
    </div>
  );
}

/* ─── Accordion List (Mobile) ───────────────────────────────────── */
function AccordionList({
  activeIndex,
  onToggle,
}: {
  activeIndex: number | null;
  onToggle: (i: number) => void;
}) {
  // Ref map to measure content heights for smooth transitions
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      {FEATURES.map((feature, i) => {
        const isOpen = activeIndex === i;
        const contentEl = contentRefs.current[i];
        // Read scrollHeight only when needed — avoids layout thrash
        const contentHeight = contentEl ? contentEl.scrollHeight : 0;

        return (
          <article
            key={feature.id}
            style={{
              borderRadius: 12,
              border: `1px solid ${isOpen ? feature.accentColor + '50' : 'var(--color-border-subtle)'}`,
              background: isOpen
                ? `linear-gradient(135deg, ${feature.accentColor}08 0%, var(--color-bg-card) 100%)`
                : 'var(--color-bg-card)',
              overflow: 'hidden',
              transition: `border-color ${350}ms ease-in-out, background ${350}ms ease-in-out`,
            }}
          >
            <button
              aria-expanded={isOpen}
              aria-controls={`accordion-panel-${i}`}
              id={`accordion-header-${i}`}
              onClick={() => onToggle(i)}
              style={{
                width: '100%',
                padding: '18px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <div style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: `${feature.accentColor}20`,
                border: `1px solid ${feature.accentColor}40`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Image
                  src={feature.icon}
                  alt=""
                  aria-hidden="true"
                  width={18}
                  height={18}
                  style={{ filter: 'invert(1)', opacity: 0.9 }}
                />
              </div>
              <span style={{
                flex: 1,
                fontFamily: 'var(--font-heading)',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: 'var(--color-text-primary)',
                letterSpacing: '-0.01em',
              }}>
                {feature.title}
              </span>
              <Image
                src="/svgs/chevron-down.svg"
                alt=""
                aria-hidden="true"
                width={18}
                height={18}
                style={{
                  filter: 'invert(1)',
                  opacity: 0.6,
                  flexShrink: 0,
                  transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: `transform ${350}ms ease-in-out`,
                }}
              />
            </button>

            {/* Animated panel */}
            <div
              id={`accordion-panel-${i}`}
              role="region"
              aria-labelledby={`accordion-header-${i}`}
              style={{
                maxHeight: isOpen ? `${contentHeight}px` : '0px',
                overflow: 'hidden',
                transition: `max-height ${350}ms ease-in-out`,
              }}
            >
              <div
                ref={(el) => { contentRefs.current[i] = el; }}
                style={{ padding: '0 20px 20px 72px' }}
              >
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  color: 'var(--color-text-secondary)',
                  lineHeight: 1.65,
                }}>
                  {feature.description}
                </p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
