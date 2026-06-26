'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';

const FAQS = [
  {
    q: 'How does NeuralFlow handle schema changes in live pipelines?',
    a: 'NeuralFlow continuously monitors your data schema and uses ML-based drift detection to flag or auto-adapt to changes. Self-healing pipelines can reroute, transform, or quarantine data automatically without downtime.',
  },
  {
    q: 'Can I switch currencies and billing cycles at any time?',
    a: 'Yes. You can switch between INR, USD, and EUR and toggle between monthly and annual billing at any point. Annual billing locks in a 20% discount applied to your base tier rate across all regional tariffs.',
  },
  {
    q: 'What data connectors are supported out of the box?',
    a: 'NeuralFlow ships with 50+ connectors including PostgreSQL, MySQL, BigQuery, Snowflake, Kafka, Redis, S3, GCS, Salesforce, HubSpot, Stripe, and all major REST/GraphQL APIs. Custom connectors can be built using our SDK.',
  },
  {
    q: 'Is NeuralFlow compliant with GDPR and SOC 2?',
    a: 'Enterprise tier includes full SOC 2 Type II and GDPR compliance. Data residency controls, audit logs, role-based access, and encryption at rest/in-transit are standard on all plans.',
  },
  {
    q: 'What is the latency on real-time stream processing?',
    a: 'P99 end-to-end latency is under 5ms for standard stream processing jobs. Edge deployment nodes can bring this below 2ms for latency-sensitive workloads.',
  },
  {
    q: 'Do you support on-premise or hybrid deployments?',
    a: 'On-premise and hybrid deployments are available on the Enterprise plan. We provide a Kubernetes-native deployment package, Helm charts, and a dedicated solutions engineer for setup.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      style={{
        padding: '100px 24px',
        background: 'var(--color-bg-secondary)',
      }}
    >
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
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
            FAQ
          </span>
          <h2
            id="faq-heading"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              fontWeight: 700,
              color: 'var(--color-text-primary)',
              letterSpacing: '-0.03em',
            }}
          >
            Common <span className="text-gradient">Questions</span>
          </h2>
        </div>

        <dl style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            const contentEl = contentRefs.current[i];
            // Read scrollHeight only when opening — avoids layout thrash on closed items
            const contentHeight = isOpen && contentEl ? contentEl.scrollHeight : contentEl?.scrollHeight ?? 0;

            return (
              <div
                key={i}
                style={{
                  borderRadius: 12,
                  border: `1px solid ${isOpen ? 'rgba(255,200,1,0.35)' : 'var(--color-border-subtle)'}`,
                  background: isOpen
                    ? 'rgba(255,200,1,0.04)'
                    : 'var(--color-bg-card)',
                  overflow: 'hidden',
                  transition: `border-color 350ms ease-in-out, background 350ms ease-in-out`,
                }}
              >
                <dt>
                  <button
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${i}`}
                    id={`faq-question-${i}`}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    style={{
                      width: '100%',
                      padding: '20px 24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 16,
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <span style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.95rem',
                      fontWeight: 600,
                      color: 'var(--color-text-primary)',
                      lineHeight: 1.4,
                    }}>
                      {faq.q}
                    </span>
                    <Image
                      src="/svgs/chevron-down.svg"
                      alt=""
                      aria-hidden="true"
                      width={18}
                      height={18}
                      style={{
                        filter: 'invert(85%) sepia(10%) saturate(200%) hue-rotate(100deg)',
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 350ms ease-in-out',
                      }}
                    />
                  </button>
                </dt>
                <dd
                  id={`faq-answer-${i}`}
                  role="region"
                  aria-labelledby={`faq-question-${i}`}
                  style={{
                    maxHeight: isOpen ? `${contentHeight}px` : '0px',
                    overflow: 'hidden',
                    transition: 'max-height 350ms ease-in-out',
                    margin: 0,
                  }}
                >
                  <div
                    ref={(el) => { contentRefs.current[i] = el; }}
                    style={{ padding: '0 24px 20px' }}
                  >
                    <p style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.9rem',
                      color: 'var(--color-text-secondary)',
                      lineHeight: 1.7,
                    }}>
                      {faq.a}
                    </p>
                  </div>
                </dd>
              </div>
            );
          })}
        </dl>

        {/* Can't find your answer — scroll to CTA */}
        <div style={{
          textAlign: 'center',
          marginTop: 40,
          paddingTop: 32,
          borderTop: '1px solid var(--color-border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          flexWrap: 'wrap',
        }}>
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.9rem',
            color: 'var(--color-text-muted)',
          }}>
            Still have questions?
          </span>
          <a
            href="#contact"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.9rem',
              fontWeight: 600,
              color: '#FFC801',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              transition: `opacity ${175}ms ease-out`,
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = '0.75')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = '1')}
          >
            Get in touch ↓
          </a>
        </div>
      </div>
    </section>
  );
}
