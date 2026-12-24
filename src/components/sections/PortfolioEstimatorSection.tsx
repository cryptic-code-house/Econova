import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../../data/portfolio';
import { SolarEstimator } from '../ui/SolarEstimator';
import { EyebrowLabel } from '../ui/EyebrowLabel';
import type { AssessmentPrefill } from '../../state/sceneStore';
import type { CustomerSegment } from '../../utils/solarCalculations';

interface PortfolioEstimatorSectionProps {
  onLockSpecs: (prefill: AssessmentPrefill) => void;
  estimatorPreset?: { segment: CustomerSegment; version: number } | null;
  reducedMotion?: boolean;
}

export const PortfolioEstimatorSection: React.FC<PortfolioEstimatorSectionProps> = ({
  onLockSpecs,
  estimatorPreset,
}) => {
  const [expandedId, setExpandedId] = useState<string>(PORTFOLIO_PROJECTS[0].id);

  return (
    <section
      id="projects"
      data-nav-surface="light"
      style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: 'var(--color-light-background)',
        color: 'var(--color-brand-navy)',
        paddingBlock: 'clamp(4.5rem, 7.5vw, 7rem)',
        overflow: 'hidden',
      }}
    >
      <div className="container-arch" style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 'clamp(3.5rem, 6.5vw, 5.5rem)' }}>
        {/* Verified Featured Deployments */}
        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1.25rem', marginBottom: '2.5rem' }}>
            <div>
              <div style={{ marginBottom: '0.85rem' }}>
                <EyebrowLabel>Sample EPC Portfolio</EyebrowLabel>
              </div>
              <h2 className="scroll-unblur" style={{ fontSize: 'var(--text-h2)', fontWeight: 300, letterSpacing: '-0.04em', lineHeight: 1.167, margin: 0 }}>
                Representative Ahilyanagar deployments.
              </h2>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-label)', color: 'var(--color-ink-dark-muted)' }}>
              INDUSTRIAL · COMMERCIAL · RESIDENTIAL
            </div>
          </div>

          <div>
            {PORTFOLIO_PROJECTS.map((project) => {
              const isOpen = expandedId === project.id;
              return (
                <div
                  key={project.id}
                  className="eco-portfolio-row"
                  style={{
                    borderTop: '1px solid var(--color-border)',
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId(isOpen ? '' : project.id)}
                    className="eco-portfolio-trigger"
                    style={{
                      width: '100%',
                      paddingBlock: '1.35rem',
                      paddingInline: '0.5rem',
                      background: 'none',
                      border: 'none',
                      display: 'grid',
                      gridTemplateColumns: 'minmax(85px, 120px) 1fr auto',
                      alignItems: 'center',
                      gap: '1rem',
                      textAlign: 'left',
                      color: 'var(--color-charcoal)',
                    }}
                  >
                    <span
                      className="eco-row-shift"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '0.32rem 0.65rem',
                        borderRadius: '4px',
                        backgroundColor: isOpen ? 'var(--color-amber)' : 'rgba(245, 130, 32, 0.12)',
                        color: isOpen ? 'var(--color-on-amber-text)' : 'var(--color-amber-ink)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.88rem',
                        fontWeight: 500,
                        width: 'fit-content',
                      }}
                    >
                      {project.capacityKw} kW
                    </span>
                    <div className="eco-row-shift">
                      <div style={{ fontSize: 'var(--text-h3)', fontWeight: 300, letterSpacing: '-0.03em' }}>
                        {project.title}
                      </div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--color-ink-dark-muted)', marginTop: '0.2rem' }}>
                        {project.location} · {project.category} · {project.scope}
                      </div>
                    </div>
                    <span className="eco-row-icon" style={{ color: 'var(--color-ink-dark-muted)' }}>
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      className="eco-project-reveal"
                      style={{
                        paddingBottom: '1.5rem',
                        paddingRight: '0.75rem',
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        gap: '1.25rem',
                        alignItems: 'center',
                      }}
                    >
                      <p style={{ margin: 0, maxWidth: '54ch', fontSize: 'var(--text-body)', fontWeight: 300, color: 'var(--color-ink-dark-muted)', lineHeight: 1.48, letterSpacing: '-0.02em' }}>
                        {project.summary}
                      </p>

                      <div style={{ display: 'flex', gap: '1.75rem', flexWrap: 'wrap', fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
                        <div>
                          <div style={{ fontSize: '0.64rem', color: 'var(--color-ink-dark-muted)' }}>CAPACITY</div>
                          <strong>{project.capacityKw} kW</strong>
                        </div>
                        <div>
                          <div style={{ fontSize: '0.64rem', color: 'var(--color-ink-dark-muted)' }}>EST. YIELD</div>
                          <strong>{project.annualYieldMwh}</strong>
                        </div>
                        <div>
                          <div style={{ fontSize: '0.64rem', color: 'var(--color-ink-dark-muted)' }}>CO₂ OFFSET</div>
                          <strong>{project.co2OffsetTons}</strong>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            <div style={{ borderTop: '1px solid var(--color-border)' }} />
          </div>
        </div>

        <div id="estimator">
          <SolarEstimator
            key={estimatorPreset?.version ?? 0}
            initialSegment={estimatorPreset?.segment}
            onLockSpecs={onLockSpecs}
          />
        </div>
      </div>

      <style>{`
        .eco-portfolio-row {
          transition: background-color 0.25s ease;
        }
        .eco-row-shift,
        .eco-row-icon {
          transition: transform 0.35s var(--ease-expo-out);
        }
        .eco-portfolio-row:hover {
          background-color: var(--color-surface-subtle);
        }
        .eco-portfolio-row:hover .eco-row-shift {
          transform: translateX(8px);
        }
        .eco-portfolio-row:hover .eco-row-icon {
          transform: translateX(-6px);
        }
        @keyframes ecoFadeInRow {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .eco-project-reveal {
          animation: ecoFadeInRow 0.32s var(--ease-expo-out);
          padding-left: 0.5rem;
        }
        @media (min-width: 640px) {
          .eco-project-reveal {
            padding-left: min(136px, 12vw);
          }
        }
      `}</style>
    </section>
  );
};
