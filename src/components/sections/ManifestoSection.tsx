import React from 'react';
import { Compass, Target, Eye, ShieldCheck } from 'lucide-react';
import { EyebrowLabel } from '../ui/EyebrowLabel';
import { BRAND } from '../../data/brand';

interface ManifestoSectionProps {
  reducedMotion?: boolean;
}

const PILLARS = [
  {
    index: '01',
    label: `Approach · ${BRAND.approach.title}`,
    description: BRAND.approach.description,
    Icon: Compass,
  },
  {
    index: '02',
    label: 'Our Mission',
    description: BRAND.mission,
    Icon: Target,
  },
  {
    index: '03',
    label: 'Our Vision',
    description: BRAND.vision,
    Icon: Eye,
  },
];

const CREDENTIALS = [
  { value: '80+', label: 'Systems Commissioned' },
  { value: '600 kW+', label: 'Installed Capacity' },
  { value: 'MSEDCL', label: 'Net-Metering Desk' },
  { value: '25 Yrs', label: 'Yield Engineering' },
];

export const ManifestoSection: React.FC<ManifestoSectionProps> = () => {
  return (
    <section
      data-nav-surface="light"
      className="blueprint-hairline-light"
      style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: 'var(--color-primary-background)',
        color: 'var(--color-primary-text)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
        paddingBlock: 'clamp(3.25rem, 5.5vw, 5rem)',
      }}
    >
      <div className="container-arch">
        {/* Top Row: Statement + Engineering Credentials Card */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 'clamp(1.75rem, 3.5vw, 3rem)',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ marginBottom: '1.1rem' }}>
              <EyebrowLabel dotColor="var(--color-accent)">Who We Are</EyebrowLabel>
            </div>

            <p
              style={{
                fontSize: 'var(--text-manifesto)',
                fontWeight: 300,
                lineHeight: 1.18,
                letterSpacing: '-0.03em',
                margin: 0,
                color: 'var(--color-brand-navy)',
              }}
            >
              {BRAND.whoWeAre}
            </p>
          </div>

          <div
            style={{
              backgroundColor: 'var(--color-surface-elevated)',
              border: '1px solid var(--color-border)',
              borderLeft: '3px solid var(--color-accent)',
              borderRadius: 'var(--radius-card-sm)',
              padding: 'clamp(1.25rem, 2.2vw, 1.75rem)',
              boxShadow: '0 8px 24px rgba(16, 42, 67, 0.05)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                fontWeight: 500,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: 'var(--color-amber-ink)',
                marginBottom: '1rem',
              }}
            >
              <ShieldCheck size={15} />
              <span>Turnkey Solar EPC · Maharashtra</span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '1rem',
              }}
            >
              {CREDENTIALS.map((item) => (
                <div
                  key={item.label}
                  style={{
                    padding: '0.75rem 0.85rem',
                    borderRadius: '8px',
                    backgroundColor: 'var(--color-soft-stone)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div
                    style={{
                      fontSize: '1.25rem',
                      fontWeight: 500,
                      letterSpacing: '-0.03em',
                      color: 'var(--color-brand-navy)',
                      lineHeight: 1.15,
                    }}
                  >
                    {item.value}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.66rem',
                      color: 'var(--color-slate-grey)',
                      marginTop: '0.2rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row: Structured Pillar Cards */}
        <div
          style={{
            marginTop: 'clamp(2rem, 3.5vw, 2.75rem)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: 'clamp(1rem, 2vw, 1.5rem)',
          }}
        >
          {PILLARS.map(({ index, label, description, Icon }) => (
            <div
              key={index}
              style={{
                backgroundColor: 'var(--color-surface-elevated)',
                border: '1px solid var(--color-border)',
                borderTop: '3px solid var(--color-accent)',
                borderRadius: 'var(--radius-card-sm)',
                padding: '1.35rem 1.45rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.7rem',
                boxShadow: '0 4px 16px rgba(16, 42, 67, 0.04)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: 'var(--color-amber-ink)',
                    fontWeight: 500,
                  }}
                >
                  {index} · {label}
                </span>
                <span
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '6px',
                    backgroundColor: 'rgba(255, 115, 0, 0.12)',
                    color: 'var(--color-amber-ink)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={15} />
                </span>
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.94rem',
                  fontWeight: 400,
                  lineHeight: 1.52,
                  color: 'var(--color-secondary-text)',
                }}
              >
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
