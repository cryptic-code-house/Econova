import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EyebrowLabel } from '../ui/EyebrowLabel';

gsap.registerPlugin(ScrollTrigger);

interface VideoStage {
  id: string;
  eyebrow: string;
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
}

export const SolarVideoSection: React.FC<SolarVideoSectionProps> = ({
  isMobile,
  reducedMotion,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [activeStage, setActiveStage] = useState(0);

  const useScrollScrub = !isMobile && !reducedMotion;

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
  }, [shouldLoadVideo]);

  // GSAP ScrollTrigger Pin + Single rAF Seek Synchronization (zero React state updates per scroll frame)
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
      ScrollTrigger.create({
        trigger: triggerEl,
        pin: pinEl,
        pinSpacing: true,
        anticipatePin: 1,
        start: 'top top',
        end: '+=320%',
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
      ctx.revert();
      gsap.ticker.remove(tickSync);
      video.removeEventListener('seeked', onSeeked);
    };
  }, [useScrollScrub, shouldLoadVideo]);

  const jumpToStage = (idx: number) => {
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
        backgroundColor: '#d9dfe4',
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
          height: useScrollScrub ? '100vh' : 'auto',
          overflow: 'hidden',
          backgroundColor: '#d9dfe4',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          paddingBlock: useScrollScrub ? 0 : '3.5rem',
        }}
      >
        {/* Video Layer */}
        <div
          style={{
            position: useScrollScrub ? 'absolute' : 'relative',
            inset: useScrollScrub ? 0 : undefined,
            width: '100%',
            aspectRatio: useScrollScrub ? undefined : '16 / 9',
            backgroundColor: '#d9dfe4',
            overflow: 'hidden',
          }}
        >
          {!hasError ? (
            <video
              ref={videoRef}
              src={shouldLoadVideo ? '/video/econova-solar-reveal.mp4' : undefined}
              poster="/video/reveal-poster.jpg"
              muted
              playsInline
              preload={shouldLoadVideo ? 'auto' : 'none'}
              aria-label="Scroll-controlled solar panel construction and exploded electrical animation"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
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
                color: '#000000',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
              }}
            >
              Solar hardware presentation unavailable.
            </div>
          )}

          {/* Ultra-light sky edge softeners only — zero dark slabs covering the solar panel */}
          {useScrollScrub && (
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                background:
                  'linear-gradient(180deg, rgba(220,226,232,0.52) 0%, transparent 24%, transparent 82%, rgba(0,0,0,0.22) 100%)',
              }}
            />
          )}
        </div>

          {/* Desktop Minimal Editorial Overlay with Restrained Integrated Contrast Scrim */}
        {useScrollScrub ? (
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
                padding: '0.9rem 1.15rem',
                borderRadius: '10px',
                background: 'linear-gradient(180deg, rgba(8, 10, 14, 0.58) 0%, rgba(8, 10, 14, 0.44) 100%)',
                backdropFilter: 'blur(12px) saturate(140%)',
                WebkitBackdropFilter: 'blur(12px) saturate(140%)',
                boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 8px 28px rgba(0, 0, 0, 0.16)',
                color: '#F8FAFC',
              }}
            >
              <div style={{ marginBottom: '0.4rem' }}>
                <EyebrowLabel dotColor="#f58220">{currentStage.eyebrow}</EyebrowLabel>
              </div>
              <h2
                style={{
                  fontSize: 'var(--text-h3)',
                  fontWeight: 400,
                  lineHeight: 1.18,
                  letterSpacing: '-0.03em',
                  margin: '0 0 0.35rem',
                  color: '#F8FAFC',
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
                  color: 'rgba(241, 245, 249, 0.88)',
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
                padding: '0.6rem 0.9rem',
                borderRadius: '8px',
                backgroundColor: 'rgba(8, 10, 14, 0.52)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.1)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  color: '#F8FAFC',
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
        ) : (
          /* Mobile / Reduced-Motion Clean Chapter Stepper Fallback (zero heavy scrubbing) */
          <div className="container-arch" style={{ paddingTop: '1.35rem', color: '#000000' }}>
            <div style={{ marginBottom: '0.45rem' }}>
              <EyebrowLabel dotColor="#f58220">{currentStage.eyebrow}</EyebrowLabel>
            </div>
            <h2
              style={{
                fontSize: 'var(--text-h2-compact)',
                fontWeight: 300,
                lineHeight: 1.16,
                letterSpacing: '-0.03em',
                margin: '0 0 0.5rem',
                color: '#000000',
              }}
            >
              {currentStage.title}
            </h2>
            <p
              style={{
                margin: '0 0 1.1rem',
                fontSize: 'var(--text-body)',
                color: '#202020',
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
                  style={{
                    padding: '0.42rem 0.72rem',
                    borderRadius: '4px',
                    border: '1px solid',
                    borderColor: activeStage === idx ? '#000000' : 'rgba(0,0,0,0.22)',
                    backgroundColor: activeStage === idx ? '#000000' : 'transparent',
                    color: activeStage === idx ? 'var(--color-accent)' : '#000000',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                  }}
                >
                  {`0${idx + 1} · ${st.eyebrow.split('/ ')[1]}`}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
