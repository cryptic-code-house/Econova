import React, { useEffect, useRef } from 'react';

interface SolarFluxShaderProps {
  reducedMotion: boolean;
}

export const SolarFluxShader: React.FC<SolarFluxShaderProps> = ({ reducedMotion }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let time = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: MouseEvent) => {
      pointerX = e.clientX / Math.max(1, window.innerWidth);
      pointerY = e.clientY / Math.max(1, window.innerHeight);
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      // Deep Obsidian + Cobalt radial atmosphere
      const bg = ctx.createRadialGradient(
        w * (0.25 + pointerX * 0.15),
        h * (0.75 - pointerY * 0.12),
        10,
        w * 0.45,
        h * 0.6,
        Math.max(w, h) * 0.85
      );
      bg.addColorStop(0, 'rgba(245, 130, 32, 0.28)');
      bg.addColorStop(0.35, 'rgba(31, 62, 122, 0.22)');
      bg.addColorStop(1, 'rgba(5, 7, 11, 1)');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Sweeping golden-orange photon displacement arcs (ON.energy light-streak homage)
      const curves = 18;
      for (let i = 0; i < curves; i++) {
        const norm = i / curves;
        ctx.beginPath();
        ctx.lineWidth = 1.1 + Math.sin(norm * Math.PI) * 2.2;
        const alpha = 0.08 + Math.sin(norm * Math.PI) * 0.34;
        ctx.strokeStyle =
          i % 4 === 0
            ? `rgba(59, 111, 216, ${alpha * 0.85})`
            : `rgba(245, 130, 32, ${alpha})`;

        for (let x = 0; x <= w; x += 18) {
          const nx = x / Math.max(1, w);
          const wave1 = Math.sin(nx * 3.4 + time * 0.9 + norm * 2.1) * (42 + norm * 36);
          const wave2 = Math.cos(nx * 6.2 - time * 0.55 + pointerX * 2.2) * 18;
          const arcLift = Math.pow(1 - nx, 1.6) * h * 0.42;
          const y = h * 0.78 - arcLift * 0.4 + (norm - 0.5) * h * 0.45 + wave1 + wave2;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      if (!reducedMotion) {
        time += 0.014;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, [reducedMotion]);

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
      }}
    />
  );
};
