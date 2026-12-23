import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EyebrowLabel } from '../ui/EyebrowLabel';

interface FluxBannerSectionProps {
  onNavigateProjects: () => void;
}

export const FluxBannerSection: React.FC<FluxBannerSectionProps> = ({
  onNavigateProjects,
}) => {
  return (
    <section
      data-nav-surface="dark"
      style={{
        position: 'relative',
        zIndex: 10,
        minHeight: 'clamp(460px, 68vh, 640px)',
        backgroundColor: 'var(--color-navy-deep)',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        paddingBlock: 'clamp(4.5rem, 8vw, 7rem)',
      }}
    >
      {/* Static High-Resolution Solar Array Photography */}
      <img
        src="/video/reveal-poster.jpg"
        alt="Engineered solar photovoltaic array on structural steel mounting frame"
        loading="lazy"
        decoding="async"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'left center',
          pointerEvents: 'none',
        }}
      />

      {/* Brand Navy Scrim for Crisp Headline & CTA Legibility */}
      <div
        aria-hidden="true"
        className="eco-resilience-scrim"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
        }}
      />

      <div className="container-arch" style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'flex-end' }}>
        <div style={{ maxWidth: '520px' }}>
          <div style={{ marginBottom: '1rem', color: 'var(--color-on-dark-text)' }}>
            <EyebrowLabel dotColor="var(--color-on-dark-text)">Our Performance</EyebrowLabel>
          </div>
          <h2
            style={{
              fontSize: 'var(--text-h2-compact)',
              fontWeight: 400,
              lineHeight: 1.18,
              letterSpacing: '-0.03em',
              margin: '0 0 1.15rem',
              color: 'var(--color-on-dark-text)',
            }}
          >
            Built for 25-year thermal resilience and maximum kWh yield.
          </h2>
          <p
            style={{
              fontSize: 'var(--text-body)',
              fontWeight: 300,
              color: 'rgba(255, 255, 255, 0.88)',
              lineHeight: 1.5,
              letterSpacing: '-0.01em',
              margin: '0 0 1.75rem',
            }}
          >
            From industrial rooftops in Ahilyanagar to commercial and manufacturing belts in Pune, Nashik, and Chhatrapati Sambhajinagar, every system is engineered for real-world grid stability.
          </p>
          <button type="button" onClick={onNavigateProjects} className="arch-btn arch-btn-accent">
            See our projects
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>

      <style>{`
        .eco-resilience-scrim {
          background: linear-gradient(180deg, rgba(11, 31, 51, 0.56) 0%, rgba(11, 31, 51, 0.88) 58%, rgba(11, 31, 51, 0.95) 100%);
        }
        @media (min-width: 768px) {
          .eco-resilience-scrim {
            background: linear-gradient(90deg, rgba(11, 31, 51, 0.18) 0%, rgba(11, 31, 51, 0.78) 46%, rgba(11, 31, 51, 0.95) 100%);
          }
        }
      `}</style>
    </section>
  );
};
