import localFont from 'next/font/local';
import { SplitText } from '@/components/react-bits/split-text';
import { headlineAccents } from '@/content/headline-accents';

/** Newsreader at its display size, one weight, Latin letters only. */
export const newsreader = localFont({
  src: '../fonts/newsreader-display-500-italic.woff2',
  weight: '500',
  style: 'italic',
  variable: '--font-newsreader',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
});

/** The h1 of a main page: it rises word by word, with its key words in the serif italic. */
export function Headline({ text }: { text: string }) {
  return (
    <h1 className={newsreader.variable}>
      <SplitText text={text} accent={headlineAccents[text]} />
    </h1>
  );
}
