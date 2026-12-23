import { useCallback } from 'react';

export function useSmoothScroll(disabled = false) {
  const scrollTo = useCallback(
    (target: string | HTMLElement | number, offset = 0) => {
      const behavior: ScrollBehavior = disabled ? 'auto' : 'smooth';

      if (typeof target === 'number') {
        window.scrollTo({ top: Math.max(0, target + offset), behavior });
        return;
      }

      const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
      if (!el) return;

      const top = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top: Math.max(0, top), behavior });
    },
    [disabled]
  );

  return { scrollTo };
}
