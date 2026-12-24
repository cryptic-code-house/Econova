import React from 'react';
import { BRAND } from '../../data/brand';

interface ManifestoSectionProps {
  reducedMotion?: boolean;
}

export const ManifestoSection: React.FC<ManifestoSectionProps> = () => {
  return (
    <section
      data-nav-surface="light"
      style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: 'var(--color-primary-background)',
        color: 'var(--color-primary-text)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
        paddingBlock: 'clamp(3rem, 5vw, 4.75rem)',
      }}
    >
      <div className="container-arch">
        <div className="eco-manifesto-top">
          <h2
            style={{
              fontSize: '0.95rem',
              fontWeight: 500,
              margin: 0,
              color: 'var(--color-secondary-text)',
            }}
          >
            Who We Are
          </h2>

          <p
            className="scroll-unblur"
            style={{
              fontSize: 'var(--text-manifesto)',
              fontWeight: 300,
              lineHeight: 1.2,
              letterSpacing: '-0.03em',
              margin: 0,
              color: 'var(--color-brand-navy)',
            }}
          >
            {BRAND.whoWeAre}
          </p>
        </div>
      </div>

      <style>{`
        .eco-manifesto-top {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(1rem, 3vw, 3rem);
          align-items: start;
        }
        @media (min-width: 900px) {
          .eco-manifesto-top {
            grid-template-columns: 1fr 2.5fr;
          }
        }
      `}</style>
    </section>
  );
};
