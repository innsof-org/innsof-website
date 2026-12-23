'use client';

/**
 * Magnet, from React Bits (https://reactbits.dev), copyright (c) 2026 David Haz. Used under the licence in
 * LICENSE.md, which must stay in this folder. Changed here: it moves its children instead of wrapping each
 * one, so button rows keep their layout, and it only answers a mouse.
 */

import { type ReactNode, useEffect, useRef } from 'react';

/** How close the mouse has to be, and the furthest a child moves, in pixels. */
const REACH = 48;
const PULL = 6;

/** Children that lean towards the mouse when it is near. The movement is eased in src/styles/motion.css. */
export function Magnet({ className = '', children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const scene = root.closest('section') ?? root;
    const place = (item: HTMLElement, x: number, y: number) => {
      item.style.translate = x || y ? `${x.toFixed(1)}px ${y.toFixed(1)}px` : '';
    };
    const items = () => [...root.children] as HTMLElement[];
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const row = root.getBoundingClientRect();
      for (const item of items()) {
        // From the row and the layout, because the item's own box moves with it.
        const width = item.offsetWidth / 2;
        const height = item.offsetHeight / 2;
        const x = event.clientX - (row.left + item.offsetLeft - root.offsetLeft + width);
        const y = event.clientY - (row.top + item.offsetTop - root.offsetTop + height);
        const near = Math.abs(x) < width + REACH && Math.abs(y) < height + REACH;
        place(item, near ? (x / (width + REACH)) * PULL : 0, near ? (y / (height + REACH)) * PULL : 0);
      }
    };
    const leave = () => {
      for (const item of items()) place(item, 0, 0);
    };
    scene.addEventListener('pointermove', move as EventListener);
    scene.addEventListener('pointerleave', leave);
    return () => {
      scene.removeEventListener('pointermove', move as EventListener);
      scene.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div className={`magnet ${className}`} ref={ref}>
      {children}
    </div>
  );
}
