import React, { useEffect, useRef } from 'react';

interface CursorDotGridProps {
  variant: 'light' | 'dark';
  reducedMotion?: boolean;
}

interface RippleRing {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

export const CursorDotGrid: React.FC<CursorDotGridProps> = ({
  variant,
  reducedMotion = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = false;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Interpolated cursor state
    let targetX = -9999;
    let targetY = -9999;
    let smoothX = -9999;
    let smoothY = -9999;
    let targetInfluence = 0;
    let influence = 0;
    let lastEmitX = -9999;
    let lastEmitY = -9999;
    let scrollPhase = 0;

    const ripples: RippleRing[] = [];
    const SPACING = 26;

    const isMobileViewport = () => window.innerWidth < 768;
    const isTabletViewport = () => window.innerWidth >= 768 && window.innerWidth <= 1024;

    const drawGrid = (timeNow: number) => {
      if (width === 0 || height === 0) return;
      ctx.clearRect(0, 0, width, height);

      const mobile = isMobileViewport();
      const tablet = isTabletViewport();
      const fieldRadius = tablet ? 130 : 195;
      const maxDisp = tablet ? 2.2 : 3.6;

      // Advance ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].radius += 4.2;
        ripples[i].alpha *= 0.945;
        if (ripples[i].alpha < 0.012 || ripples[i].radius > 320) {
          ripples.splice(i, 1);
        }
      }

      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const offsetX = (width - (cols - 1) * SPACING) * 0.5;
      const offsetY = (height - (rows - 1) * SPACING) * 0.5;

      const baseR = variant === 'light' ? 15 : 238;
      const baseG = variant === 'light' ? 23 : 238;
      const baseB = variant === 'light' ? 32 : 238;
      const baseAlpha = variant === 'light' ? 0.13 : 0.11;

      for (let r = 0; r < rows; r++) {
        const gy = offsetY + r * SPACING;
        for (let c = 0; c < cols; c++) {
          const gx = offsetX + c * SPACING;

          let dx = 0;
          let dy = 0;
          let dotAlpha = baseAlpha;
          let dotRadius = 1.05;
          let accentMix = 0;

          if (!reducedMotion && !mobile) {
            // Direct radial cursor field
            if (influence > 0.002) {
              const vx = gx - smoothX;
              const vy = gy - smoothY;
              const distSq = vx * vx + vy * vy;
              if (distSq < fieldRadius * fieldRadius) {
                const dist = Math.sqrt(distSq);
                const norm = 1 - dist / fieldRadius;
                // Smooth cubic falloff
                const falloff = norm * norm * (3 - 2 * norm) * influence;
                // Subtle radial wave ripple inside field
                const wave = Math.sin(dist * 0.045 - timeNow * 0.0055);
                const push = falloff * maxDisp * (0.65 + 0.35 * wave);

                if (dist > 0.5) {
                  dx += (vx / dist) * push;
                  dy += (vy / dist) * push;
                }

                dotAlpha += falloff * (variant === 'light' ? 0.34 : 0.38);
                dotRadius += falloff * 0.55;
                accentMix = Math.max(accentMix, falloff * 0.85);
              }
            }

            // Propagating wave rings from cursor motion
            for (let i = 0; i < ripples.length; i++) {
              const rp = ripples[i];
              const vx = gx - rp.x;
              const vy = gy - rp.y;
              const dist = Math.sqrt(vx * vx + vy * vy);
              const bandDist = Math.abs(dist - rp.radius);
              if (bandDist < 42) {
                const crest = (1 - bandDist / 42) * rp.alpha;
                if (dist > 0.5) {
                  dx += (vx / dist) * crest * 2.4;
                  dy += (vy / dist) * crest * 2.4;
                }
                dotAlpha += crest * 0.24;
                dotRadius += crest * 0.32;
                accentMix = Math.max(accentMix, crest * 0.65);
              }
            }
          } else if (!reducedMotion && mobile) {
            // Subtle scroll-responsive vertical wave drift on mobile
            const waveBand = Math.sin((gy * 0.025) + scrollPhase);
            if (waveBand > 0.35) {
              const lift = (waveBand - 0.35) * 1.5;
              dy += lift * 1.4;
              dotAlpha += lift * 0.1;
            }
          }

          if (accentMix > 0.04) {
            // Subtle blend toward Econova Solar Amber (#f58220) on dark, Cobalt/Amber on light
            const targetR = variant === 'dark' ? 245 : 224;
            const targetG = variant === 'dark' ? 138 : 112;
            const targetB = variant === 'dark' ? 40 : 28;
            const cr = Math.round(baseR + (targetR - baseR) * accentMix);
            const cg = Math.round(baseG + (targetG - baseG) * accentMix);
            const cb = Math.round(baseB + (targetB - baseB) * accentMix);
            ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${Math.min(0.65, dotAlpha).toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(${baseR}, ${baseG}, ${baseB}, ${dotAlpha.toFixed(3)})`;
          }

          ctx.beginPath();
          ctx.arc(gx + dx, gy + dy, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!isVisible) return;

      smoothX += (targetX - smoothX) * 0.14;
      smoothY += (targetY - smoothY) * 0.14;
      influence += (targetInfluence - influence) * (targetInfluence > influence ? 0.14 : 0.065);

      drawGrid(now);

      const needsMore =
        influence > 0.004 ||
        ripples.length > 0 ||
        Math.abs(targetX - smoothX) > 0.6 ||
        Math.abs(targetY - smoothY) > 0.6;

      if (needsMore && !reducedMotion && !isMobileViewport()) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const scheduleFrame = () => {
      if (!rafId && isVisible) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawGrid(performance.now());
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion || isMobileViewport() || !isVisible) return;
      const rect = canvas.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;

      const margin = 120;
      const inside =
        lx >= -margin && lx <= rect.width + margin && ly >= -margin && ly <= rect.height + margin;

      if (inside) {
        if (smoothX < -5000) {
          smoothX = lx;
          smoothY = ly;
        }
        targetX = lx;
        targetY = ly;
        targetInfluence = 1;

        const moveDist = Math.hypot(lx - lastEmitX, ly - lastEmitY);
        if (moveDist > 42 && ripples.length < 5) {
          ripples.push({ x: lx, y: ly, radius: 14, alpha: 0.55 });
          lastEmitX = lx;
          lastEmitY = ly;
        }
        scheduleFrame();
      } else if (targetInfluence > 0) {
        targetInfluence = 0;
        scheduleFrame();
      }
    };

    const onScrollMobile = () => {
      if (reducedMotion || !isMobileViewport() || !isVisible) return;
      scrollPhase = window.scrollY * 0.012;
      drawGrid(performance.now());
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          drawGrid(performance.now());
        } else {
          targetInfluence = 0;
          if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        }
      },
      { threshold: 0.01 }
    );

    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);
    io.observe(canvas);
    resize();

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScrollMobile, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScrollMobile);
    };
  }, [variant, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'block',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
};
