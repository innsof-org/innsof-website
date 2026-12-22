'use client';

import dynamic from 'next/dynamic';
import { useLocale } from 'next-intl';
import { useEffect, useRef, useState } from 'react';

const Threads = dynamic(() => import('../threads'), { ssr: false });

/** With the slow-down after it, the opening movement ends within the 5 seconds WCAG 2.2.2 allows. */
const OPENING_MS = 3000;

/** How far below the window the closing threads load, so they are drawn before they are seen. */
const NEAR = '600px';

/**
 * Threads in the logo's colours, behind the hero screens or the closing section. In the hero they move
 * briefly at first; after that, and in the closing section, they only move under the cursor.
 */
export function BackgroundThreads({ place }: { place: 'hero' | 'closing' }) {
  const rtl = useLocale() === 'ar';
  const box = useRef<HTMLDivElement>(null);
  const [opening, setOpening] = useState(place === 'hero');
  const [inside, setInside] = useState(false);
  const [colors, setColors] = useState<{ main: string; accent: string }>();

  useEffect(() => {
    const element = box.current;
    const scene = element?.parentElement;
    if (!element || !scene) return;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        near.disconnect();
        const style = getComputedStyle(element);
        setColors({
          main: style.getPropertyValue('--thread'),
          accent: style.getPropertyValue('--thread-accent'),
        });
      },
      { rootMargin: NEAR },
    );
    near.observe(element);
    const timer = setTimeout(() => setOpening(false), OPENING_MS);
    const enter = (event: PointerEvent) => setInside(event.pointerType === 'mouse');
    const leave = () => setInside(false);
    scene.addEventListener('pointerenter', enter);
    scene.addEventListener('pointerleave', leave);
    return () => {
      near.disconnect();
      clearTimeout(timer);
      scene.removeEventListener('pointerenter', enter);
      scene.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div className={`${place}-threads`} ref={box} aria-hidden="true">
      {colors && (
        <Threads
          color={colors.main}
          accentColor={colors.accent}
          lineCount={90}
          thickness={0.6}
          softness={1.3}
          amplitude={1.7}
          distance={0.4}
          waves={1.05}
          speed={0.6}
          split={0.04}
          fray={0.5}
          angle={rtl ? 155 : 25}
          taper={0.45}
          brightness={2}
          enableMouseInteraction
          paused={!opening && !inside}
        />
      )}
    </div>
  );
}
