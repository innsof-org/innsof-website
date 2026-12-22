'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';

type Step = { id: string; title: string; text: string; screen: ReactNode };

/** On wide windows one screen stays in place and changes as each step reaches the middle. On small ones every step has its own. */
export function VisitSteps({ steps }: { steps: Step[] }) {
  const [current, setCurrent] = useState(0);
  const [isLive, setIsLive] = useState(false);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = [...(list.current?.children ?? [])];
    const observer = new IntersectionObserver(
      (entries) => {
        setIsLive(true);
        const active = entries.find((entry) => entry.isIntersecting);
        if (active) setCurrent(items.indexOf(active.target));
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    for (const item of items) observer.observe(item);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={isLive ? 'visit is-live' : 'visit'}>
      <ol ref={list}>
        {steps.map((step, i) => (
          <li key={step.id} className={i === current ? 'is-on' : undefined}>
            <h3>{step.title}</h3>
            <p className="lead">{step.text}</p>
            <div className="visit-own" inert>
              {step.screen}
            </div>
          </li>
        ))}
      </ol>
      <div className="visit-stage" aria-hidden="true" inert>
        <div className="visit-screens">
          {steps.map((step, i) => (
            <div key={step.id} className={i === current ? 'visit-screen is-on' : 'visit-screen'}>
              {step.screen}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
