import { useLayoutEffect, useRef } from 'react';

/** Slides table rows to their new place after one is added or removed. Call `remember` just before the change. */
export function useRowMoves(change: unknown) {
  const box = useRef<HTMLDivElement>(null);
  const before = useRef<Map<Element, number>>(undefined);

  const remember = () => {
    before.current = new Map(
      [...(box.current?.querySelectorAll('tbody tr') ?? [])].map((row) => [
        row,
        row.firstElementChild?.getBoundingClientRect().top ?? 0,
      ]),
    );
  };

  useLayoutEffect(() => {
    for (const [row, was] of before.current ?? []) {
      if (!row.isConnected) continue;
      const cells = [...row.children] as HTMLElement[];
      for (const cell of cells) Object.assign(cell.style, { transition: 'none', transform: 'none' });
      const moved = was - (cells[0]?.getBoundingClientRect().top ?? was);
      for (const cell of cells) cell.style.transform = `translateY(${moved}px)`;
      // Reading the position makes the browser start from there. The stylesheet then slides the row home.
      cells[0]?.getBoundingClientRect();
      for (const cell of cells) Object.assign(cell.style, { transition: '', transform: '' });
    }
    before.current = undefined;
  }, [change]);

  return { box, remember };
}
