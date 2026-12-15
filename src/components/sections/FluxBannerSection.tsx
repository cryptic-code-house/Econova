import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SolarFluxShader } from '../three/SolarFluxShader';
import { EyebrowLabel } from '../ui/EyebrowLabel';

interface FluxBannerSectionProps {
  onNavigateProjects: () => void;
  reducedMotion: boolean;
}

export const FluxBannerSection: React.FC<FluxBannerSectionProps> = ({
  onNavigateProjects,
  reducedMotion,
}) => {
  return (
    <section
      data-nav-surface="dark"
      style={{
        position: 'relative',
        zIndex: 10,
        minHeight: '85vh',
        backgroundColor: 'var(--color-primary-background)',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        paddingBlock: 'clamp(5rem, 10vw, 8.5rem)',
      }}
    >
      <SolarFluxShader reducedMotion={reducedMotion} />

      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: 'linear-gradient(180deg, transparent 70%, #000000 100%)',
        }}
      />

      <div className="container-arch" style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'flex-end' }}>
        <div style={{ maxWidth: '520px' }}>
          <div style={{ marginBottom: '1rem' }}>
            <EyebrowLabel>Our Performance</EyebrowLabel>
          </div>
          <h2
            style={{
              fontSize: 'var(--text-h2-compact)',
              fontWeight: 300,
              lineHeight: 1.167,
              letterSpacing: '-0.04em',
              margin: '0 0 1.25rem',
              color: 'var(--color-primary-text)',
            }}
          >
            Built for 25-year thermal resilience and maximum kWh yield.
          </h2>
          <p
            style={{
              fontSize: 'var(--text-body)',
              fontWeight: 300,
              color: 'rgba(238, 238, 238, 0.56)',
              lineHeight: 1.375,
              letterSpacing: '-0.02em',
              margin: '0 0 1.75rem',
            }}
          >
            From industrial rooftops in Ahilyanagar to commercial and manufacturing belts in Pune, Nashik, and Chhatrapati Sambhajinagar—every system is engineered for real-world grid stability.
          </p>
          <button type="button" onClick={onNavigateProjects} className="arch-btn arch-btn-glass">
            See our projects
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
};
