import { useEffect } from 'react';

export function useReveal(key: string) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (els.length === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('vis'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('vis');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 }
    );

    els.forEach((el) => {
      // Only observe elements not already marked visible
      if (!el.classList.contains('vis')) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [key]);
}
