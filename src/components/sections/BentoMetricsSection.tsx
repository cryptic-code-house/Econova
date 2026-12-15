import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND } from '../../data/brand';
import { MaharashtraMap } from '../ui/MaharashtraMap';
import { EyebrowLabel } from '../ui/EyebrowLabel';

gsap.registerPlugin(ScrollTrigger);

// Module-level one-time lock so anchor navigation or re-scrolls NEVER reset completed statistics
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
      // If interrupted mid-flight (e.g., anchor jump), settle cleanly at final value rather than sticking at partial value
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

  // Trigger count-up once when the statistics section enters the viewport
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

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.bento-cell', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 76%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  const topRowStats = BRAND.stats.slice(0, 2);
  const experienceStat = BRAND.stats[2];

  return (
    <section
      id="reach-metrics"
      ref={sectionRef}
      data-nav-surface="dark"
      style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: 'var(--color-primary-background)',
        color: 'var(--color-primary-text)',
        paddingTop: 'clamp(2.5rem, 5vw, 4rem)',
        paddingBottom: 'clamp(4.5rem, 6vw, 6.5rem)',
      }}
    >
      <div className="container-arch">
        <div style={{ marginBottom: 'clamp(2rem, 3.5vw, 3rem)' }}>
          <div style={{ marginBottom: '0.85rem' }}>
            <EyebrowLabel>Track Record &amp; Regional Footprint</EyebrowLabel>
          </div>
          <h2 style={{ fontSize: 'var(--text-h2-compact)', fontWeight: 300, letterSpacing: '-0.04em', lineHeight: 1.167, margin: 0 }}>
            Solar EPC Expertise Across Maharashtra.
          </h2>
        </div>

        <div
          className="eco-bento-grid"
          style={{
            display: 'grid',
            gap: 'clamp(0.85rem, 1.4vw, 1.25rem)',
          }}
        >
          {/* Row 1: 80+ Projects & 600 kW Installed Capacity */}
          {topRowStats.map((stat) => (
            <div
              key={stat.label}
              className="bento-cell"
              style={{
                backgroundColor: 'var(--color-secondary-background)',
                borderRadius: 'var(--radius-bento)',
                padding: 'clamp(1.6rem, 2.8vw, 2.5rem)',
                minHeight: '225px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.75rem',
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
                    color: 'var(--color-primary-text)',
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
                    letterSpacing: '0.08em',
                    color: 'var(--color-accent-bright)',
                    textTransform: 'uppercase',
                  }}
                >
                  {stat.label.includes('Projects') ? '01 · PORTFOLIO' : '02 · CAPACITY'}
                </span>
              </div>

              <div>
                <h3 style={{ fontSize: 'var(--text-h4)', fontWeight: 400, letterSpacing: '-0.02em', margin: '0 0 0.4rem', color: 'var(--color-primary-text)' }}>
                  {stat.label}
                </h3>
                <p style={{ margin: 0, fontSize: '0.92rem', fontWeight: 300, color: 'var(--color-secondary-text)', lineHeight: 1.48, letterSpacing: '-0.01em', maxWidth: '36ch' }}>
                  {stat.detail}
                </p>
              </div>
            </div>
          ))}

          {/* Row 2, Col 1: Two Stacked Verified Information Blocks (balancing height beside Map) */}
          <div
            className="bento-cell"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'clamp(0.85rem, 1.4vw, 1.25rem)',
            }}
          >
            {/* Top Block: 3+ yrs Experience */}
            <div
              style={{
                flex: 1,
                backgroundColor: 'var(--color-secondary-background)',
                borderRadius: 'var(--radius-bento)',
                padding: 'clamp(1.5rem, 2.8vw, 2.5rem)',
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
                    color: 'var(--color-primary-text)',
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
                    letterSpacing: '0.08em',
                    color: 'var(--color-accent-bright)',
                    textTransform: 'uppercase',
                  }}
                >
                  03 · TRACK RECORD
                </span>
              </div>
              <div>
                <h3 style={{ fontSize: 'var(--text-h4)', fontWeight: 400, letterSpacing: '-0.02em', margin: '0 0 0.4rem', color: 'var(--color-primary-text)' }}>
                  {experienceStat.label}
                </h3>
                <p style={{ margin: 0, fontSize: '0.92rem', fontWeight: 300, color: 'var(--color-secondary-text)', lineHeight: 1.48, letterSpacing: '-0.01em', maxWidth: '38ch' }}>
                  {experienceStat.detail}
                </p>
              </div>
            </div>

            {/* Bottom Block: Verified End-to-End EPC Capabilities */}
            <div
              style={{
                backgroundColor: 'var(--color-secondary-background)',
                borderRadius: 'var(--radius-bento)',
                padding: 'clamp(1.5rem, 2.8vw, 2.35rem)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.1rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                <span className="eyebrow-label" style={{ color: 'var(--color-kpi-text)' }}>
                  Complete EPC Scope
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--color-accent-bright)' }}>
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
                      borderRadius: '8px',
                      backgroundColor: 'rgba(0, 0, 0, 0.36)',
                      border: '1px solid var(--color-border-dark)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      color: 'var(--color-secondary-text)',
                    }}
                  >
                    {cap}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 2, Col 2: Interactive Maharashtra Dot-Matrix Coverage Map */}
          <div
            className="bento-cell"
            style={{
              backgroundColor: 'var(--color-secondary-background)',
              borderRadius: 'var(--radius-bento)',
              padding: 'clamp(1.75rem, 3.333vw, 2.75rem)',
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
