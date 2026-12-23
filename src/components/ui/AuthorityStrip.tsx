import React from 'react';
import { EyebrowLabel } from './EyebrowLabel';
import { BRAND } from '../../data/brand';

export const AuthorityStrip: React.FC = () => {
  return (
    <section
      aria-label="Why Choose Econova"
      data-nav-surface="light"
      style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: 'var(--color-light-background)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
        paddingBlock: 'clamp(3rem, 5vw, 4.5rem)',
      }}
    >
      <div className="container-arch">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            gap: '0.75rem',
            marginBottom: '1.5rem',
          }}
        >
          <EyebrowLabel>Why Choose Econova</EyebrowLabel>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              color: 'var(--color-muted-text)',
            }}
          >
            SITE-BASED ENGINEERING · DOCUMENTED QA · DAILY SITE SAFETY
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1rem',
          }}
        >
          {BRAND.whyChoose.map((item) => (
            <div
              key={item.title}
              style={{
                padding: '1.2rem 1.25rem',
                borderRadius: '10px',
                backgroundColor: 'var(--color-surface-subtle)',
                border: '1px solid var(--color-border)',
                borderLeft: '3px solid var(--color-amber)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.66rem',
                  fontWeight: 500,
                  color: 'var(--color-amber-ink)',
                  letterSpacing: '0.06em',
                  marginBottom: '0.35rem',
                }}
              >
                {item.code}
              </div>
              <div
                style={{
                  fontSize: '0.98rem',
                  fontWeight: 500,
                  letterSpacing: '-0.02em',
                  color: 'var(--color-brand-navy)',
                  marginBottom: '0.3rem',
                }}
              >
                {item.title}
              </div>
              <div
                style={{
                  fontSize: '0.84rem',
                  fontWeight: 400,
                  color: 'var(--color-secondary-text)',
                  lineHeight: 1.48,
                }}
              >
                {item.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
