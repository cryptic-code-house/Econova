import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../../data/brand';
import { EyebrowLabel } from '../ui/EyebrowLabel';

interface HeroSectionProps {
  onExploreFilm: () => void;
  onExploreServices: () => void;
  onOpenAssessment: () => void;
  isMobile: boolean;
  reducedMotion: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreFilm,
  onExploreServices,
  onOpenAssessment,
  isMobile,
  reducedMotion,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  // Autoplay VIDEO A while Hero is visible; pause cleanly when scrolled past
  useEffect(() => {
    const el = sectionRef.current;
    const video = videoRef.current;
    if (!el || !video) return;

    if (reducedMotion) {
      video.pause();
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-nav-surface="dark"
      style={{
        position: 'relative',
        zIndex: 10,
        minHeight: isMobile ? 'min(100svh, 760px)' : '100svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingTop: isMobile ? 'clamp(4.75rem, 9vh, 6rem)' : 'clamp(5.5rem, 11vh, 8rem)',
        paddingBottom: isMobile ? '1.35rem' : 'clamp(1.5rem, 3.2vh, 2.5rem)',
        overflow: 'hidden',
        isolation: 'isolate',
        backgroundColor: 'var(--color-brand-navy-deep)',
      }}
    >
      {/* VIDEO A: Contained Background Product Overview */}
      <video
        key={isMobile ? 'hero-mobile' : 'hero-desktop'}
        ref={videoRef}
        src={isMobile ? '/video/econova-hero-mobile.mp4' : '/video/econova-hero-bg.mp4'}
        poster={isMobile ? '/video/hero-poster-mobile.jpg' : '/video/hero-poster.jpg'}
        autoPlay={!reducedMotion}
        muted
        loop
        playsInline
        preload="auto"
        onCanPlay={() => setVideoReady(true)}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center center',
          zIndex: 0,
          pointerEvents: 'none',
          opacity: videoReady ? 1 : 0.92,
          transition: 'opacity 0.5s ease',
        }}
      />

      {/* Deep Brand Navy contrast scrim */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
          background: isMobile
            ? 'linear-gradient(180deg, rgba(11, 30, 61, 0.62) 0%, rgba(11, 30, 61, 0.44) 44%, rgba(11, 30, 61, 0.84) 100%)'
            : 'linear-gradient(90deg, rgba(11, 30, 61, 0.84) 0%, rgba(11, 30, 61, 0.46) 44%, rgba(11, 30, 61, 0.14) 78%), linear-gradient(180deg, rgba(11, 30, 61, 0.42) 0%, transparent 26%, transparent 74%, rgba(11, 30, 61, 0.72) 100%)',
        }}
      />

      {/* Hero Primary Content */}
      <div
        className="container-arch"
        style={{
          position: 'relative',
          zIndex: 2,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <div style={{ maxWidth: '580px' }}>
          <div style={{ marginBottom: '1.15rem', color: 'var(--color-on-dark-text)' }}>
            <EyebrowLabel>{BRAND.tagline}</EyebrowLabel>
          </div>

          <h1
            style={{
              fontSize: 'var(--text-hero)',
              fontWeight: 300,
              lineHeight: 1.125,
              letterSpacing: '-0.04em',
              margin: '0 0 1.45rem',
              color: '#ffffff',
            }}
          >
            Powering Maharashtra
            <br />
            with Smarter Solar Solutions.
          </h1>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
            <button type="button" onClick={onOpenAssessment} className="arch-btn arch-btn-accent">
              Request Assessment
              <ArrowUpRight size={14} />
            </button>
            <button type="button" onClick={onExploreServices} className="arch-btn arch-btn-glass">
              Explore Solutions
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Row: Supporting Copy + Compact Explore Product Sequence Card */}
      <div
        className="container-arch"
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '1.5rem',
          marginTop: '2rem',
        }}
      >
        <p
          style={{
            fontSize: 'var(--text-body)',
            fontWeight: 300,
            color: 'rgba(248, 250, 252, 0.92)',
            lineHeight: 1.4,
            letterSpacing: '-0.015em',
            maxWidth: '370px',
            margin: 0,
            textShadow: '0 1px 10px rgba(11, 30, 61, 0.5)',
          }}
        >
          {BRAND.homepageDescription}
        </p>

        <button
          type="button"
          onClick={onExploreFilm}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
            minWidth: 'min(100%, 290px)',
            padding: '1rem 1.2rem',
            borderRadius: '14px',
            border: 'none',
            backgroundColor: 'var(--color-accent)',
            color: 'var(--color-brand-navy-deep)',
            textAlign: 'left',
            transition: 'background-color 0.22s ease, transform 0.22s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--color-accent-bright)';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--color-accent)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <div>
            <span
              className="eyebrow-label"
              style={{ '--dot-color': 'var(--color-brand-navy-deep)', color: 'var(--color-brand-navy-deep)', fontSize: '0.68rem', marginBottom: '0.25rem' } as React.CSSProperties}
            >
              Product Breakdown
            </span>
            <div style={{ fontSize: '0.96rem', fontWeight: 500, letterSpacing: '-0.02em' }}>
              Scroll Solar Architecture
            </div>
          </div>
          <span
            style={{
              width: 34,
              height: 34,
              borderRadius: '8px',
              backgroundColor: 'rgba(11, 30, 61, 0.12)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <ArrowDownRight size={16} />
          </span>
        </button>
      </div>
    </section>
  );
};
