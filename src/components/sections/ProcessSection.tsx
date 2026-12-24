import React from 'react';
import { EPC_PROCESS_STEPS } from '../../data/epcProcess';
import { EyebrowLabel } from '../ui/EyebrowLabel';

interface ProcessSectionProps {
  reducedMotion?: boolean;
}

export const ProcessSection: React.FC<ProcessSectionProps> = () => {
  return (
    <section
      id="epc-process"
      data-nav-surface="light"
      style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: 'var(--color-light-background)',
        color: 'var(--color-brand-navy)',
        paddingBlock: 'clamp(3.75rem, 6.5vw, 5.75rem)',
      }}
    >
      <div className="container-arch">
        <div style={{ marginBottom: 'clamp(2rem, 3.5vw, 3rem)' }}>
          <div style={{ marginBottom: '0.85rem' }}>
            <EyebrowLabel>EPC Process</EyebrowLabel>
          </div>
          <h2
            className="scroll-unblur"
            style={{
              fontSize: 'var(--text-h2-compact)',
              fontWeight: 300,
              lineHeight: 1.167,
              letterSpacing: '-0.04em',
              margin: 0,
              color: 'var(--color-brand-navy)',
            }}
          >
            Six phases from audit to grid sync.
          </h2>
        </div>

        <div className="eco-process-minimal-grid">
          {EPC_PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              style={{
                paddingTop: '1.25rem',
                borderTop: '1px solid var(--color-border)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  fontWeight: 500,
                  color: 'var(--color-amber-ink)',
                  marginBottom: '0.45rem',
                }}
              >
                {step.number}
              </div>
              <h3
                className="scroll-unblur"
                style={{
                  fontSize: 'var(--text-h3)',
                  fontWeight: 500,
                  letterSpacing: '-0.025em',
                  lineHeight: 1.22,
                  margin: '0 0 0.4rem',
                  color: 'var(--color-brand-navy)',
                }}
              >
                {step.title}
              </h3>
              <p
                className="scroll-unblur"
                style={{
                  margin: 0,
                  fontSize: '0.9rem',
                  fontWeight: 400,
                  color: 'var(--color-secondary-text)',
                  lineHeight: 1.48,
                }}
              >
                {step.summary}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .eco-process-minimal-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(1.5rem, 2.5vw, 2.25rem) clamp(1.5rem, 3vw, 2.75rem);
        }
        @media (min-width: 640px) {
          .eco-process-minimal-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (min-width: 1024px) {
          .eco-process-minimal-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
      `}</style>
    </section>
  );
};
