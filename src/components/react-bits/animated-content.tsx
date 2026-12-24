'use client';

/**
 * AnimatedContent, from React Bits (https://reactbits.dev), copyright (c) 2026 David Haz. Used under the
 * licence in LICENSE.md, which must stay in this folder. Changed here: it uses the browser's own animations
 * instead of GSAP, renders any tag so lists stay lists, and never hides what is already on screen.
 */

import { type ReactNode, useRef } from 'react';
import { type Reveal, useReveal } from './use-reveal';

type AnimatedContentProps = Reveal & {
  as?: 'div' | 'ul' | 'ol' | 'h2' | 'h3' | 'figure';
  className?: string;
  children: ReactNode;
};

export function AnimatedContent({ as = 'div', className, children, ...reveal }: AnimatedContentProps) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref, reveal);
  // One type for every tag, so the ref fits.
  const Tag = as as 'div';
  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement | null>} className={className}>
      {children}
    </Tag>
  );
}
