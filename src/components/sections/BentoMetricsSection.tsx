import React, { useEffect, useRef, useState } from 'react';
import { BRAND } from '../../data/brand';
import { MaharashtraMap } from '../ui/MaharashtraMap';
import { EyebrowLabel } from '../ui/EyebrowLabel';

const completedTargets = new Set<string>();

interface AnimatedStatValueProps {
  statKey: string;
  target: number;
  suffix: string;
  durationMs: number;
  shouldStart: boolean;
  reducedMotion: boolean;
}

const AnimatedStatValue: React.FC<AnimatedStatValueProps> = ({
  statKey,
  target,
  suffix,
  durationMs,
  shouldStart,
  reducedMotion,
}) => {
  const [current, setCurrent] = useState<number>(() =>
    reducedMotion || completedTargets.has(statKey) ? target : 0
  );
  const animatingRef = useRef(false);

  useEffect(() => {
    if (reducedMotion || completedTargets.has(statKey)) {
      setCurrent(target);
      return;
    }
    if (!shouldStart || animatingRef.current) return;

    animatingRef.current = true;
    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 4);
      const nextVal = Math.round(eased * target);
      setCurrent((prev) => (prev === nextVal ? prev : nextVal));

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        completedTargets.add(statKey);
        animatingRef.current = false;
        setCurrent(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (!completedTargets.has(statKey) && animatingRef.current) {
        completedTargets.add(statKey);
        animatingRef.current = false;
        setCurrent(target);
      }
    };
  }, [shouldStart, statKey, target, durationMs, reducedMotion]);

  return (
    <span style={{ fontVariantNumeric: 'tabular-nums' }}>
      {current}
      {suffix}
    </span>
  );
};

interface BentoMetricsSectionProps {
  reducedMotion: boolean;
}

