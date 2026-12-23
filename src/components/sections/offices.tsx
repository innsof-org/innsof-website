import { useLocale, useTranslations } from 'next-intl';
import { AnimatedContent } from '@/components/react-bits/animated-content';
import { site } from '@/config/site';
import { offices } from '@/content/company';

/** `headingLevel` 3 under another heading, 2 when the offices are their own section. */
export function Offices({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const t = useTranslations('closing');
  const locale = useLocale();
  const Title = `h${headingLevel}` as const;
  const Country = headingLevel === 2 ? 'h3' : 'h4';
  return (
    <div className="offices" id="offices">
      <div className="offices-head">
        <Title>{t('offices')}</Title>
        <a href={`mailto:${site.email}`}>
          <bdi dir="ltr">{site.email}</bdi>
        </a>
      </div>
      <AnimatedContent as="ul" stagger>
        {offices.map((office) => (
          <li key={office.phone}>
            <Country>{office.country[locale]}</Country>
            <a className="tabular" href={`tel:${office.phone.replaceAll(' ', '')}`}>
              <bdi dir="ltr">{office.phone}</bdi>
            </a>
            <p>
              <bdi lang="en">{office.address}</bdi>
            </p>
          </li>
        ))}
      </AnimatedContent>
    </div>
  );
}
