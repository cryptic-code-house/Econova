import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EyebrowLabel } from '../ui/EyebrowLabel';

gsap.registerPlugin(ScrollTrigger);

interface VideoStage {
  id: string;
  eyebrow: string;
  shortLabel: string;
  title: string;
  caption: string;
  scrollStart: number;
  scrollEnd: number;
  timeStart: number;
  timeEnd: number;
}

// Stage-weighted mapping aligned directly to the 5.96s VIDEO B visual sequence
const STAGES: VideoStage[] = [
  {
    id: 'complete-panel',
    eyebrow: '01 / Complete Solar Panel',
    shortLabel: '01 · Full Array',
    title: 'Full industrial array geometry.',
    caption: 'Precision-aligned photovoltaic frame and hot-dip structural mounting base.',
    scrollStart: 0.0,
    scrollEnd: 0.2,
    timeStart: 0.0,
    timeEnd: 1.95,
  },
  {
    id: 'pv-cells',
    eyebrow: '02 / Photovoltaic Cells',
    shortLabel: '02 · PV Cells',
    title: 'Monocrystalline cell grid & glass.',
    caption: 'Tight busbar architecture beneath anti-reflective tempered solar glass.',
    scrollStart: 0.2,
    scrollEnd: 0.48,
    timeStart: 1.95,
    timeEnd: 3.35,
  },
  {
    id: 'construction',
    eyebrow: '03 / Panel Construction',
    shortLabel: '03 · Laminate',
    title: 'Multi-layer structural laminate.',
    caption: 'Anodized perimeter framing and sealed encapsulation engineered for weatherproofing.',
    scrollStart: 0.48,
    scrollEnd: 0.6,
    timeStart: 3.35,
    timeEnd: 4.0,
  },
  {
    id: 'exploded-view',
    eyebrow: '04 / Exploded View',
    shortLabel: '04 · Exploded',
    title: 'Laminate & mechanical separation.',
    caption: 'Tempered glass, encapsulant layers, cell matrix, fasteners, and truss assembly.',
    scrollStart: 0.6,
    scrollEnd: 0.78,
    timeStart: 4.0,
    timeEnd: 4.95,
  },
  {
    id: 'internal-details',
    eyebrow: '05 / Internal Details',
    shortLabel: '05 · Internal',
    title: 'Internal electrical architecture.',
    caption: 'DC bus routing, power-conditioning circuitry, and junction protection.',
    scrollStart: 0.78,
    scrollEnd: 0.92,
    timeStart: 4.95,
    timeEnd: 5.85,
  },
  {
    id: 'final-view',
    eyebrow: '06 / Final Product View',
    shortLabel: '06 · Final View',
    title: 'Complete internal & structural clarity.',
    caption: 'Verified component layout before site deployment.',
    scrollStart: 0.92,
    scrollEnd: 1.0,
    timeStart: 5.85,
    timeEnd: 5.93,
  },
];

function mapScrollToVideoTime(progress: number, duration: number): { targetTime: number; stageIdx: number } {
  const p = Math.min(1, Math.max(0, progress));
  const scale = duration / 5.959;
  for (let i = 0; i < STAGES.length; i++) {
    const s = STAGES[i];
    if (p <= s.scrollEnd || i === STAGES.length - 1) {
      const span = Math.max(0.0001, s.scrollEnd - s.scrollStart);
      const local = Math.min(1, Math.max(0, (p - s.scrollStart) / span));
      // Smooth ease-in-out within each stage for deliberate visual pacing
      const eased = local < 0.5 ? 2 * local * local : 1 - Math.pow(-2 * local + 2, 2) / 2;
      const t = (s.timeStart + (s.timeEnd - s.timeStart) * eased) * scale;
      return { targetTime: Math.min(duration - 0.02, Math.max(0.01, t)), stageIdx: i };
    }
  }
  return { targetTime: Math.max(0.01, duration - 0.03), stageIdx: STAGES.length - 1 };
}

