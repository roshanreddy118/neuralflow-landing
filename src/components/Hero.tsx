'use client';

import Image from 'next/image';

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="Hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 24px 80px',
        overflow: 'hidden',
        background: 'var(--color-bg-primary)',
      }}
    >
      {/* Background glow orbs */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        top: '15%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 600,
        height: 600,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,200,1,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div aria-hidden="true" style={{
        position: 'absolute',
        bottom: '10%',
        left: '10%',
        width: 400,
        height: 400,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,153,50,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div aria-hidden="true" style={{
        position: 'absolute',
        top: '30%',
        right: '5%',
        width: 300,
        height: 300,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(217,232,226,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Grid noise overlay */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(255,200,1,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,200,1,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: 800, width: '100%' }}>
        {/* Badge */}
        <div
          className="animate-entry"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '6px 16px',
            borderRadius: 100,
            border: '1px solid rgba(255,200,1,0.4)',
            background: 'rgba(255,200,1,0.08)',
            marginBottom: 28,
          }}
        >
          <Image
            src="/svgs/arrow-trending-up.svg"
            alt=""
            width={14}
            height={14}
            aria-hidden="true"
            style={{ filter: 'invert(80%) sepia(80%) saturate(500%) hue-rotate(5deg)', opacity: 0.9 }}
          />
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            fontWeight: 600,
            color: 'var(--forsythia, #FFC801)',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
          }}>
            Next-Gen AI Data Automation
          </span>
        </div>

        {/* Headline */}
        <h1
          className="animate-entry animate-entry-delay-1"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.25rem, 6vw, 4rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            marginBottom: 24,
            color: 'var(--color-text-primary)',
          }}
        >
          Automate Your Data.{' '}
          <span className="text-gradient">Accelerate Your Intelligence.</span>
        </h1>

        {/* Subheading */}
        <p
          className="animate-entry animate-entry-delay-2"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
            fontWeight: 400,
            color: 'var(--color-text-secondary)',
            lineHeight: 1.7,
            marginBottom: 40,
            maxWidth: 600,
            margin: '0 auto 40px',
          }}
        >
          NeuralFlow transforms raw data streams into intelligent, self-healing pipelines.
          Deploy in minutes. Scale to billions of events. Zero glue code required.
        </p>

        {/* CTA Buttons */}
        <div
          className="animate-entry animate-entry-delay-3"
          style={{
            display: 'flex',
            gap: 16,
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginBottom: 60,
          }}
        >
          <a
            href="#pricing"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              fontWeight: 600,
              padding: '14px 32px',
              borderRadius: 10,
              background: 'linear-gradient(135deg, #FFC801, #FF9932)',
              color: '#172B36',
              textDecoration: 'none',
              transition: `transform ${175}ms ease-out, box-shadow ${175}ms ease-out`,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 8px 30px rgba(255,200,1,0.35)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none';
            }}
          >
            Start Free Trial
            <Image src="/svgs/chevron-right.svg" alt="" width={16} height={16} aria-hidden="true"
              style={{ filter: 'invert(1)' }} />
          </a>
          <a
            href="#features"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              fontWeight: 600,
              padding: '14px 32px',
              borderRadius: 10,
              background: 'transparent',
              color: 'var(--color-text-primary)',
              textDecoration: 'none',
              border: '1px solid var(--color-border)',
              transition: `border-color ${175}ms ease-out, background ${175}ms ease-out`,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--color-accent-primary)';
              (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,200,1,0.06)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--color-border)';
              (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
            }}
          >
            Explore Features
          </a>
        </div>

        {/* Stats bar */}
        <div
          className="animate-entry animate-entry-delay-4"
          style={{
            display: 'flex',
            gap: 40,
            justifyContent: 'center',
            flexWrap: 'wrap',
            borderTop: '1px solid var(--color-border-subtle)',
            paddingTop: 32,
          }}
        >
          {[
            { value: '10B+', label: 'Events/day processed' },
            { value: '99.99%', label: 'Uptime SLA' },
            { value: '50+', label: 'Data connectors' },
            { value: '<5ms', label: 'P99 latency' },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.5rem',
                fontWeight: 700,
                color: 'var(--color-text-primary)',
                letterSpacing: '-0.02em',
              }}>
                {stat.value}
              </div>
              <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.75rem',
                color: 'var(--color-text-muted)',
                marginTop: 4,
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
