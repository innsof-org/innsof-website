'use client';

/**
 * MagicBento, from React Bits (https://reactbits.dev), copyright (c) 2026 David Haz. Used under the licence
 * in LICENSE.md, which must stay in this folder. Changed here: it lights our own list items instead of
 * drawing its sample cards, takes its colours from CSS (`--bento-glow`), and leaves out the particles.
 * Its rules are in src/styles/motion.css.
 */

import { type ReactNode, useEffect, useRef } from 'react';
import { useReveal } from './use-reveal';

/** How far from a card its edge starts to light up, in pixels. */
const REACH = 160;

type Card = { item: HTMLElement; near: number; tiltX: number; tiltY: number };

type MagicBentoProps = {
  as?: 'ul' | 'ol';
  className?: string;
  /** Largest lean towards the mouse, in degrees. */
  tilt?: number;
  /** Fade the cards up as they enter the window. Leave off for sticky cards, which overlap. */
  intro?: boolean;
  children: ReactNode;
};

/** Cards whose edges and surface light up around the mouse, and lean a little towards it. */
export function MagicBento({
  as = 'ul',
  className = '',
  tilt = 0,
  intro = false,
  children,
}: MagicBentoProps) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref, { stagger: true, enabled: intro });

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const lean = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : tilt;
    const cards = [...root.children].map(
      (item): Card => ({ item: item as HTMLElement, near: 0, tiltX: 0, tiltY: 0 }),
    );
    const mouse = { x: 0, y: 0, inside: false };
    let frame = 0;
    let last = 0;

    const draw = (now: number) => {
      const follow = 1 - Math.exp(-Math.min(50, Math.max(1, now - last)) / 90);
      last = now;
      let moving = false;
      // Read every place first, then write, so the browser lays the page out once.
      const boxes = cards.map(({ item }) => item.getBoundingClientRect());
      cards.forEach((card, i) => {
        const box = boxes[i];
        if (!box) return;
        const x = mouse.x - box.left;
        const y = mouse.y - box.top;
        const gap = Math.hypot(Math.max(0, -x, x - box.width), Math.max(0, -y, y - box.height));
        const over = mouse.inside && gap === 0;
        const goal = {
          near: mouse.inside ? Math.max(0, 1 - gap / REACH) : 0,
          tiltX: over ? (0.5 - y / box.height) * 2 * lean : 0,
          tiltY: over ? (x / box.width - 0.5) * 2 * lean : 0,
        };
        for (const key of ['near', 'tiltX', 'tiltY'] as const) {
          const left = goal[key] - card[key];
          const done = Math.abs(left) < 0.004;
          card[key] = done ? goal[key] : card[key] + left * follow;
          if (!done) moving = true;
        }
        const { style } = card.item;
        if (goal.near > 0) {
          style.setProperty('--bento-x', `${x.toFixed(1)}px`);
          style.setProperty('--bento-y', `${y.toFixed(1)}px`);
        }
        style.setProperty('--bento-near', card.near.toFixed(3));
        style.transform =
          card.tiltX || card.tiltY
            ? `perspective(1200px) rotateX(${card.tiltX.toFixed(3)}deg) rotateY(${card.tiltY.toFixed(3)}deg)`
            : '';
      });
      frame = moving ? requestAnimationFrame(draw) : 0;
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      mouse.inside = true;
      wake();
    };
    const leave = () => {
      mouse.inside = false;
      wake();
    };
    root.addEventListener('pointermove', move);
    root.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerleave', leave);
    };
  }, [tilt]);

  // One type for both tags, so the ref fits.
  const Tag = as as 'ul';
  return (
    <Tag ref={ref as React.RefObject<HTMLUListElement | null>} className={`bento ${className}`}>
      {children}
    </Tag>
  );
}
