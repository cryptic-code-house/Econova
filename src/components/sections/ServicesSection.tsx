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
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1.5rem', marginBottom: 'clamp(2.25rem, 4vw, 3.5rem)' }}>
          <div>
            <div style={{ marginBottom: '0.85rem' }}>
              <EyebrowLabel>Our Expertise</EyebrowLabel>
            </div>
            <h2 style={{ fontSize: 'var(--text-h2-compact)', fontWeight: 300, lineHeight: 1.167, letterSpacing: '-0.04em', margin: 0, maxWidth: '640px', color: 'var(--color-brand-navy)' }}>
              Engineered solar architectures across every load profile.
            </h2>
          </div>
          <p style={{ margin: 0, maxWidth: '370px', color: 'var(--color-secondary-text)', fontSize: 'var(--text-body)', fontWeight: 400, lineHeight: 1.45 }}>
            From multi-hundred kW industrial sheds to subsidy-backed residential rooftops under PM Surya Ghar: Muft Bijli Yojana.
          </p>
        </div>

        <div className="eco-services-grid">
          {SOLAR_SERVICES.map((svc: SolarService) => (
            <article key={svc.id} className="eco-service-card">
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span className="eco-svc-code" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 500 }}>
                    {svc.code} · {svc.tagline}
                  </span>
                  {svc.badge && (
                    <span className="eco-svc-badge">
                      {svc.badge}
                    </span>
                  )}
                </div>

                <h3 className="eco-svc-title" style={{ fontSize: 'var(--text-h3)', fontWeight: 500, letterSpacing: '-0.025em', lineHeight: 1.22, margin: '0 0 0.65rem' }}>
                  {svc.title}
                </h3>
                <p className="eco-svc-copy" style={{ margin: '0 0 1.05rem', fontSize: 'var(--text-body)', fontWeight: 400, lineHeight: 1.45 }}>
                  {svc.description}
                </p>

                <ul style={{ margin: 0, padding: '0 0 0 1rem', display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.86rem' }}>
                  {svc.highlights.map((h) => (
                    <li key={h} className="eco-svc-list">
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="eco-svc-footer">
                <span className="eco-svc-app" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem' }}>
                  {svc.applications.split(',')[0]}
                </span>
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
          color: var(--color-navy);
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
        .eco-svc-title { color: var(--color-navy); transition: color 0.2s ease; }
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
          background: rgba(255, 115, 0, 0.12);
          border: 1px solid rgba(255, 115, 0, 0.42);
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
          box-shadow: 0 10px 28px rgba(16, 42, 67, 0.08);
          color: var(--color-navy);
        }
        .eco-service-card:hover .eco-svc-title {
          color: var(--color-navy);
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
