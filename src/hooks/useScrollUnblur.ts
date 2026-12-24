import { useEffect } from 'react';

/**
 * Smoothly unblurs `.scroll-unblur` elements as they scroll into the reading zone.
 * Uses a single rAF-throttled scroll listener and MutationObserver for lazy sections.
 */
export function useScrollUnblur(reducedMotion: boolean) {
  useEffect(() => {
    const update = () => {
      const elements = document.querySelectorAll<HTMLElement>('.scroll-unblur');
      if (reducedMotion) {
        elements.forEach((el) => el.style.setProperty('--unblur', '1'));
        return;
      }

      const vh = window.innerHeight || 800;
      const startY = vh * 0.96;
      const endY = vh * 0.62;
      const span = Math.max(1, startY - endY);

      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const raw = (startY - rect.top) / span;
        const clamped = Math.max(0, Math.min(1, raw));
        const eased = clamped * clamped * (3 - 2 * clamped);
        el.style.setProperty('--unblur', eased.toFixed(3));
      });
    };

    let rafId = 0;
    const schedule = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          update();
        });
      }
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    const observer = new MutationObserver(schedule);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer.disconnect();
    };
  }, [reducedMotion]);
}
