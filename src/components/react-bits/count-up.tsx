'use client';

/**
 * CountUp, from React Bits (https://reactbits.dev), copyright (c) 2026 David Haz. Used under the licence in
 * LICENSE.md, which must stay in this folder. Changed here: the real figure is in the page from the start,
 * only figures below the window count, and the space they need is kept so nothing moves beside them.
 */

import { useEffect, useRef } from 'react';

const DURATION_MS = 1200;

/** A figure such as "1000+" that counts up from 0 once, when it enters the window. */
export function CountUp({ figure }: { figure: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    const end = Number.parseInt(figure, 10);
    if (!element || !end || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (element.getBoundingClientRect().top <= innerHeight) return;
    let frame = 0;
    const finish = () => {
      element.textContent = figure;
      element.style.minWidth = '';
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      element.style.minWidth = `${element.offsetWidth}px`;
      const start = performance.now();
      const count = (now: number) => {
        const progress = Math.min(1, Math.max(0, (now - start) / DURATION_MS));
        if (progress === 1) return finish();
        element.textContent = figure.replace(/\d+/, String(Math.round(end * (1 - (1 - progress) ** 4))));
        frame = requestAnimationFrame(count);
      };
      frame = requestAnimationFrame(count);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      finish();
    };
  }, [figure]);

  return (
    <span className="count-up" ref={ref}>
      {figure}
    </span>
  );
}
