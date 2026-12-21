import { useEffect, useState } from 'react';

/**
 * Shared Motion Tokens
 * Keeps easing, durations, and stagger choreography consistent across
 * GSAP ScrollTrigger timelines and UI transitions.
 */
export const MOTION = {
  ease: {
    editorial: 'power3.out',
    smooth: 'power2.inOut',
    reveal: 'expo.out',
  },
  duration: {
    fast: 0.45,
    base: 0.8,
    slow: 1.15,
    opening: 1.35,
  },
  stagger: {
    tight: 0.08,
    editorial: 0.14,
    gallery: 0.07,
  },
  scrollStart: 'top 84%',
} as const;

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);

    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  return reduced;
}
