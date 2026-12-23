import { useLocale } from 'next-intl';
import { AnimatedContent } from '@/components/react-bits/animated-content';
import type { Localized } from '@/content/types';
import { Link } from '@/i18n/routing';

/** Heading at the start, ruled rows of name and sentence beside it. */
type TextRowsProps = {
  id?: string;
  title: string;
  rows: { title: Localized; text: Localized; href?: string }[];
};

export function TextRows({ id, title, rows }: TextRowsProps) {
  const locale = useLocale();
  return (
    <section className="services" id={id}>
      <div className="page-container">
        <AnimatedContent as="h2">{title}</AnimatedContent>
        <AnimatedContent as="ul" stagger>
          {rows.map((row) => (
            <li key={row.title.en}>
              <h3>{row.href ? <Link href={row.href}>{row.title[locale]}</Link> : row.title[locale]}</h3>
              <p>{row.text[locale]}</p>
            </li>
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}
