'use client';

import { useEffect, useRef, useState } from 'react';

type SectionLinksProps = { label: string; links: { id: string; text: string }[] };

/** Links to the sections of the page. They stay under the header, and a line slides to the one being read. */
export function SectionLinks({ label, links }: SectionLinksProps) {
  const row = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState<string>();
  const ids = links.map((link) => link.id).join(' ');

  useEffect(() => {
    // A section is being read while it crosses a line 30% down the window.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          setCurrent((now) => (isIntersecting ? target.id : now === target.id ? undefined : now));
        }
      },
      { rootMargin: '-30% 0px -70%' },
    );
    for (const id of ids.split(' ')) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [ids]);

  useEffect(() => {
    const box = row.current;
    if (!box || !line.current) return;
    // With no current section the line fades where it is, so it never slides in from nowhere.
    const place = () => {
      const link = box.querySelector('[aria-current]');
      if (!link || !line.current) return;
      const { left, width } = link.getBoundingClientRect();
      const offset = left - box.getBoundingClientRect().left;
      line.current.style.transform = `translateX(${offset}px) scaleX(${width / 100})`;
    };
    if (current) place();
    const observer = new ResizeObserver(place);
    observer.observe(box);
    return () => observer.disconnect();
  }, [current]);

  return (
    <nav className="page-links" aria-label={label}>
      <div className="page-container">
        <div className="page-links-row" ref={row}>
          {links.map((link) => (
            <a key={link.id} href={`#${link.id}`} aria-current={link.id === current ? 'location' : undefined}>
              {link.text}
            </a>
          ))}
          <span className={current ? 'page-links-line is-on' : 'page-links-line'} ref={line} />
        </div>
      </div>
    </nav>
  );
}
