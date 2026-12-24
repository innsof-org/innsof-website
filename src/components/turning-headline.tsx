import type { CSSProperties } from 'react';
import { newsreader } from '@/components/headline';
import { SplitText } from '@/components/react-bits/split-text';

/** How long after one word starts the next one does: a quarter of a round, which motion.css sets. In ms. */
const step = 2000;
const first = 120;

type TurningHeadlineProps = {
  /** The whole headline. It is what search engines, screen readers and a page without motion get. */
  text: string;
  /** The part of `text` that gives way to `words`, one after another, round and round. */
  phrase: string;
  /** The first part of `phrase`, which fits one line at every size. The rest of the headline follows on the next line. */
  line: string;
  /** There must be four: the round in motion.css is timed for four. */
  words: string[];
  /** Sets the phrase in the serif italic. English only: Arabic has no italics. */
  accent: boolean;
};

/**
 * Home's h1: one line of it names, one after another, who Innsof works for, and starts again. Each part has a
 * line of its own, so nothing else moves. Without motion, the headline itself shows.
 */
export function TurningHeadline({ text, phrase, line, words, accent }: TurningHeadlineProps) {
  const start = text.slice(0, text.indexOf(phrase)).trim();
  const lastLine = text.slice(text.indexOf(line) + line.length).trim();
  const afterPhrase = text.slice(text.indexOf(phrase) + phrase.length).trim();
  const restOfPhrase = phrase.slice(line.length).trim();
  return (
    <h1 className={newsreader.variable}>
      <SplitText text={start} />{' '}
      <span className={accent ? 'turn is-accent' : 'turn'}>
        {words.map((word, i) => (
          <span
            key={word}
            className="turn-word"
            aria-hidden="true"
            data-word={word}
            style={{ '--turn-delay': `${first + i * step}ms` } as CSSProperties}
          />
        ))}
        <span className="turn-last">
          <SplitText text={line} accent={accent ? line : undefined} />
        </span>
      </span>
      {lastLine && (
        <>
          {' '}
          <span className="turn">
            {afterPhrase && <span className="turn-word is-held" aria-hidden="true" data-word={afterPhrase} />}
            <span className="turn-last">
              <SplitText text={lastLine} accent={accent ? restOfPhrase : undefined} />
            </span>
          </span>
        </>
      )}
    </h1>
  );
}
