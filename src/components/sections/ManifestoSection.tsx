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
        paddingBlock: 'clamp(4.5rem, 8vw, 7.5rem)',
      }}
    >
      <div className="container-arch">
        <div style={{ marginBottom: '1.5rem' }}>
          <EyebrowLabel dotColor="var(--color-accent)">Who We Are</EyebrowLabel>
        </div>

        <p
          style={{
            fontSize: 'var(--text-manifesto)',
            fontWeight: 300,
            lineHeight: 1.2,
            letterSpacing: '-0.03em',
            margin: 0,
            maxWidth: '1040px',
            color: 'var(--color-brand-navy)',
          }}
        >
          {BRAND.whoWeAre}
        </p>

        <div
          style={{
            marginTop: 'clamp(2.25rem, 4.5vw, 3.5rem)',
            paddingTop: 'clamp(1.5rem, 3vw, 2.25rem)',
            borderTop: '1px solid var(--color-border)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 'clamp(1.25rem, 2.5vw, 2.25rem)',
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.45rem', color: 'var(--color-slate-grey)', fontWeight: 500 }}>
              Approach · {BRAND.approach.title}
            </div>
            <p style={{ margin: 0, fontSize: '0.94rem', fontWeight: 400, lineHeight: 1.5, color: 'var(--color-secondary-text)' }}>
              {BRAND.approach.description}
            </p>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.45rem', color: 'var(--color-slate-grey)', fontWeight: 500 }}>
              Our Mission
            </div>
            <p style={{ margin: 0, fontSize: '0.94rem', fontWeight: 400, lineHeight: 1.5, color: 'var(--color-secondary-text)' }}>
              {BRAND.mission}
            </p>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.45rem', color: 'var(--color-slate-grey)', fontWeight: 500 }}>
              Our Vision
            </div>
            <p style={{ margin: 0, fontSize: '0.94rem', fontWeight: 400, lineHeight: 1.5, color: 'var(--color-secondary-text)' }}>
              {BRAND.vision}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
