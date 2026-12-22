import { useLocale } from 'next-intl';
import type { Localized } from '@/content/types';

/** Short facts, two across, each under its own line. */
export function FeatureGrid({
  title,
  items,
}: {
  title: string;
  items: { title: Localized; text: Localized }[];
}) {
  const locale = useLocale();
  return (
    <section className="features">
      <div className="page-container">
        <h2>{title}</h2>
        <ul>
          {items.map((item) => (
            <li key={item.title.en}>
              <h3>{item.title[locale]}</h3>
              <p>{item.text[locale]}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
