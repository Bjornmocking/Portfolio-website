import { useEffect } from 'react';
import type { RefObject } from 'react';

/**
 * Plays an entrance once, when the element scrolls into view. It only sets `data-<name>` ("pending", then
 * "shown"); CSS does the rest. The prerendered HTML shows the final state: nothing is armed before
 * hydration, for elements that start on or above the screen, or under prefers-reduced-motion.
 */
export function useReveal(
  ref: RefObject<HTMLElement | null>,
  name: 'reveal' | 'ring' | 'count',
  { threshold, rootMargin }: { threshold?: number; rootMargin?: string } = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.dataset[name] = 'pending';
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset[name] = 'shown';
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset[name];
    };
  }, [ref, name, threshold, rootMargin]);
}
