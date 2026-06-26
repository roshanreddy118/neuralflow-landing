'use client';

import Image from 'next/image';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      role="contentinfo"
      style={{
        background: 'var(--oceanic-noir, #172B36)',
        borderTop: '1px solid var(--color-border-subtle)',
        padding: '60px 24px 32px',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 40,
          marginBottom: 48,
        }}>
          {/* Brand */}
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.25rem',
              fontWeight: 700,
              color: 'var(--color-text-primary)',
              marginBottom: 12,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}>
              <span style={{ color: 'var(--color-accent-primary)' }}>⬡</span>
              NeuralFlow
            </div>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.85rem',
              color: 'var(--color-text-muted)',
              lineHeight: 1.65,
              maxWidth: 220,
            }}>
              AI-driven data automation platform. Build intelligent pipelines at any scale.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
              <a href="#" aria-label="NeuralFlow on GitHub"
                onClick={(e) => e.preventDefault()}
                style={{ color: 'var(--color-text-muted)', transition: `color 175ms ease-out`, cursor: 'default' }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-accent-primary)')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-muted)')}>
                <Image src="/svgs/link.svg" alt="" width={16} height={16} aria-hidden="true"
                  style={{ filter: 'invert(0.6)' }} />
              </a>
              <a href="#" aria-label="NeuralFlow docs"
                onClick={(e) => e.preventDefault()}
                style={{ color: 'var(--color-text-muted)', transition: `color 175ms ease-out`, cursor: 'default' }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-accent-primary)')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-muted)')}>
                <Image src="/svgs/search.svg" alt="" width={16} height={16} aria-hidden="true"
                  style={{ filter: 'invert(0.6)' }} />
              </a>
            </div>
          </div>

          {/* Links */}
          {[
            {
              heading: 'Product',
              links: [
                { label: 'Features',   href: '#features' },
                { label: 'Pricing',    href: '#pricing' },
                { label: 'Changelog',  href: null },
                { label: 'Roadmap',    href: null },
              ],
            },
            {
              heading: 'Developers',
              links: [
                { label: 'Documentation', href: null },
                { label: 'API Reference', href: null },
                { label: 'SDKs',          href: null },
                { label: 'Status',        href: null },
              ],
            },
            {
              heading: 'Company',
              links: [
                { label: 'About',    href: null },
                { label: 'Blog',     href: null },
                { label: 'Careers',  href: null },
                { label: 'Contact',  href: '#contact' },
              ],
            },
          ].map((col) => (
            <nav key={col.heading} aria-label={`${col.heading} links`}>
              <h3 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'var(--color-text-primary)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: 16,
              }}>
                {col.heading}
              </h3>
              <ul role="list" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.links.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href ?? undefined}
                      onClick={href ? undefined : (e) => e.preventDefault()}
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.875rem',
                        color: 'var(--color-text-muted)',
                        textDecoration: 'none',
                        transition: `color 175ms ease-out`,
                        cursor: href ? 'pointer' : 'default',
                      }}
                      onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-primary)')}
                      onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-muted)')}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid var(--color-border-subtle)',
          paddingTop: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.8rem',
            color: 'var(--color-text-muted)',
          }}>
            © 2026 NeuralFlow. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a
                key={item}
                href={undefined}
                onClick={(e) => e.preventDefault()}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8rem',
                  color: 'var(--color-text-muted)',
                  textDecoration: 'none',
                  transition: `color 175ms ease-out`,
                  cursor: 'default',
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-secondary)')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-muted)')}
              >
                {item}
              </a>
            ))}

            {/* Scroll-to-top button — uses chevron-up-solid (filled) as primary, chevron-up (outline) on hover */}
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                background: 'rgba(255,200,1,0.1)',
                border: '1px solid rgba(255,200,1,0.3)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: `background ${175}ms ease-out, border-color ${175}ms ease-out`,
                position: 'relative',
              }}
              onMouseEnter={(e) => {
                const btn = e.currentTarget as HTMLButtonElement;
                btn.style.background = 'rgba(255,200,1,0.2)';
                btn.style.borderColor = '#FFC801';
                const solid = btn.querySelector('.icon-solid') as HTMLElement;
                const outline = btn.querySelector('.icon-outline') as HTMLElement;
                if (solid) solid.style.opacity = '0';
                if (outline) outline.style.opacity = '1';
              }}
              onMouseLeave={(e) => {
                const btn = e.currentTarget as HTMLButtonElement;
                btn.style.background = 'rgba(255,200,1,0.1)';
                btn.style.borderColor = 'rgba(255,200,1,0.3)';
                const solid = btn.querySelector('.icon-solid') as HTMLElement;
                const outline = btn.querySelector('.icon-outline') as HTMLElement;
                if (solid) solid.style.opacity = '1';
                if (outline) outline.style.opacity = '0';
              }}
            >
              {/* chevron-up-solid — shown by default */}
              <span className="icon-solid" style={{
                position: 'absolute',
                transition: `opacity ${175}ms ease-out`,
                opacity: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Image src="/svgs/chevron-up-solid.svg" alt="" aria-hidden="true" width={16} height={16}
                  style={{ filter: 'invert(80%) sepia(50%) saturate(400%) hue-rotate(5deg)' }} />
              </span>
              {/* chevron-up (outline) — shown on hover */}
              <span className="icon-outline" style={{
                position: 'absolute',
                transition: `opacity ${175}ms ease-out`,
                opacity: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Image src="/svgs/chevron-up.svg" alt="" aria-hidden="true" width={16} height={16}
                  style={{ filter: 'invert(80%) sepia(50%) saturate(400%) hue-rotate(5deg)' }} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