interface SolarVideoSectionProps {
  isMobile: boolean;
  reducedMotion: boolean;
  onScrollToY?: (y: number) => void;
}

export const SolarVideoSection: React.FC<SolarVideoSectionProps> = ({
  isMobile,
  reducedMotion,
  onScrollToY,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [activeStage, setActiveStage] = useState(0);

  // Unified scroll-scrubbing on both desktop and mobile (disabled only for reduced-motion)
  const useScrollScrub = !reducedMotion;
  const videoSrc = isMobile ? '/video/econova-solar-reveal-mobile.mp4' : '/video/econova-solar-reveal.mp4';

  // Lazy-load VIDEO B only when user approaches Manifesto / Solar Film (prioritizes VIDEO A on initial load)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadVideo(true);
          io.disconnect();
        }
      },
      { rootMargin: '900px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoadVideo) return;

    const handleLoadedMeta = () => {
      if (video.duration && Number.isFinite(video.duration)) {
        video.pause();
        video.currentTime = 0.01;
      }
    };

    const handleCanPlay = () => setIsReady(true);
    const handleError = () => setHasError(true);

    video.addEventListener('loadedmetadata', handleLoadedMeta);
    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('error', handleError);

    if (video.readyState >= 1) handleLoadedMeta();
    if (video.readyState >= 3) setIsReady(true);

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMeta);
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('error', handleError);
    };
  }, [shouldLoadVideo, videoSrc]);

  // GSAP ScrollTrigger Pin + Single rAF Seek Synchronization (single source of truth for desktop & mobile)
  useEffect(() => {
    const triggerEl = sectionRef.current;
    const pinEl = pinRef.current;
    const video = videoRef.current;
    if (!triggerEl || !pinEl || !video || !useScrollScrub || !shouldLoadVideo) return;

    video.pause();

    let targetProgress = 0;
    let smoothedProgress = 0;
    let isPinActive = false;

    const tickSync = () => {
      if (!isPinActive || !video.duration || !Number.isFinite(video.duration) || video.readyState < 2) {
        return;
      }
      smoothedProgress += (targetProgress - smoothedProgress) * 0.24;
      const { targetTime } = mapScrollToVideoTime(smoothedProgress, video.duration);

      if (!video.seeking && Math.abs(video.currentTime - targetTime) > 0.018) {
        video.currentTime = targetTime;
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, smoothedProgress))})`;
      }
    };

    const onSeeked = () => {
      if (!isPinActive || !video.duration || !Number.isFinite(video.duration)) return;
      const { targetTime } = mapScrollToVideoTime(smoothedProgress, video.duration);
      if (Math.abs(video.currentTime - targetTime) > 0.03) {
        video.currentTime = targetTime;
      }
    };

    video.addEventListener('seeked', onSeeked);
    gsap.ticker.add(tickSync);

    const ctx = gsap.context(() => {
      scrollTriggerRef.current = ScrollTrigger.create({
        trigger: triggerEl,
        pin: pinEl,
        pinSpacing: true,
        anticipatePin: 1,
        start: 'top top',
        end: isMobile ? '+=200%' : '+=320%',
        scrub: 0.4,
        onEnter: (self) => {
          isPinActive = true;
          video.pause();
          targetProgress = self.progress;
          smoothedProgress = self.progress;
          if (video.duration && Number.isFinite(video.duration) && video.readyState >= 2) {
            const { targetTime } = mapScrollToVideoTime(self.progress, video.duration);
            video.currentTime = targetTime;
          }
        },
        onLeave: () => {
          isPinActive = false;
          targetProgress = 1;
          smoothedProgress = 1;
          if (video.duration && Number.isFinite(video.duration)) {
            video.currentTime = Math.max(0.01, video.duration - 0.04);
          }
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = 'scaleX(1)';
          }
          setActiveStage(STAGES.length - 1);
        },
        onEnterBack: (self) => {
          isPinActive = true;
          video.pause();
          targetProgress = self.progress;
          smoothedProgress = self.progress;
          if (video.duration && Number.isFinite(video.duration) && video.readyState >= 2) {
            const { targetTime, stageIdx } = mapScrollToVideoTime(self.progress, video.duration);
            video.currentTime = targetTime;
            setActiveStage(stageIdx);
          }
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, self.progress))})`;
          }
        },
        onLeaveBack: () => {
          isPinActive = false;
          targetProgress = 0;
          smoothedProgress = 0;
          if (video.readyState >= 1) {
            video.currentTime = 0.01;
          }
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = 'scaleX(0)';
          }
          setActiveStage(0);
        },
        onUpdate: (self) => {
          targetProgress = self.progress;
          const { stageIdx } = mapScrollToVideoTime(self.progress, 5.959);
          setActiveStage((prev) => (prev === stageIdx ? prev : stageIdx));
        },
      });
    }, triggerEl);

    return () => {
      scrollTriggerRef.current = null;
      ctx.revert();
      gsap.ticker.remove(tickSync);
      video.removeEventListener('seeked', onSeeked);
    };
  }, [useScrollScrub, shouldLoadVideo, isMobile]);

  // Stage selection moves the scroll position through the same ScrollTrigger progress system
  const jumpToStage = (idx: number) => {
    const st = scrollTriggerRef.current;
    if (st && useScrollScrub) {
      const midProgress =
        idx === 0
          ? 0.02
          : idx === STAGES.length - 1
            ? 0.98
            : (STAGES[idx].scrollStart + STAGES[idx].scrollEnd) / 2;
      const targetY = st.start + (st.end - st.start) * midProgress;
      if (onScrollToY) {
        onScrollToY(targetY);
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
      return;
    }

    // Reduced-motion fallback (no ScrollTrigger active)
    setActiveStage(idx);
    const video = videoRef.current;
    if (video && video.duration && Number.isFinite(video.duration)) {
      video.pause();
      const midTime = ((STAGES[idx].timeStart + STAGES[idx].timeEnd) / 2) * (video.duration / 5.959);
      video.currentTime = Math.min(video.duration - 0.03, Math.max(0.01, midTime));
    }
  };

  const currentStage = STAGES[activeStage];

  return (
    <section
      id="solar-film"
      ref={sectionRef}
      data-nav-surface="light"
      style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: 'var(--color-surface-subtle)',
        isolation: 'isolate',
        overflow: 'hidden',
      }}
    >
      {/* Pinned Viewport Container (controlled solely by GSAP pin: true, pinSpacing: true) */}
      <div
        ref={pinRef}
        style={{
          position: 'relative',
          width: '100%',
          height: useScrollScrub ? '100dvh' : 'auto',
          minHeight: useScrollScrub ? '100svh' : undefined,
          overflow: 'hidden',
          backgroundColor: 'var(--color-surface-subtle)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          paddingTop: useScrollScrub && isMobile ? 'calc(env(safe-area-inset-top, 0px) + 4.25rem)' : useScrollScrub ? 0 : '3.5rem',
          paddingBottom: useScrollScrub && isMobile ? 'calc(env(safe-area-inset-bottom, 0px) + 0.85rem)' : useScrollScrub ? 0 : '3.5rem',
        }}
      >
        {/* Mobile Top Stage Copy (renders above video in dedicated mobile layout) */}
        {isMobile && useScrollScrub && (
          <div className="container-arch" style={{ position: 'relative', zIndex: 2, flexShrink: 0, color: 'var(--color-brand-navy)' }}>
            <div style={{ marginBottom: '0.28rem' }}>
              <EyebrowLabel dotColor="var(--color-amber)">{currentStage.eyebrow}</EyebrowLabel>
            </div>
            <h2
              style={{
                fontSize: 'clamp(1.22rem, 5.2vw, 1.55rem)',
                fontWeight: 400,
                lineHeight: 1.15,
                letterSpacing: '-0.03em',
                margin: '0 0 0.25rem',
                color: 'var(--color-brand-navy)',
              }}
            >
              {currentStage.title}
            </h2>
            <p
              style={{
                margin: 0,
                fontSize: '0.84rem',
                fontWeight: 400,
                color: 'var(--color-secondary-text)',
                lineHeight: 1.36,
                letterSpacing: '-0.015em',
              }}
            >
              {currentStage.caption}
            </p>
          </div>
        )}

        {/* Video Layer */}
        <div
          style={{
            position: !isMobile && useScrollScrub ? 'absolute' : 'relative',
            inset: !isMobile && useScrollScrub ? 0 : undefined,
            width: '100%',
            aspectRatio: !isMobile && useScrollScrub ? undefined : '16 / 9',
            maxHeight: isMobile && useScrollScrub ? '40dvh' : undefined,
            marginBlock: isMobile && useScrollScrub ? 'auto' : undefined,
            backgroundColor: 'var(--color-surface-subtle)',
            overflow: 'hidden',
            flexShrink: 0,
          }}
        >
          {!hasError ? (
            <video
              key={videoSrc}
              ref={videoRef}
              src={shouldLoadVideo ? videoSrc : undefined}
              poster="/video/reveal-poster.jpg"
              muted
              playsInline
              preload={shouldLoadVideo ? 'auto' : 'none'}
              aria-label="Scroll-controlled solar panel construction and exploded electrical animation"
              style={{
                width: '100%',
                height: '100%',
                objectFit: !isMobile && useScrollScrub ? 'cover' : 'contain',
                objectPosition: 'center center',
                display: 'block',
                opacity: isReady || !shouldLoadVideo ? 1 : 0.96,
              }}
            />
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-navy)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
              }}
            >
              Solar hardware presentation unavailable.
            </div>
          )}

          {/* Ultra-light sky edge softeners only — desktop full-bleed */}
          {!isMobile && useScrollScrub && (
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                background:
                  'linear-gradient(180deg, rgba(248, 249, 250, 0.52) 0%, transparent 24%, transparent 82%, rgba(20, 40, 63, 0.22) 100%)',
              }}
            />
          )}
        </div>

        {/* Desktop Minimal Editorial Overlay with Restrained Integrated Contrast Scrim */}
        {!isMobile && useScrollScrub ? (
          <div
            className="container-arch"
            style={{
              position: 'relative',
              zIndex: 2,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              paddingTop: 'clamp(4.25rem, 7.5vh, 5.5rem)',
              paddingBottom: 'clamp(1.25rem, 2.5vh, 2rem)',
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                maxWidth: '410px',
                padding: '0.95rem 1.2rem',
                borderRadius: '10px',
                background: 'rgba(20, 40, 63, 0.88)',
                backdropFilter: 'blur(12px) saturate(140%)',
                WebkitBackdropFilter: 'blur(12px) saturate(140%)',
                boxShadow: 'inset 0 1px 0 rgba(248, 249, 250, 0.16), 0 8px 28px rgba(20, 40, 63, 0.22)',
                color: 'var(--color-on-dark-text)',
              }}
            >
              <div style={{ marginBottom: '0.4rem' }}>
                <EyebrowLabel dotColor="var(--color-amber)">{currentStage.eyebrow}</EyebrowLabel>
              </div>
              <h2
                style={{
                  fontSize: 'var(--text-h3)',
                  fontWeight: 400,
                  lineHeight: 1.18,
                  letterSpacing: '-0.03em',
                  margin: '0 0 0.35rem',
                  color: 'var(--color-on-dark-text)',
                }}
              >
                {currentStage.title}
              </h2>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.86rem',
                  fontWeight: 300,
                  lineHeight: 1.4,
                  letterSpacing: '-0.015em',
                  color: 'rgba(248, 249, 250, 0.88)',
                }}
              >
                {currentStage.caption}
              </p>
            </div>

            {/* Minimal Bottom Hairline Progress & Stage Indicator */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                maxWidth: '380px',
                padding: '0.65rem 0.95rem',
                borderRadius: '8px',
                backgroundColor: 'rgba(20, 40, 63, 0.86)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                boxShadow: 'inset 0 1px 0 rgba(248, 249, 250, 0.14)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  color: 'var(--color-on-dark-text)',
                  letterSpacing: '0.04em',
                }}
              >
                <span>SCROLL TO EXPLORE PANEL</span>
                <span>0{activeStage + 1} / 0{STAGES.length}</span>
              </div>
              <div
                style={{
                  width: '100%',
                  height: '2px',
                  backgroundColor: 'rgba(255, 255, 255, 0.22)',
                  overflow: 'hidden',
                }}
              >
                <div
                  ref={progressBarRef}
                  style={{
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'var(--color-accent)',
                    transformOrigin: 'left center',
                    transform: 'scaleX(0)',
                  }}
                />
              </div>
            </div>
          </div>
        ) : isMobile && useScrollScrub ? (
          /* Mobile Bottom Controls: Progress Bar + Touch-Friendly 2x3 Stage Selector */
          <div className="container-arch" style={{ position: 'relative', zIndex: 2, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.66rem',
                  color: 'var(--color-brand-navy)',
                  letterSpacing: '0.04em',
                }}
              >
                <span>SCROLL OR TAP STAGE</span>
                <span>0{activeStage + 1} / 0{STAGES.length}</span>
              </div>
              <div
                style={{
                  width: '100%',
                  height: '3px',
                  borderRadius: '2px',
                  backgroundColor: 'var(--color-border)',
                  overflow: 'hidden',
                }}
              >
                <div
                  ref={progressBarRef}
                  style={{
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'var(--color-accent)',
                    transformOrigin: 'left center',
                    transform: 'scaleX(0)',
                  }}
                />
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '0.4rem',
              }}
            >
              {STAGES.map((st, idx) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => jumpToStage(idx)}
                  aria-pressed={activeStage === idx}
                  style={{
                    minHeight: '38px',
                    padding: '0.4rem 0.55rem',
                    borderRadius: '6px',
                    border: '1px solid',
                    borderColor: activeStage === idx ? 'var(--color-navy)' : 'var(--color-border-strong)',
                    backgroundColor: activeStage === idx ? 'var(--color-navy)' : 'var(--color-surface-elevated)',
                    color: activeStage === idx ? 'var(--color-amber)' : 'var(--color-navy)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.66rem',
                    fontWeight: activeStage === idx ? 500 : 400,
                    textAlign: 'left',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    transition: 'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease',
                  }}
                >
                  {st.shortLabel}
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Reduced-Motion Clean Chapter Stepper Fallback */
          <div className="container-arch" style={{ paddingTop: '1.35rem', color: 'var(--color-brand-navy)' }}>
            <div style={{ marginBottom: '0.45rem' }}>
              <EyebrowLabel dotColor="var(--color-amber)">{currentStage.eyebrow}</EyebrowLabel>
            </div>
            <h2
              style={{
                fontSize: 'var(--text-h2-compact)',
                fontWeight: 300,
                lineHeight: 1.16,
                letterSpacing: '-0.03em',
                margin: '0 0 0.5rem',
                color: 'var(--color-brand-navy)',
              }}
            >
              {currentStage.title}
            </h2>
            <p
              style={{
                margin: '0 0 1.1rem',
                fontSize: 'var(--text-body)',
                color: 'var(--color-secondary-text)',
                lineHeight: 1.42,
              }}
            >
              {currentStage.caption}
            </p>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              {STAGES.map((st, idx) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => jumpToStage(idx)}
                  aria-pressed={activeStage === idx}
                  style={{
                    minHeight: '38px',
                    padding: '0.45rem 0.75rem',
                    borderRadius: '6px',
                    border: '1px solid',
                    borderColor: activeStage === idx ? 'var(--color-navy)' : 'var(--color-border-strong)',
                    backgroundColor: activeStage === idx ? 'var(--color-navy)' : 'var(--color-surface-elevated)',
                    color: activeStage === idx ? 'var(--color-amber)' : 'var(--color-navy)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                  }}
                >
                  {st.shortLabel}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
