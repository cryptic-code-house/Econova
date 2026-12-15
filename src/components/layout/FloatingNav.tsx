import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND } from '../../data/brand';
import { trackConversion } from '../../utils/analytics';

export type NavSurfaceTheme = 'dark' | 'light' | 'accent';

interface FloatingNavProps {
  onNavigate: (sectionId: string) => void;
  onOpenAssessment: () => void;
}

const NAV_ITEMS = [
  { id: '#solar-film', label: 'Architecture' },
  { id: '#epc-process', label: 'Process' },
  { id: '#services', label: 'Services' },
  { id: '#reach-metrics', label: 'Impact' },
  { id: '#projects', label: 'Projects' },
];

export const FloatingNav: React.FC<FloatingNavProps> = ({
  onNavigate,
  onOpenAssessment,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [surface, setSurface] = useState<NavSurfaceTheme>('dark');
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('#hero');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [indicator, setIndicator] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });

  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Detect underlying section surface at nav bar position (y = 32px)
  useEffect(() => {
    let raf = 0;
    const updateSurface = () => {
      raf = 0;
      setScrolled(window.scrollY > 36);
      const sections = document.querySelectorAll<HTMLElement>('[data-nav-surface]');
      let nextSurface: NavSurfaceTheme = 'dark';
      let nextActive = '#hero';
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 48 && rect.bottom >= 24) {
          const attr = sec.getAttribute('data-nav-surface') as NavSurfaceTheme | null;
          if (attr) nextSurface = attr;
          if (sec.id) nextActive = `#${sec.id}`;
          break;
        }
      }
      setSurface((prev) => (prev === nextSurface ? prev : nextSurface));
      setActiveId((prev) => (prev === nextActive ? prev : nextActive));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateSurface);
    };

    updateSurface();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const activeIdx = NAV_ITEMS.findIndex((item) => item.id === activeId);
  const targetIdx = hoveredIdx !== null ? hoveredIdx : activeIdx >= 0 ? activeIdx : null;

  const measureIndicator = useCallback(() => {
    if (targetIdx === null) {
      setIndicator((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const btn = itemRefs.current[targetIdx];
    if (!btn) return;
    setIndicator({
      left: btn.offsetLeft,
      width: btn.offsetWidth,
      visible: true,
    });
  }, [targetIdx]);

  useLayoutEffect(() => {
    measureIndicator();
  }, [measureIndicator]);

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;
    const ro = new ResizeObserver(() => measureIndicator());
    ro.observe(navEl);
    return () => ro.disconnect();
  }, [measureIndicator]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = navRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const handleLink = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  const isInverted = surface === 'light' || surface === 'accent';

  // Consistent Apple-inspired liquid-glass pill material across Dark, White, and Orange sections
  const navBarBackground =
    surface === 'dark'
      ? 'linear-gradient(180deg, rgba(255, 255, 255, 0.085) 0%, rgba(255, 255, 255, 0.04) 100%)'
      : surface === 'accent'
        ? 'linear-gradient(180deg, rgba(16, 18, 24, 0.16) 0%, rgba(16, 18, 24, 0.09) 100%)'
        : 'linear-gradient(180deg, rgba(255, 255, 255, 0.56) 0%, rgba(255, 255, 255, 0.36) 100%)';

  const navBarShadow =
    surface === 'dark'
      ? 'inset 0 1px 0 0 rgba(255, 255, 255, 0.2), inset 0 -0.5px 0 0 rgba(255, 255, 255, 0.06), 0 6px 24px rgba(0, 0, 0, 0.16)'
      : surface === 'accent'
        ? 'inset 0 1px 0 0 rgba(255, 255, 255, 0.24), inset 0 -0.5px 0 0 rgba(0, 0, 0, 0.12), 0 6px 20px rgba(0, 0, 0, 0.08)'
        : 'inset 0 1px 0 0 rgba(255, 255, 255, 0.85), inset 0 -0.5px 0 0 rgba(0, 0, 0, 0.08), 0 6px 22px rgba(0, 0, 0, 0.07)';

  // Tailored sliding pill lens: subtle glass density increase on hover (never solid white)
  const lensBackground =
    hoveredIdx !== null
      ? surface === 'dark'
        ? 'rgba(255, 255, 255, 0.16)'
        : surface === 'accent'
          ? 'rgba(0, 0, 0, 0.15)'
          : 'rgba(0, 0, 0, 0.09)'
      : surface === 'dark'
        ? 'rgba(255, 255, 255, 0.09)'
        : surface === 'accent'
          ? 'rgba(0, 0, 0, 0.09)'
          : 'rgba(0, 0, 0, 0.055)';

  const lensShadow =
    surface === 'dark'
      ? 'inset 0 1px 0 0 rgba(255, 255, 255, 0.24)'
      : 'inset 0 1px 0 0 rgba(255, 255, 255, 0.45)';

  const brandBg = isInverted ? 'rgba(10, 10, 12, 0.86)' : 'rgba(245, 130, 32, 0.9)';
  const brandFg = isInverted ? 'var(--color-accent)' : '#000000';
  const itemTextColor = isInverted ? '#0A0A0C' : 'rgba(245, 245, 247, 0.94)';

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: scrolled ? 'clamp(8px, 0.85vw, 12px)' : 'clamp(12px, 1.111vw, 18px)',
          left: 0,
          right: 0,
          zIndex: 50,
          pointerEvents: 'none',
          transition: 'top 0.4s var(--ease-expo-out)',
        }}
      >
        <div
          className="container-arch"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          {/* Left Compact Brand Pill */}
          <button
            type="button"
            onClick={() => handleLink('#hero')}
            aria-label="Econova Power Solutions Home"
            className="lg-accent-pill"
            style={{
              pointerEvents: 'auto',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              height: '38px',
              padding: '0 14px 0 11px',
              borderRadius: '9999px',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              backgroundColor: 'rgba(10, 10, 12, 0.9)',
              backdropFilter: 'blur(14px) saturate(150%)',
              WebkitBackdropFilter: 'blur(14px) saturate(150%)',
              color: '#F5F5F7',
              fontFamily: 'var(--font-display)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.16), 0 4px 14px rgba(0, 0, 0, 0.18)',
              transition:
                'background-color 0.35s var(--ease-expo-out), color 0.35s var(--ease-expo-out), filter 0.25s ease',
            }}
          >
            <img
              src="/images/logo-mark.png"
              alt="Econova Power Solutions Pvt. Ltd."
              style={{
                height: '18px',
                width: 'auto',
                display: 'block',
                objectFit: 'contain',
              }}
            />
            <span
              style={{
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                lineHeight: 1.05,
              }}
            >
              <span style={{ fontSize: '0.74rem', fontWeight: 600, letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>
                ECONOVA
              </span>
              <span style={{ fontSize: '0.5rem', fontWeight: 400, letterSpacing: '0.07em', color: 'var(--color-accent-bright)', whiteSpace: 'nowrap' }}>
                POWER SOLUTIONS
              </span>
            </span>
          </button>

          {/* Desktop Compact Centered Liquid-Glass Navigation Pill */}
          <nav
            ref={navRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setHoveredIdx(null)}
            aria-label="Primary Navigation"
            className="desktop-nav-bar"
            style={{
              pointerEvents: 'auto',
              display: 'none',
              position: 'relative',
              marginInline: 'auto',
              alignItems: 'center',
              gap: '2px',
              height: '36px',
              padding: '4px',
              borderRadius: '9999px',
              background: navBarBackground,
              backdropFilter: 'blur(16px) saturate(165%)',
              WebkitBackdropFilter: 'blur(16px) saturate(165%)',
              boxShadow: navBarShadow,
              overflow: 'hidden',
              ['--mx' as string]: '50%',
              ['--my' as string]: '50%',
              transition: 'background 0.35s var(--ease-expo-out), box-shadow 0.35s var(--ease-expo-out)',
            }}
          >
            {/* Subtle cursor-tracked glass sheen */}
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                background:
                  'radial-gradient(110px circle at var(--mx) var(--my), rgba(255,255,255,0.12), transparent 70%)',
                opacity: 0.65,
              }}
            />

            {/* Tightly Tailored Shared Sliding Liquid-Glass Lens */}
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '4px',
                bottom: '4px',
                left: 0,
                width: `${indicator.width}px`,
                transform: `translate3d(${indicator.left}px, 0, 0)`,
                opacity: indicator.visible ? 1 : 0,
                borderRadius: '9999px',
                backgroundColor: lensBackground,
                boxShadow: lensShadow,
                pointerEvents: 'none',
                transition:
                  'transform 0.36s cubic-bezier(0.16, 1, 0.3, 1), width 0.36s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.25s ease, opacity 0.25s ease',
              }}
            />

            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeId === item.id;
              const isHighlighted = targetIdx === idx;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  type="button"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onFocus={() => setHoveredIdx(idx)}
                  onBlur={() => setHoveredIdx(null)}
                  onClick={() => handleLink(item.id)}
                  className="lg-nav-item"
                  data-active={isActive}
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    height: '100%',
                    padding: '0 14px',
                    border: 'none',
                    borderRadius: '9999px',
                    background: 'transparent',
                    color: itemTextColor,
                    opacity: isHighlighted ? 1 : 0.72,
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.76rem',
                    fontWeight: isActive ? 500 : 400,
                    letterSpacing: '-0.01em',
                    whiteSpace: 'nowrap',
                    transition: 'color 0.3s var(--ease-expo-out), opacity 0.24s ease',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Compact CTA Pill */}
          <button
            type="button"
            onClick={onOpenAssessment}
            className="desktop-nav-cta lg-accent-pill"
            style={{
              pointerEvents: 'auto',
              display: 'none',
              alignItems: 'center',
              gap: '0.4rem',
              height: '36px',
              padding: '0 15px',
              borderRadius: '9999px',
              border: 'none',
              backgroundColor: brandBg,
              backdropFilter: 'blur(14px) saturate(150%)',
              WebkitBackdropFilter: 'blur(14px) saturate(150%)',
              color: brandFg,
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              fontWeight: 500,
              letterSpacing: '-0.01em',
              textTransform: 'uppercase',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.22), 0 4px 14px rgba(0, 0, 0, 0.12)',
              transition:
                'background-color 0.35s var(--ease-expo-out), color 0.35s var(--ease-expo-out), filter 0.25s ease',
            }}
          >
            <span>Get in touch</span>
            <ArrowUpRight size={13} />
          </button>

          {/* Mobile Liquid-Glass Trigger */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="mobile-menu-trigger"
            style={{
              pointerEvents: 'auto',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.55rem',
              height: '36px',
              padding: '0 14px',
              borderRadius: '9999px',
              border: 'none',
              background: mobileOpen ? 'rgba(238, 238, 238, 0.88)' : navBarBackground,
              color: mobileOpen ? '#000000' : itemTextColor,
              backdropFilter: 'blur(16px) saturate(165%)',
              WebkitBackdropFilter: 'blur(16px) saturate(165%)',
              boxShadow: navBarShadow,
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              textTransform: 'uppercase',
              letterSpacing: '0.02em',
              transition: 'background 0.3s ease, color 0.3s ease',
            }}
          >
            <span>{mobileOpen ? 'Close' : 'Menu'}</span>
            <svg width="13" height="13" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
              {mobileOpen ? (
                <>
                  <circle cx="2.5" cy="2.5" r="1.35" />
                  <circle cx="11.5" cy="2.5" r="1.35" />
                  <circle cx="7" cy="7" r="1.35" />
                  <circle cx="2.5" cy="11.5" r="1.35" />
                  <circle cx="11.5" cy="11.5" r="1.35" />
                </>
              ) : (
                <>
                  <circle cx="2.5" cy="2.5" r="1.15" />
                  <circle cx="7" cy="2.5" r="1.15" />
                  <circle cx="11.5" cy="2.5" r="1.15" />
                  <circle cx="2.5" cy="7" r="1.15" />
                  <circle cx="7" cy="7" r="1.15" />
                  <circle cx="11.5" cy="7" r="1.15" />
                  <circle cx="2.5" cy="11.5" r="1.15" />
                  <circle cx="7" cy="11.5" r="1.15" />
                  <circle cx="11.5" cy="11.5" r="1.15" />
                </>
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Navigation Overlay */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          data-lenis-prevent
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 45,
            backgroundColor: 'rgba(0, 0, 0, 0.9)',
            backdropFilter: 'blur(22px) saturate(160%)',
            WebkitBackdropFilter: 'blur(22px) saturate(160%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1.5rem',
            overflowY: 'auto',
            overscrollBehavior: 'contain',
            padding: '5rem var(--gutter) 2rem',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {NAV_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLink(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                  padding: '1rem 1.15rem',
                  borderRadius: '10px',
                  border: 'none',
                  background:
                    'linear-gradient(180deg, rgba(255,255,255,0.09) 0%, rgba(238,238,238,0.04) 100%)',
                  boxShadow: 'inset 0 1px 0 0 rgba(255,255,255,0.14)',
                  color: 'var(--color-primary-text)',
                  fontSize: '1.15rem',
                  fontWeight: 300,
                  letterSpacing: '-0.02em',
                  textAlign: 'left',
                }}
              >
                <span>{item.label}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--color-accent)' }}>
                  0{idx + 1}
                </span>
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAssessment();
              }}
              className="arch-btn arch-btn-accent"
              style={{ width: '100%', height: '46px' }}
            >
              Request Site Assessment
              <ArrowUpRight size={15} />
            </button>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--color-muted-text)' }}>
              <a
                href={BRAND.phoneHref}
                onClick={() => trackConversion('handoff_click', { channel: 'phone', source: 'mobile_nav' })}
              >
                {BRAND.phoneDisplay}
              </a>
              <span>{BRAND.headquarters}</span>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 900px) {
          .desktop-nav-bar,
          .desktop-nav-cta {
            display: inline-flex !important;
          }
          .mobile-menu-trigger {
            display: none !important;
          }
        }
        .lg-accent-pill:hover {
          filter: brightness(1.08);
        }
      `}</style>
    </>
  );
};
