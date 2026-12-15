import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { SOLAR_SERVICES, type SolarService } from '../../data/services';
import { EyebrowLabel } from '../ui/EyebrowLabel';
import { CursorDotGrid } from '../ui/CursorDotGrid';
import type { CustomerSegment } from '../../utils/solarCalculations';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  onEstimateSegment: (segment: CustomerSegment) => void;
  reducedMotion: boolean;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onEstimateSegment,
  reducedMotion,
}) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 74%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="services"
      ref={sectionRef}
      data-nav-surface="dark"
      style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: 'var(--color-secondary-background)',
        color: 'var(--color-primary-text)',
        paddingBlock: 'clamp(5.5rem, 8.333vw, 9rem)',
        overflow: 'hidden',
      }}
    >
      <CursorDotGrid variant="dark" reducedMotion={reducedMotion} />
      <div className="container-arch" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1.5rem', marginBottom: 'clamp(2.5rem, 4.5vw, 4rem)' }}>
          <div>
            <div style={{ marginBottom: '0.9rem' }}>
              <EyebrowLabel>Our Expertise</EyebrowLabel>
            </div>
            <h2 style={{ fontSize: 'var(--text-h2-compact)', fontWeight: 300, lineHeight: 1.167, letterSpacing: '-0.04em', margin: 0, maxWidth: '640px' }}>
              Engineered solar architectures across every load profile.
            </h2>
          </div>
          <p style={{ margin: 0, maxWidth: '370px', color: 'var(--color-secondary-text)', fontSize: 'var(--text-body)', fontWeight: 300, lineHeight: 1.375, letterSpacing: '-0.02em' }}>
            From multi-hundred kW industrial sheds to subsidy-backed residential rooftops under PM Surya Ghar: Muft Bijli Yojana.
          </p>
        </div>

        <div className="eco-services-grid">
          {SOLAR_SERVICES.map((svc: SolarService) => (
            <article key={svc.id} className="service-card eco-service-card">
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.1rem' }}>
                  <span className="eco-svc-code" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem' }}>
                    {svc.code} · {svc.tagline}
                  </span>
                  {svc.badge && (
                    <span className="eco-svc-badge">
                      {svc.badge}
                    </span>
                  )}
                </div>

                <h3 style={{ fontSize: 'var(--text-h3)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.2, margin: '0 0 0.7rem' }}>
                  {svc.title}
                </h3>
                <p className="eco-svc-copy" style={{ margin: '0 0 1.1rem', fontSize: 'var(--text-body)', fontWeight: 300, lineHeight: 1.4, letterSpacing: '-0.02em' }}>
                  {svc.description}
                </p>

                <ul style={{ margin: 0, padding: '0 0 0 1rem', display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.84rem' }}>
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

      {/* 3x2 Responsive Grid + High-Contrast #0A0A0A Hover (Option A) */}
      <style>{`
        .eco-services-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(0.85rem, 1.5vw, 1.25rem);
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
          color: var(--color-primary-text);
          border-radius: var(--radius-card-sm);
          padding: clamp(1.5rem, 2.4vw, 2rem);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1.4rem;
          transition: background-color 0.28s var(--ease-expo-out), color 0.28s var(--ease-expo-out);
        }
        .eco-svc-code { color: var(--color-accent); transition: color 0.25s ease; }
        .eco-svc-copy { color: var(--color-secondary-text); transition: color 0.25s ease; }
        .eco-svc-list { color: var(--color-secondary-text); transition: color 0.25s ease; }
        .eco-svc-app { color: var(--color-muted-text); transition: color 0.25s ease; }
        .eco-svc-badge {
          padding: 0.22rem 0.6rem;
          border-radius: 4px;
          background-color: rgba(245, 130, 32, 0.16);
          color: var(--color-accent-bright);
          font-family: var(--font-mono);
          font-size: 0.64rem;
          transition: background-color 0.25s ease, color 0.25s ease;
        }
        .eco-svc-footer {
          padding-top: 1rem;
          border-top: 1px solid rgba(238, 238, 238, 0.12);
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: border-color 0.25s ease;
        }
        .eco-svc-arrow {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background: none;
          border: none;
          color: var(--color-accent);
          font-family: var(--font-mono);
          font-size: 0.72rem;
          padding: 0.5rem 0.75rem;
          min-height: 36px;
          border-radius: 4px;
          transition: background-color 0.25s ease, color 0.25s ease;
        }
        .eco-service-card:hover {
          background-color: var(--color-accent);
          color: #0A0A0A;
        }
        .eco-service-card:hover .eco-svc-code,
        .eco-service-card:hover .eco-svc-copy,
        .eco-service-card:hover .eco-svc-list,
        .eco-service-card:hover .eco-svc-app {
          color: #0A0A0A;
        }
        .eco-service-card:hover .eco-svc-copy {
          font-weight: 400;
        }
        .eco-service-card:hover .eco-svc-badge {
          background-color: #0A0A0A;
          color: var(--color-accent);
        }
        .eco-service-card:hover .eco-svc-footer {
          border-top-color: rgba(10, 10, 10, 0.24);
        }
        .eco-service-card:hover .eco-svc-arrow {
          background-color: #0A0A0A;
          color: var(--color-accent);
        }
      `}</style>
    </section>
  );
};
