import { useEffect, useRef, useState } from 'react';

/**
 * Tracks a section's continuous scroll progress (0 -> 1) through the viewport
 * using requestAnimationFrame for smooth 60fps scroll-scrubbed animations.
 */
export function useScrollProgress() {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(0.5);
      return;
    }

    let frameId = null;

    const measure = () => {
      frameId = null;
      const rect = el.getBoundingClientRect();
      const totalTravel = rect.height - window.innerHeight;
      if (totalTravel <= 0) {
        // Element shorter than viewport: track entry from bottom to top
        const raw = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        setProgress(Math.min(1, Math.max(0, raw)));
      } else {
        const raw = -rect.top / totalTravel;
        setProgress(Math.min(1, Math.max(0, raw)));
      }
    };

    const onScroll = () => {
      if (frameId === null) {
        frameId = requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return { ref, progress };
}
