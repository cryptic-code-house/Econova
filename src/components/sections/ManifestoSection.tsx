import React from 'react';
import { EyebrowLabel } from '../ui/EyebrowLabel';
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
        {/* Asymmetric Editorial Top Row */}
        <div className="eco-manifesto-top">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <EyebrowLabel dotColor="var(--color-accent)">Who We Are</EyebrowLabel>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.04em',
                color: 'var(--color-slate-grey)',
                lineHeight: 1.5,
                maxWidth: '28ch',
              }}
            >
              {BRAND.headquarters} · Commercial, Industrial & Residential Solar EPC
            </div>
          </div>

          <p
            style={{
              fontSize: 'var(--text-manifesto)',
              fontWeight: 300,
              lineHeight: 1.18,
              letterSpacing: '-0.03em',
              margin: 0,
              color: 'var(--color-brand-navy)',
            }}
          >
            {BRAND.whoWeAre}
          </p>
        </div>

        {/* Clean Unboxed 3-Column Editorial Pillars */}
        <div
          style={{
            marginTop: 'clamp(2rem, 3.5vw, 3rem)',
            paddingTop: 'clamp(1.5rem, 2.5vw, 2rem)',
            borderTop: '1px solid var(--color-border)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 'clamp(1.25rem, 2.5vw, 2.5rem)',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: '0.5rem',
                color: 'var(--color-amber-ink)',
                fontWeight: 500,
              }}
            >
              Approach · {BRAND.approach.title}
            </div>
            <p style={{ margin: 0, fontSize: '0.94rem', fontWeight: 400, lineHeight: 1.52, color: 'var(--color-secondary-text)' }}>
              {BRAND.approach.description}
            </p>
          </div>
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: '0.5rem',
                color: 'var(--color-amber-ink)',
                fontWeight: 500,
              }}
            >
              Our Mission
            </div>
            <p style={{ margin: 0, fontSize: '0.94rem', fontWeight: 400, lineHeight: 1.52, color: 'var(--color-secondary-text)' }}>
              {BRAND.mission}
            </p>
          </div>
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: '0.5rem',
                color: 'var(--color-amber-ink)',
                fontWeight: 500,
              }}
            >
              Our Vision
            </div>
            <p style={{ margin: 0, fontSize: '0.94rem', fontWeight: 400, lineHeight: 1.52, color: 'var(--color-secondary-text)' }}>
              {BRAND.vision}
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .eco-manifesto-top {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(1.5rem, 4vw, 3.5rem);
          align-items: start;
        }
        @media (min-width: 900px) {
          .eco-manifesto-top {
            grid-template-columns: 1fr 2.25fr;
          }
        }
      `}</style>
    </section>
  );
};
