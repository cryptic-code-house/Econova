import React, { useState } from 'react';
import { Camera, ChevronDown, ChevronUp } from 'lucide-react';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '../../data/portfolio';
import { SolarEstimator } from '../ui/SolarEstimator';
import { EyebrowLabel } from '../ui/EyebrowLabel';
import type { AssessmentPrefill } from '../../state/sceneStore';
import type { CustomerSegment } from '../../utils/solarCalculations';

const ProjectPhotoSlot: React.FC<{ project: PortfolioProject }> = ({ project }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.photoPath && !imgFailed) {
    return (
      <div
        style={{
          borderRadius: '10px',
          overflow: 'hidden',
          border: '1px solid var(--color-border-light)',
          aspectRatio: '16 / 10',
          backgroundColor: 'var(--color-surface-subtle)',
        }}
      >
        <img
          src={project.photoPath}
          alt={`${project.capacityKw} kW ${project.title} in ${project.location}`}
          onError={() => setImgFailed(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-label={`Installation photo placeholder for ${project.title}`}
      style={{
        borderRadius: '10px',
        border: '1px dashed var(--color-border-strong)',
        backgroundColor: 'var(--color-surface-elevated)',
        aspectRatio: '16 / 10',
        padding: '1rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.64rem', letterSpacing: '0.04em', color: 'var(--color-slate-grey)' }}>
        <span>INSTALLATION DOCUMENTATION</span>
        <Camera size={14} aria-hidden="true" />
      </div>
      <div>
        <div style={{ fontSize: '0.84rem', fontWeight: 500, color: 'var(--color-brand-navy)', marginBottom: '0.2rem' }}>
          {project.capacityKw} kW · {project.category} Installation
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--color-muted-text)', lineHeight: 1.4 }}>
          {project.location} — Verified site photography pending client upload
        </div>
      </div>
    </div>
  );
};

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
              <h2 style={{ fontSize: 'var(--text-h2)', fontWeight: 300, letterSpacing: '-0.04em', lineHeight: 1.167, margin: 0 }}>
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
                        backgroundColor: isOpen ? 'var(--color-amber)' : 'rgba(255, 115, 0, 0.12)',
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
                        paddingBottom: '1.75rem',
                        paddingRight: '0.75rem',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))',
                        gap: '1.35rem',
                        alignItems: 'start',
                      }}
                    >
                      <ProjectPhotoSlot project={project} />

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <p style={{ margin: 0, fontSize: 'var(--text-body)', fontWeight: 300, color: 'var(--color-ink-dark-muted)', lineHeight: 1.48, letterSpacing: '-0.02em' }}>
                          {project.summary}
                        </p>
                        <div style={{ fontSize: '0.86rem', fontWeight: 300 }}>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--color-ink-dark-muted)', marginBottom: '0.22rem' }}>
                            ENGINEERING ARCHITECTURE
                          </div>
                          <div>{project.architecture}</div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontFamily: 'var(--font-mono)', fontSize: '0.76rem' }}>
                          <div>
                            <div style={{ fontSize: '0.64rem', color: 'var(--color-ink-dark-muted)' }}>CAPACITY</div>
                            <strong>{project.capacityKw} kW</strong>
                          </div>
                          <div>
                            <div style={{ fontSize: '0.64rem', color: 'var(--color-ink-dark-muted)' }}>EST. YIELD</div>
                            <strong>{project.annualYieldMwh}</strong>
                          </div>
                          <div>
                            <div style={{ fontSize: '0.64rem', color: 'var(--color-ink-dark-muted)' }}>EST. CO₂ OFFSET</div>
                            <strong>{project.co2OffsetTons}</strong>
                          </div>
                        </div>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: 'var(--color-ink-dark-muted)', lineHeight: 1.4 }}>
                          {project.methodologyNote}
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
