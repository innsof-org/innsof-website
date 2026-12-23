'use client';

import { type RefObject, useEffect } from 'react';

/** `--ease-out` in src/styles/globals.css. Scripted animations cannot read a CSS variable. */
const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';
const STAGGER_MS = 80;

export type Reveal = {
  /** How far each item rises, in pixels. */
  distance?: number;
  duration?: number;
  /** Bring in the children one after another, instead of the whole element. */
  stagger?: boolean;
  enabled?: boolean;
};

/**
 * Fades an element up as it enters the window, once. Only what starts below the window is ever hidden, and
 * only by this script, so nothing on screen blinks and the page is complete without JavaScript.
 */
export function useReveal(
  ref: RefObject<HTMLElement | null>,
  { distance = 40, duration = 800, stagger = false, enabled = true }: Reveal = {},
) {
  useEffect(() => {
    const root = ref.current;
    if (!enabled || !root || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = (stagger ? [...root.children] : [root]).filter(
      (item): item is HTMLElement =>
        item instanceof HTMLElement && item.getBoundingClientRect().top > innerHeight,
    );
    const show = (item: HTMLElement) => {
      item.style.opacity = '';
      observer.unobserve(item);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          const item = target as HTMLElement;
          if (!isIntersecting) continue;
          show(item);
          // Passed in one jump, for example with the End key: nobody would see it move.
          if (boundingClientRect.bottom < 0) continue;
          item.animate([{ opacity: 0, transform: `translateY(${distance}px)` }, {}], {
            duration,
            delay: STAGGER_MS * order++,
            easing: EASE_OUT,
            fill: 'backwards',
          });
        }
      },
      // The large top margin counts everything above the window as reached, however fast the visitor got past it.
      { rootMargin: '1000000px 0px -8% 0px' },
    );
    const showAll = () => targets.forEach(show);
    for (const item of targets) {
      item.style.opacity = '0';
      observer.observe(item);
    }
    addEventListener('beforeprint', showAll);
    return () => {
      removeEventListener('beforeprint', showAll);
      showAll();
      observer.disconnect();
    };
  }, [ref, distance, duration, stagger, enabled]);
}
