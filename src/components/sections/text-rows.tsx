import { useLocale } from 'next-intl';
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
        <h2>{title}</h2>
        <ul>
          {rows.map((row) => (
            <li key={row.title.en}>
              <h3>{row.href ? <Link href={row.href}>{row.title[locale]}</Link> : row.title[locale]}</h3>
              <p>{row.text[locale]}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
