import { useLocale } from 'next-intl';
import { AnimatedContent } from '@/components/react-bits/animated-content';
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
        <AnimatedContent as="h2">{title}</AnimatedContent>
        <AnimatedContent as="ul" stagger>
          {items.map((item) => (
            <li key={item.title.en}>
              <h3>{item.title[locale]}</h3>
              <p>{item.text[locale]}</p>
            </li>
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}
