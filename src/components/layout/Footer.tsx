import React from 'react';
import { ArrowUpRight, Phone, Mail, MapPin } from 'lucide-react';
import { BRAND } from '../../data/brand';
import { trackConversion } from '../../utils/analytics';

interface FooterProps {
  onNavigate: (id: string) => void;
  onOpenAssessment: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAssessment }) => {
  return (
    <footer
      data-nav-surface="dark"
      className="blueprint-dots-dark"
      style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: 'var(--color-primary-background)',
        paddingTop: 'clamp(3.5rem, 6vw, 5.5rem)',
        paddingBottom: 'clamp(2.5rem, 5vw, 4rem)',
      }}
    >
      <div className="container-arch">
        {/* ON.energy-inspired Rounded Accent Card inside radial-dot grid */}
        <div
          style={{
            backgroundColor: 'var(--color-accent)',
            color: '#000000',
            borderRadius: '24px',
            padding: 'clamp(2rem, 3.5vw, 3.75rem)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: 'clamp(2rem, 4vw, 4rem)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '3rem' }}>
            <div>
              <span
                className="eyebrow-label"
                style={{ '--dot-color': '#000000', color: '#000000', marginBottom: '1rem' } as React.CSSProperties}
              >
                {BRAND.tagline}
              </span>
              <h2
                style={{
                  fontSize: 'clamp(1.6rem, 2.5vw, 2.35rem)',
                  fontWeight: 300,
                  lineHeight: 1.167,
                  letterSpacing: '-0.04em',
                  margin: '0 0 1.5rem',
                }}
              >
                {BRAND.footerDescription}
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                <button
                  type="button"
                  onClick={() => {
                    trackConversion('cta_click', { source: 'footer_get_in_touch' });
                    onOpenAssessment();
                  }}
                  className="arch-btn arch-btn-dark"
                >
                  Get in touch
                  <ArrowUpRight size={14} />
                </button>
                <a
                  href={BRAND.phoneHref}
                  onClick={() => trackConversion('handoff_click', { channel: 'phone', source: 'footer_cta' })}
                  className="arch-btn"
                  style={{
                    borderColor: 'rgba(0, 0, 0, 0.3)',
                    backgroundColor: 'rgba(0, 0, 0, 0.08)',
                    color: '#000000',
                  }}
                >
                  <Phone size={13} />
                  {BRAND.phoneDisplay}
                </a>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.15rem', flexWrap: 'wrap' }}>
              <div
                style={{
                  backgroundColor: '#0A0A0C',
                  borderRadius: '14px',
                  padding: '0.75rem 1rem',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.22)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  src="/images/logo-full.png"
                  alt="Econova Power Solutions Pvt. Ltd. logo"
                  style={{
                    width: '132px',
                    height: 'auto',
                    display: 'block',
                  }}
                />
              </div>
              <div>
                <div
                  style={{
                    fontSize: 'clamp(1.65rem, 3.2vw, 2.5rem)',
                    fontWeight: 500,
                    letterSpacing: '-0.03em',
                    lineHeight: 1.05,
                  }}
                >
                  Econova Power
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.12em', marginTop: '0.35rem', fontWeight: 500 }}>
                  SOLUTIONS PVT. LTD.
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '2rem' }}>
            <div>
              {[
                { label: 'Solar Architecture Film', target: '#solar-film' },
                { label: '01–06 EPC Lifecycle', target: '#epc-process' },
                { label: 'Solar Services & Subsidy', target: '#services' },
                { label: 'Maharashtra Footprint', target: '#reach-metrics' },
                { label: 'Verified Projects & ROI', target: '#projects' },
              ].map((row) => (
                <button
                  key={row.target}
                  type="button"
                  onClick={() => onNavigate(row.target)}
                  className="eco-footer-link"
                >
                  <span>{row.label}</span>
                  <ArrowUpRight size={16} />
                </button>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.25rem', fontSize: '0.88rem' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.06em', opacity: 0.72, marginBottom: '0.35rem' }}>
                  Direct Desk
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontWeight: 400 }}>
                  <a
                    href={BRAND.phoneHref}
                    onClick={() => trackConversion('handoff_click', { channel: 'phone', source: 'footer_desk' })}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', minHeight: '28px' }}
                  >
                    <Phone size={13} /> {BRAND.phoneDisplay}
                  </a>
                  <a
                    href={BRAND.emailHref}
                    onClick={() => trackConversion('handoff_click', { channel: 'email', source: 'footer_desk' })}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', minHeight: '28px' }}
                  >
                    <Mail size={13} /> {BRAND.email}
                  </a>
                </div>
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.06em', opacity: 0.72, marginBottom: '0.35rem' }}>
                  Primary Reach
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'flex-start', gap: '0.4rem', fontWeight: 400 }}>
                  <MapPin size={14} style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{BRAND.regions.join(' · ')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: '1.6rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            color: 'var(--color-muted-text)',
          }}
        >
          <span>© 2026 {BRAND.legalName} All rights reserved.</span>
          <span>Solar EPC · Ahilyanagar · Pune · Nashik · Chhatrapati Sambhajinagar</span>
        </div>
      </div>

      <style>{`
        .eco-footer-link {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.9rem 0;
          background: none;
          border: none;
          border-bottom: 1px solid rgba(0, 0, 0, 0.35);
          color: #000000;
          font-size: 1rem;
          font-weight: 400;
          letter-spacing: -0.02em;
          text-align: left;
          transition: padding-left 0.3s var(--ease-expo-out);
        }
        .eco-footer-link:hover {
          padding-left: 8px;
        }
      `}</style>
    </footer>
  );
};
