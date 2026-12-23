/**
 * SplitText, from React Bits (https://reactbits.dev), copyright (c) 2026 David Haz. Used under the licence in
 * LICENSE.md, which must stay in this folder. Changed here: it is CSS only (src/styles/motion.css), so it
 * starts with the first paint, and it splits by word, because Arabic letters join and cannot be split.
 */
export function SplitText({ text }: { text: string }) {
  return text.split(' ').map((word, i) => (
    <span key={i}>
      {i > 0 && ' '}
      <span className="split-word">
        <span style={{ animationDelay: `${i * 60}ms` }}>{word}</span>
      </span>
    </span>
  ));
}
