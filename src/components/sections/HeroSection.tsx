import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../../data/brand';
import { EyebrowLabel } from '../ui/EyebrowLabel';

interface HeroSectionProps {
  onExploreFilm: () => void;
  onExploreServices: () => void;
  onOpenAssessment: () => void;
  reducedMotion: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreFilm,
  onExploreServices,
  onOpenAssessment,
  reducedMotion,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Autoplay VIDEO A while Hero is visible; pause cleanly when scrolled past to preserve decoder headroom for VIDEO B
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
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingTop: 'clamp(5.5rem, 11vh, 8rem)',
        paddingBottom: 'clamp(1.5rem, 3.2vh, 2.5rem)',
        overflow: 'hidden',
        isolation: 'isolate',
        backgroundColor: '#000000',
      }}
    >
      {/* VIDEO A: Contained Background Product Overview (Autoplay, Muted, Loop, Priority Load) */}
      <video
        ref={videoRef}
        src="/video/econova-hero-bg.mp4"
        poster="/video/hero-poster.jpg"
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
          transition: 'opacity 0.6s var(--ease-expo-out)',
        }}
      />

      {/* Restrained left-edge contrast scrim only — keeps solar product visually dominant */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
          background:
            'linear-gradient(90deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.34) 42%, rgba(0,0,0,0.04) 76%), linear-gradient(180deg, rgba(0,0,0,0.36) 0%, transparent 26%, transparent 74%, rgba(0,0,0,0.65) 100%)',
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
          <div className="hero-reveal" style={{ marginBottom: '1.15rem' }}>
            <EyebrowLabel>{BRAND.tagline}</EyebrowLabel>
          </div>

          <h1
            className="hero-reveal"
            style={{
              fontSize: 'var(--text-hero)',
              fontWeight: 300,
              lineHeight: 1.125,
              letterSpacing: '-0.04em',
              margin: '0 0 1.45rem',
              color: 'var(--color-primary-text)',
            }}
          >
            Powering Progress.
            <br />
            Sustainably.
          </h1>

          <div className="hero-reveal" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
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
          className="hero-reveal"
          style={{
            fontSize: 'var(--text-body)',
            fontWeight: 300,
            color: 'var(--color-primary-text)',
            lineHeight: 1.375,
            letterSpacing: '-0.02em',
            maxWidth: '370px',
            margin: 0,
            textShadow: '0 1px 12px rgba(0, 0, 0, 0.45)',
          }}
        >
          End-to-end solar engineering solutions designed for industries, businesses and a cleaner energy future.
        </p>

        <button
          type="button"
          onClick={onExploreFilm}
          className="hero-reveal"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
            minWidth: 'min(100%, 290px)',
            padding: '1rem 1.2rem',
            borderRadius: '16px',
            border: 'none',
            backgroundColor: 'var(--color-accent)',
            color: '#000000',
            textAlign: 'left',
            transition: 'filter 0.25s ease, transform 0.35s var(--ease-expo-out)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.filter = 'brightness(0.95)';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.filter = 'none';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <div>
            <span
              className="eyebrow-label"
              style={{ '--dot-color': '#000000', color: '#000000', fontSize: '0.68rem', marginBottom: '0.25rem' } as React.CSSProperties}
            >
              Product Breakdown
            </span>
            <div style={{ fontSize: '0.96rem', fontWeight: 400, letterSpacing: '-0.02em' }}>
              Scroll Solar Architecture
            </div>
          </div>
          <span
            style={{
              width: 34,
              height: 34,
              borderRadius: '8px',
              backgroundColor: 'rgba(0, 0, 0, 0.1)',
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
