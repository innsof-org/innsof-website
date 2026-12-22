'use client';

import dynamic from 'next/dynamic';
import { useLocale } from 'next-intl';
import { useEffect, useRef, useState } from 'react';

const Threads = dynamic(() => import('../threads'), { ssr: false });

/** With the slow-down after it, the opening movement ends within the 5 seconds WCAG 2.2.2 allows. */
const OPENING_MS = 3000;

/** Threads in the logo's colours behind the hero screens. They move briefly at first, then only under the cursor. */
export function HeroThreads() {
  const rtl = useLocale() === 'ar';
  const box = useRef<HTMLDivElement>(null);
  const [opening, setOpening] = useState(true);
  const [inside, setInside] = useState(false);
  const [colors, setColors] = useState<{ main: string; accent: string }>();

  useEffect(() => {
    const scene = box.current?.parentElement;
    if (box.current) {
      const style = getComputedStyle(box.current);
      setColors({
        main: style.getPropertyValue('--thread'),
        accent: style.getPropertyValue('--thread-accent'),
      });
    }
    const timer = setTimeout(() => setOpening(false), OPENING_MS);
    const enter = (event: PointerEvent) => setInside(event.pointerType === 'mouse');
    const leave = () => setInside(false);
    scene?.addEventListener('pointerenter', enter);
    scene?.addEventListener('pointerleave', leave);
    return () => {
      clearTimeout(timer);
      scene?.removeEventListener('pointerenter', enter);
      scene?.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div className="hero-threads" ref={box} aria-hidden="true">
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
