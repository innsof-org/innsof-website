import { useLocale } from 'next-intl';
import type { Localized } from '@/content/types';

/** Heading at the start, ruled rows of name and sentence beside it. */
export function TextRows({
  id,
  title,
  rows,
}: {
  id?: string;
  title: string;
  rows: { title: Localized; text: Localized }[];
}) {
  const locale = useLocale();
  return (
    <section className="services" id={id}>
      <div className="page-container">
        <h2>{title}</h2>
        <ul>
          {rows.map((row) => (
            <li key={row.title.en}>
              <h3>{row.title[locale]}</h3>
              <p>{row.text[locale]}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
