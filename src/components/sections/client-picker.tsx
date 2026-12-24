'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { type MouseEvent, type ReactNode, useRef, useState } from 'react';
import type { Client } from '@/content/clients';
import { isPointer } from '@/lib/pointer';
import { ClientUse } from './client-use';

/** A carousel that only the visitor moves: by arrow, by logo or by swiping. */
export function ClientPicker({ clients, children }: { clients: Client[]; children: ReactNode }) {
  const t = useTranslations('testimonial');
  const [current, setCurrent] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const settled = useRef<ReturnType<typeof setTimeout>>(undefined);

  /** Where an arrow or logo is taking the track, until it gets there or the visitor takes over. */
  const goal = useRef<number | null>(null);

  function show(index: number, event: MouseEvent) {
    const next = (index + clients.length) % clients.length;
    const box = track.current;
    setCurrent(next);
    goal.current = next;
    // Slides run the other way in Arabic, where scroll positions are negative.
    const way = box && getComputedStyle(box).direction === 'rtl' ? -1 : 1;
    box?.scrollTo({
      left: way * next * box.clientWidth,
      behavior: isPointer(event) ? 'auto' : 'instant',
    });
  }

  const step = (by: number, event: MouseEvent) => show((goal.current ?? current) + by, event);
  const release = () => {
    goal.current = null;
  };

  /** Mark the client the track came to rest on. */
  function settle(late = false) {
    const box = track.current;
    if (!box) return;
    const at = Math.round(Math.abs(box.scrollLeft) / box.clientWidth);
    // A slow device can pause halfway, so give the slide a little longer before taking this as its end.
    if (!late && goal.current !== null && goal.current !== at) {
      settled.current = setTimeout(() => settle(true), 600);
      return;
    }
    goal.current = null;
    setCurrent(at);
  }

  function onScroll() {
    clearTimeout(settled.current);
    settled.current = setTimeout(settle, 120);
  }

  return (
    <div className="testimonial client-words">
      <section className="client-carousel" aria-roledescription="carousel" aria-label={t('choose')}>
        {/* biome-ignore lint/a11y/noStaticElementInteractions: these only notice that the visitor took over */}
        <div
          className="client-track"
          ref={track}
          onScroll={onScroll}
          onPointerDown={release}
          onWheel={release}
          onKeyDown={release}
          // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling area must be reachable by keyboard
          tabIndex={0}
        >
          {clients.map((client, i) => (
            <figure key={client.name} inert={i !== current}>
              <blockquote lang="en" dir="ltr">
                “{client.text}”
              </blockquote>
              <figcaption>
                <b lang="en">{client.name}</b>
                <span>
                  <ClientUse client={client} />
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="client-controls">
          <div className="client-logos">
            {clients.map((client, i) => (
              <button
                key={client.name}
                type="button"
                aria-pressed={i === current}
                onClick={(event) => show(i, event)}
              >
                <Image src={client.logo} alt={client.name} width={366} height={440} sizes="112px" />
              </button>
            ))}
          </div>
          <div className="client-arrows">
            <button type="button" aria-label={t('previous')} onClick={(event) => step(-1, event)}>
              <ArrowLeft className="icon" aria-hidden="true" />
            </button>
            <button type="button" aria-label={t('next')} onClick={(event) => step(1, event)}>
              <ArrowRight className="icon" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
      {children}
    </div>
  );
}