export const BentoMetricsSection: React.FC<BentoMetricsSectionProps> = ({ reducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [statsTriggered, setStatsTriggered] = useState<boolean>(
    () => reducedMotion || completedTargets.size === BRAND.stats.length
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion || statsTriggered) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsTriggered(true);
          io.disconnect();
        }
      },
      { threshold: 0.18 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reducedMotion, statsTriggered]);

  const topRowStats = BRAND.stats.slice(0, 2);
  const experienceStat = BRAND.stats[2];

  return (
    <section
      id="reach-metrics"
      ref={sectionRef}
      data-nav-surface="light"
      style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: 'var(--color-secondary-background)',
        color: 'var(--color-brand-navy)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
        paddingBlock: 'clamp(4rem, 6.5vw, 6rem)',
      }}
    >
      <div className="container-arch">
        <div style={{ marginBottom: 'clamp(2rem, 3.5vw, 3rem)' }}>
          <div style={{ marginBottom: '0.85rem' }}>
            <EyebrowLabel>Track Record &amp; Regional Footprint</EyebrowLabel>
          </div>
          <h2 style={{ fontSize: 'var(--text-h2-compact)', fontWeight: 300, letterSpacing: '-0.04em', lineHeight: 1.167, margin: 0, color: 'var(--color-brand-navy)' }}>
            Solar EPC Expertise Across Maharashtra.
          </h2>
        </div>

        <div
          className="eco-bento-grid"
          style={{
            display: 'grid',
            gap: 'clamp(0.9rem, 1.4vw, 1.25rem)',
          }}
        >
          {/* Row 1: 80+ Projects & 600 kW Installed Capacity (Primary Navy Focal Cards) */}
          {topRowStats.map((stat) => (
            <div
              key={stat.label}
              style={{
                backgroundColor: 'var(--color-navy)',
                color: 'var(--color-on-dark-text)',
                border: '1px solid var(--color-navy)',
                borderRadius: 'var(--radius-bento)',
                padding: 'clamp(1.6rem, 2.8vw, 2.4rem)',
                minHeight: '215px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.5rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div
                  style={{
                    fontSize: 'clamp(2.75rem, 4.4vw, 4.25rem)',
                    fontWeight: 300,
                    letterSpacing: '-0.045em',
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                    color: 'var(--color-on-dark-text)',
                  }}
                >
                  <AnimatedStatValue
                    statKey={stat.label}
                    target={stat.target}
                    suffix={stat.suffix}
                    durationMs={stat.durationMs}
                    shouldStart={statsTriggered}
                    reducedMotion={reducedMotion}
                  />
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    fontWeight: 500,
                    letterSpacing: '0.08em',
                    color: 'var(--color-on-dark-muted)',
                    textTransform: 'uppercase',
                  }}
                >
                  {stat.label.includes('Projects') ? '01 · PORTFOLIO' : '02 · CAPACITY'}
                </span>
              </div>

              <div>
                <h3 style={{ fontSize: 'var(--text-h4)', fontWeight: 500, letterSpacing: '-0.02em', margin: '0 0 0.4rem', color: 'var(--color-on-dark-text)' }}>
                  {stat.label}
                </h3>
                <p style={{ margin: 0, fontSize: '0.92rem', fontWeight: 400, color: 'var(--color-on-dark-muted)', lineHeight: 1.48, maxWidth: '36ch' }}>
                  {stat.detail}
                </p>
              </div>
            </div>
          ))}

          {/* Row 2, Col 1: 3+ yrs Experience + Complete EPC Scope */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'clamp(0.9rem, 1.4vw, 1.25rem)',
            }}
          >
            <div
              style={{
                flex: 1,
                backgroundColor: 'var(--color-surface-elevated)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-bento)',
                padding: 'clamp(1.5rem, 2.8vw, 2.4rem)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.25rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div
                  style={{
                    fontSize: 'clamp(2.75rem, 4.4vw, 4.25rem)',
                    fontWeight: 300,
                    letterSpacing: '-0.045em',
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                    color: 'var(--color-brand-navy)',
                  }}
                >
                  <AnimatedStatValue
                    statKey={experienceStat.label}
                    target={experienceStat.target}
                    suffix={experienceStat.suffix}
                    durationMs={experienceStat.durationMs}
                    shouldStart={statsTriggered}
                    reducedMotion={reducedMotion}
                  />
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    fontWeight: 500,
                    letterSpacing: '0.08em',
                    color: 'var(--color-accent-muted)',
                    textTransform: 'uppercase',
                  }}
                >
                  03 · TRACK RECORD
                </span>
              </div>
              <div>
                <h3 style={{ fontSize: 'var(--text-h4)', fontWeight: 500, letterSpacing: '-0.02em', margin: '0 0 0.4rem', color: 'var(--color-brand-navy)' }}>
                  {experienceStat.label}
                </h3>
                <p style={{ margin: 0, fontSize: '0.92rem', fontWeight: 400, color: 'var(--color-secondary-text)', lineHeight: 1.48, maxWidth: '38ch' }}>
                  {experienceStat.detail}
                </p>
              </div>
            </div>

            <div
              style={{
                backgroundColor: 'var(--color-surface-elevated)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-bento)',
                padding: 'clamp(1.5rem, 2.8vw, 2.25rem)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.1rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                <span className="eyebrow-label" style={{ color: 'var(--color-slate-grey)' }}>
                  Complete EPC Scope
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', fontWeight: 500, color: 'var(--color-accent-muted)' }}>
                  END-TO-END
                </span>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.55rem',
                }}
              >
                {BRAND.capabilities.map((cap) => (
                  <div
                    key={cap}
                    style={{
                      padding: '0.55rem 0.75rem',
                      borderRadius: '6px',
                      backgroundColor: 'var(--color-surface-subtle)',
                      border: '1px solid var(--color-border)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      color: 'var(--color-brand-navy)',
                    }}
                  >
                    {cap}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 2, Col 2: Interactive Maharashtra Coverage Map */}
          <div
            style={{
              backgroundColor: 'var(--color-surface-elevated)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-bento)',
              padding: 'clamp(1.75rem, 3.2vw, 2.5rem)',
              minHeight: '275px',
              overflow: 'hidden',
            }}
          >
            <MaharashtraMap />
          </div>
        </div>
      </div>

      <style>{`
        .eco-bento-grid {
          grid-template-columns: 1fr;
        }
        @media (min-width: 768px) {
          .eco-bento-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
      `}</style>
    </section>
  );
};
