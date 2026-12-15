import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EPC_PROCESS_STEPS } from '../../data/epcProcess';
import { EyebrowLabel } from '../ui/EyebrowLabel';
import { CursorDotGrid } from '../ui/CursorDotGrid';

gsap.registerPlugin(ScrollTrigger);

interface ProcessSectionProps {
  reducedMotion: boolean;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ reducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activePhase, setActivePhase] = useState<number>(0);

  // Track active EPC phase (01 -> 06) smoothly during scroll
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    rowRefs.current.forEach((row, idx) => {
      if (!row) return;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActivePhase(idx);
          }
        },
        { rootMargin: '-32% 0px -48% 0px', threshold: 0.05 }
      );
      io.observe(row);
      observers.push(io);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.process-row', {
        y: 22,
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

  const scrollToPhase = (idx: number) => {
    const target = rowRefs.current[idx];
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="epc-process"
      ref={sectionRef}
      data-nav-surface="light"
      style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: 'var(--color-light-background)',
        color: 'var(--color-ink-dark)',
        paddingBlock: 'clamp(5.5rem, 8.333vw, 8.5rem)',
        overflowX: 'clip', // Preserves position: sticky on left column while keeping dot-grid clipped
      }}
    >
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
        <CursorDotGrid variant="light" reducedMotion={reducedMotion} />
      </div>

      <div
        className="container-arch eco-process-grid"
        style={{
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Sticky Left Column (disabled on narrow mobile via CSS so scrolling is never trapped) */}
        <div className="eco-process-sticky">
          <div style={{ marginBottom: '1rem' }}>
            <EyebrowLabel>The EPC Lifecycle</EyebrowLabel>
          </div>
          <h2
            style={{
              fontSize: 'var(--text-h2)',
              fontWeight: 300,
              lineHeight: 1.167,
              letterSpacing: '-0.04em',
              margin: '0 0 1.25rem',
            }}
          >
            Six engineered phases from roof audit to grid sync.
          </h2>
          <p style={{ fontSize: 'var(--text-body)', fontWeight: 300, color: 'var(--color-ink-dark-muted)', lineHeight: 1.45, letterSpacing: '-0.02em', maxWidth: '390px', margin: '0 0 2rem' }}>
            Every project across Ahilyanagar, Pune, Nashik, and Chhatrapati Sambhajinagar follows documented engineering gates—never guesswork.
          </p>

          {/* Minimal Blueprint-Inspired 01 -> 06 Progress Tracker */}
          <div
            aria-label="EPC Lifecycle Progress"
            style={{
              maxWidth: '340px',
              paddingTop: '1.25rem',
              borderTop: '1px solid var(--color-border-light)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--color-ink-dark-muted)', marginBottom: '0.75rem' }}>
              <span>PHASE TRACKER</span>
              <span style={{ color: 'var(--color-ink-dark)', fontWeight: 500 }}>
                {EPC_PROCESS_STEPS[activePhase].number} / 06
              </span>
            </div>

            {/* Subtle segmented progress bar */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '4px', marginBottom: '0.9rem' }}>
              {EPC_PROCESS_STEPS.map((step, idx) => (
                  <button
                    key={step.number}
                    type="button"
                    aria-label={`Jump to phase ${step.number} ${step.title}`}
                    aria-current={idx === activePhase ? 'step' : undefined}
                    onClick={() => scrollToPhase(idx)}
                  style={{
                    height: '28px',
                    padding: '12px 0',
                    backgroundClip: 'content-box',
                    border: 'none',
                    borderRadius: '2px',
                    backgroundColor: idx <= activePhase ? 'var(--color-accent)' : 'rgba(0, 0, 0, 0.14)',
                    transition: 'background-color 0.3s ease',
                  }}
                />
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem' }}>
              {EPC_PROCESS_STEPS.map((step, idx) => {
                const isCurrent = idx === activePhase;
                return (
                  <button
                    key={step.number}
                    type="button"
                    aria-current={isCurrent ? 'step' : undefined}
                    onClick={() => scrollToPhase(idx)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                      background: 'none',
                      border: 'none',
                      minHeight: '32px',
                      padding: '0.35rem 0',
                      textAlign: 'left',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      color: isCurrent ? '#000000' : 'rgba(0, 0, 0, 0.44)',
                      fontWeight: isCurrent ? 500 : 400,
                      transition: 'color 0.25s ease, transform 0.25s ease',
                      transform: isCurrent ? 'translateX(4px)' : 'none',
                    }}
                  >
                    <span style={{ color: isCurrent ? 'var(--color-accent)' : 'inherit' }}>{step.number}</span>
                    <span>{step.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div>
          {EPC_PROCESS_STEPS.map((step, idx) => {
            const isCurrent = idx === activePhase;
            return (
              <div
                key={step.number}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                className="process-row"
                style={{
                  paddingBlock: '1.65rem',
                  borderTop: '1px solid var(--color-border-light)',
                  display: 'grid',
                  gridTemplateColumns: '52px 1fr',
                  gap: '1rem',
                  transition: 'opacity 0.3s ease',
                  opacity: isCurrent ? 1 : 0.86,
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.82rem',
                    fontWeight: 500,
                    color: isCurrent ? 'var(--color-accent)' : 'var(--color-ink-dark-muted)',
                    paddingTop: '0.15rem',
                    transition: 'color 0.25s ease',
                  }}
                >
                  {step.number}
                </div>
                <div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', marginBottom: '0.5rem' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--color-cobalt)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      {step.phase}
                    </span>
                    <h3 style={{ fontSize: 'var(--text-h3)', fontWeight: 400, letterSpacing: '-0.03em', lineHeight: 1.2, margin: 0 }}>
                      {step.title}
                    </h3>
                  </div>
                  <p style={{ margin: '0 0 0.55rem', fontSize: 'var(--text-body)', fontWeight: 300, color: 'var(--color-ink-dark-muted)', lineHeight: 1.45, letterSpacing: '-0.02em' }}>
                    {step.summary}
                  </p>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--color-ink-dark)' }}>
                    Deliverable: {step.deliverable}
                  </div>
                </div>
              </div>
            );
          })}
          <div style={{ borderTop: '1px solid var(--color-border-light)' }} />
        </div>
      </div>

      <style>{`
        .eco-process-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(2.5rem, 5vw, 5.5rem);
          align-items: start;
        }
        @media (min-width: 860px) {
          .eco-process-grid {
            grid-template-columns: minmax(290px, 0.9fr) 1.15fr;
          }
          .eco-process-sticky {
            position: sticky;
            top: 5.75rem;
          }
        }
      `}</style>
    </section>
  );
};
