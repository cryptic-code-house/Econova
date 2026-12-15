import React from 'react';
import { EyebrowLabel } from './EyebrowLabel';

const ALIGNMENTS = [
  {
    code: 'SUBSIDY SCHEME',
    title: 'PM Surya Ghar: Muft Bijli Yojana',
    note: 'End-to-end residential & society application guidance',
  },
  {
    code: 'GRID SYNC',
    title: 'DISCOM Net-Metering Coordination',
    note: 'Commissioning & bidirectional meter execution',
  },
  {
    code: 'HARDWARE ECOSYSTEM',
    title: 'Tier-1 PV & Inverter Architecture',
    note: 'QA-checked procurement matched to site load profiles',
  },
  {
    code: 'LIFECYCLE QA',
    title: 'Documented Site QC & O&M',
    note: 'Pre-energization checks & preventive plant care',
  },
];

export const AuthorityStrip: React.FC = () => {
  return (
    <section
      aria-label="Engineering Standards and Programme Alignment"
      data-nav-surface="dark"
      style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: '#121214',
        borderTop: '1px solid var(--color-border-dark)',
        borderBottom: '1px solid var(--color-border-dark)',
        paddingBlock: 'clamp(2.25rem, 4vw, 3.25rem)',
      }}
    >
      <div className="container-arch">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            gap: '0.75rem',
            marginBottom: '1.5rem',
          }}
        >
          <EyebrowLabel>Engineering Standards &amp; Programme Alignment</EyebrowLabel>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              color: 'var(--color-muted-text)',
            }}
          >
            VERIFIED EPC CAPABILITIES · MAHARASHTRA SOLAR ECOSYSTEM
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1rem',
          }}
        >
          {ALIGNMENTS.map((item) => (
            <div
              key={item.title}
              style={{
                padding: '1rem 1.15rem',
                borderRadius: '10px',
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(238, 238, 238, 0.1)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.64rem',
                  color: 'var(--color-accent-bright)',
                  letterSpacing: '0.06em',
                  marginBottom: '0.35rem',
                }}
              >
                {item.code}
              </div>
              <div
                style={{
                  fontSize: '0.95rem',
                  fontWeight: 400,
                  letterSpacing: '-0.02em',
                  color: 'var(--color-primary-text)',
                  marginBottom: '0.25rem',
                }}
              >
                {item.title}
              </div>
              <div
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 300,
                  color: 'var(--color-muted-text)',
                  lineHeight: 1.4,
                }}
              >
                {item.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
