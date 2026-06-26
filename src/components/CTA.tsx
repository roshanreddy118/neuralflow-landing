'use client';

import Image from 'next/image';

export default function CTA() {
  return (
    <section
      id="contact"
      aria-labelledby="cta-heading"
      style={{
        padding: '100px 24px',
        background: 'var(--color-bg-primary)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Glow orb */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 700,
        height: 400,
        borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(255,200,1,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Grid overlay */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(255,200,1,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,200,1,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
        pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: 720,
        margin: '0 auto',
        textAlign: 'center',
        position: 'relative',
        zIndex: 1,
      }}>

        {/* Badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '5px 14px',
          borderRadius: 100,
          border: '1px solid rgba(255,200,1,0.35)',
          background: 'rgba(255,200,1,0.07)',
          marginBottom: 28,
        }}>
          <Image src="/svgs/arrow-trending-up.svg" alt="" aria-hidden="true" width={12} height={12}
            style={{ filter: 'invert(80%) sepia(80%) saturate(500%) hue-rotate(5deg)' }} />
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.72rem',
            fontWeight: 600,
            color: '#FFC801',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}>
            Get started today — it's free
          </span>
        </div>

        {/* Heading */}
        <h2
          id="cta-heading"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2rem, 5vw, 3.25rem)',
            fontWeight: 800,
            color: 'var(--color-text-primary)',
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
            marginBottom: 20,
          }}
        >
          Your data pipelines,{' '}
          <span className="text-gradient">on autopilot.</span>
        </h2>

        {/* Subtext */}
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(1rem, 2vw, 1.15rem)',
          color: 'var(--color-text-secondary)',
          lineHeight: 1.7,
          marginBottom: 40,
          maxWidth: 520,
          margin: '0 auto 40px',
        }}>
          Join thousands of engineering teams shipping faster with NeuralFlow.
          No credit card required. Deploy in under 5 minutes.
        </p>

        {/* CTA Buttons */}
        <div style={{
          display: 'flex',
          gap: 16,
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginBottom: 48,
        }}>
          <a
            href="#contact"
            aria-label="Start building free"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              fontWeight: 700,
              padding: '15px 36px',
              borderRadius: 10,
              background: 'linear-gradient(135deg, #FFC801, #FF9932)',
              color: '#172B36',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              transition: `transform ${175}ms ease-out, box-shadow ${175}ms ease-out`,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 10px 32px rgba(255,200,1,0.35)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none';
            }}
          >
            Start building free
            <Image src="/svgs/chevron-right.svg" alt="" aria-hidden="true" width={16} height={16}
              style={{ filter: 'brightness(0)' }} />
          </a>

          <a
            href="#features"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              fontWeight: 600,
              padding: '15px 36px',
              borderRadius: 10,
              background: 'transparent',
              color: 'var(--color-text-primary)',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              border: '1px solid rgba(255,200,1,0.25)',
              transition: `border-color ${175}ms ease-out, background ${175}ms ease-out`,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = '#FFC801';
              (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,200,1,0.06)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,200,1,0.25)';
              (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
            }}
          >
            Explore features
          </a>
        </div>

        {/* Bottom reassurance row */}
        <div style={{
          borderTop: '1px solid var(--color-border-subtle)',
          paddingTop: 28,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 32,
          flexWrap: 'wrap',
        }}>
          {[
            { icon: '/svgs/arrow-path.svg', text: 'No credit card required' },
            { icon: '/svgs/cog-8-tooth.svg', text: 'Deploy in under 5 minutes' },
            { icon: '/svgs/chart-pie.svg', text: 'Free tier always available' },
          ].map((item) => (
            <div key={item.text} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontFamily: 'var(--font-body)',
              fontSize: '0.825rem',
              color: 'var(--color-text-muted)',
            }}>
              <Image src={item.icon} alt="" aria-hidden="true" width={14} height={14}
                style={{ filter: 'invert(0.5)', flexShrink: 0 }} />
              {item.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
