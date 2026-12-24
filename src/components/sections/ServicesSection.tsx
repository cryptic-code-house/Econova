import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SOLAR_SERVICES, type SolarService } from '../../data/services';
import { EyebrowLabel } from '../ui/EyebrowLabel';
import type { CustomerSegment } from '../../utils/solarCalculations';

interface ServicesSectionProps {
  onEstimateSegment: (segment: CustomerSegment) => void;
  reducedMotion?: boolean;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onEstimateSegment,
}) => {
  return (
    <section
      id="services"
      data-nav-surface="light"
      style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: 'var(--color-secondary-background)',
        color: 'var(--color-primary-text)',
        borderTop: '1px solid var(--color-border)',
        paddingBlock: 'clamp(4.5rem, 7.5vw, 7rem)',
      }}
    >
      <div className="container-arch">
        <div style={{ marginBottom: 'clamp(2rem, 3.5vw, 3rem)' }}>
          <div style={{ marginBottom: '0.85rem' }}>
            <EyebrowLabel>Solutions</EyebrowLabel>
          </div>
          <h2 className="scroll-unblur" style={{ fontSize: 'var(--text-h2-compact)', fontWeight: 300, lineHeight: 1.167, letterSpacing: '-0.04em', margin: 0, maxWidth: '640px', color: 'var(--color-brand-navy)' }}>
            Solar systems for every load profile.
          </h2>
        </div>

        <div className="eco-services-grid">
          {SOLAR_SERVICES.map((svc: SolarService) => (
            <article key={svc.id} className="eco-service-card">
              <div>
                <h3 className="eco-svc-title scroll-unblur" style={{ fontSize: 'var(--text-h3)', fontWeight: 500, letterSpacing: '-0.025em', lineHeight: 1.22, margin: '0 0 0.65rem' }}>
                  {svc.title}
                </h3>
                <p className="eco-svc-copy scroll-unblur" style={{ margin: 0, fontSize: 'var(--text-body)', fontWeight: 400, lineHeight: 1.5 }}>
                  {svc.description}
                </p>
              </div>

              <div className="eco-svc-footer" style={{ justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => onEstimateSegment(svc.segment)}
                  className="eco-svc-arrow"
                  aria-label={`Estimate ${svc.title}`}
                >
                  Estimate <ArrowUpRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .eco-services-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(0.9rem, 1.5vw, 1.25rem);
        }
        @media (min-width: 640px) {
          .eco-services-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (min-width: 1024px) {
          .eco-services-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
        .eco-service-card {
          height: 100%;
          background-color: var(--color-surface-elevated);
          color: var(--color-white);
          border: 1px solid var(--color-border);
          border-top: 3px solid var(--color-navy);
          border-radius: var(--radius-card-sm);
          padding: clamp(1.45rem, 2.2vw, 1.9rem);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1.35rem;
          transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
        }
        .eco-svc-code { color: var(--color-slate-grey); transition: color 0.2s ease; }
        .eco-svc-title { color: var(--color-white); transition: color 0.2s ease; }
        .eco-svc-copy { color: var(--color-charcoal); transition: color 0.2s ease; }
        .eco-svc-list { color: var(--color-charcoal); transition: color 0.2s ease; }
        .eco-svc-app { color: var(--color-slate-grey); transition: color 0.2s ease; }
        .eco-svc-badge {
          padding: 0.22rem 0.6rem;
          border-radius: 4px;
          background-color: rgba(242, 140, 40, 0.12);
          color: var(--color-amber-ink);
          font-family: var(--font-mono);
          font-size: 0.64rem;
          font-weight: 500;
          transition: background-color 0.2s ease, color 0.2s ease;
        }
        .eco-svc-footer {
          padding-top: 1rem;
          border-top: 1px solid var(--color-border);
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: border-color 0.2s ease;
        }
        .eco-svc-arrow {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background: rgba(245, 130, 32, 0.12);
          border: 1px solid rgba(245, 130, 32, 0.42);
          color: var(--color-charcoal);
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 500;
          padding: 0.45rem 0.75rem;
          min-height: 36px;
          border-radius: 4px;
          transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }
        .eco-service-card:hover {
          background-color: var(--color-surface-elevated);
          border-color: var(--color-border-strong);
          border-top-color: var(--color-accent);
          box-shadow: 0 10px 28px rgba(15, 23, 32, 0.08);
          color: var(--color-white);
        }
        .eco-service-card:hover .eco-svc-title {
          color: var(--color-white);
        }
        .eco-service-card:hover .eco-svc-code {
          color: var(--color-amber-ink);
        }
        .eco-service-card:hover .eco-svc-copy,
        .eco-service-card:hover .eco-svc-list {
          color: var(--color-charcoal);
        }
        .eco-service-card:hover .eco-svc-app {
          color: var(--color-slate-grey);
        }
        .eco-service-card:hover .eco-svc-badge {
          background-color: var(--color-amber);
          color: var(--color-on-amber-text);
        }
        .eco-service-card:hover .eco-svc-footer {
          border-top-color: var(--color-border);
        }
        .eco-service-card:hover .eco-svc-arrow {
          background-color: var(--color-amber);
          border-color: var(--color-amber);
          color: var(--color-on-amber-text);
        }
      `}</style>
    </section>
  );
};
