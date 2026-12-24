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

  const stats = BRAND.stats;

  return (
    <section
      id="reach-metrics"
      ref={sectionRef}
      data-nav-surface="light"
      style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: 'var(--color-primary-background)',
        color: 'var(--color-brand-navy)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
        paddingBlock: 'clamp(4rem, 6.5vw, 5.75rem)',
      }}
    >
      <div className="container-arch">
        <div style={{ marginBottom: 'clamp(2rem, 3.5vw, 2.75rem)' }}>
          <div style={{ marginBottom: '0.85rem' }}>
            <EyebrowLabel>Track Record &amp; Regional Footprint</EyebrowLabel>
          </div>
          <h2 className="scroll-unblur" style={{ fontSize: 'var(--text-h2-compact)', fontWeight: 300, letterSpacing: '-0.04em', lineHeight: 1.167, margin: 0, color: 'var(--color-brand-navy)' }}>
            Solar EPC Expertise Across Maharashtra.
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(1rem, 1.5vw, 1.35rem)' }}>
          {/* Row 1: Balanced 3-Column KPI Cards (No Empty Space) */}
          <div className="eco-bento-kpis">
            {stats.map((stat, idx) => {
              const isDark = idx < 2;
              const bg = idx === 0 ? 'var(--color-brand-blue)' : idx === 1 ? 'var(--color-deep-blue)' : 'var(--color-cool-grey)';
              const fg = isDark ? 'var(--color-on-dark-text)' : 'var(--color-brand-navy)';
              return (
                <div
                  key={stat.label}
                  style={{
                    backgroundColor: bg,
                    color: fg,
                    border: isDark ? '1px solid transparent' : '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-bento)',
                    padding: 'clamp(1.5rem, 2.5vw, 2.15rem)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1.15rem',
                  }}
                >
                  <div
                    style={{
                      fontSize: 'clamp(2.5rem, 4vw, 3.75rem)',
                      fontWeight: 300,
                      letterSpacing: '-0.045em',
                      lineHeight: 1,
                      whiteSpace: 'nowrap',
                      color: fg,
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
                  <h3 style={{ fontSize: 'var(--text-h4)', fontWeight: 500, letterSpacing: '-0.02em', margin: 0, color: fg }}>
                    {stat.label}
                  </h3>
                </div>
              );
            })}
          </div>

          {/* Row 2: Full-Width Maharashtra Coverage Map */}
          <div
            style={{
              backgroundColor: 'var(--color-cool-grey)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-bento)',
              padding: 'clamp(1.5rem, 2.8vw, 2.25rem)',
              overflow: 'hidden',
            }}
          >
            <MaharashtraMap />
          </div>
        </div>
      </div>

      <style>{`
        .eco-bento-kpis {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(0.9rem, 1.4vw, 1.25rem);
        }
        @media (min-width: 768px) {
          .eco-bento-kpis {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
      `}</style>
    </section>
  );
};
