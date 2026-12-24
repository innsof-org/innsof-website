/**
 * SplitText, from React Bits (https://reactbits.dev), copyright (c) 2026 David Haz. Used under the licence in
 * LICENSE.md, which must stay in this folder. Changed here: it is CSS only (src/styles/motion.css), so it
 * starts with the first paint, and it splits by word, because Arabic letters join and cannot be split.
 * `accent` is a phrase from the text that gets its own look. `delay` holds every word back, in ms.
 */
export function SplitText({ text, accent, delay = 0 }: { text: string; accent?: string; delay?: number }) {
  const from = accent ? text.slice(0, text.indexOf(accent)).split(' ').length - 1 : 0;
  const to = accent ? from + accent.split(' ').length : 0;
  return text.split(' ').map((word, i) => (
    <span key={i}>
      {i > 0 && ' '}
      <span className={i >= from && i < to ? 'split-word split-accent' : 'split-word'}>
        <span style={{ animationDelay: `${delay + i * 60}ms` }}>{word}</span>
      </span>
    </span>
  ));
}
