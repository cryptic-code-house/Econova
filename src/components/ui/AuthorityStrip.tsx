import React from 'react';
import { EyebrowLabel } from './EyebrowLabel';
import { BRAND } from '../../data/brand';

export const AuthorityStrip: React.FC = () => {
  return (
    <section
      aria-label="Why Choose Econova"
      data-nav-surface="dark"
      style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: '#121214',
        borderTop: '1px solid var(--color-border-dark)',
        borderBottom: '1px solid var(--color-border-dark)',
        paddingBlock: 'clamp(2.5rem, 4.5vw, 3.75rem)',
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
                padding: '1.1rem 1.2rem',
                borderRadius: '10px',
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(238, 238, 238, 0.1)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.64rem',
                  color: 'var(--color-accent-bright)',
                  letterSpacing: '0.06em',
                  marginBottom: '0.35rem',
                }}
              >
                {item.code}
              </div>
              <div
                style={{
                  fontSize: '0.95rem',
                  fontWeight: 400,
                  letterSpacing: '-0.02em',
                  color: 'var(--color-primary-text)',
                  marginBottom: '0.25rem',
                }}
              >
                {item.title}
              </div>
              <div
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 300,
                  color: 'var(--color-muted-text)',
                  lineHeight: 1.45,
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
