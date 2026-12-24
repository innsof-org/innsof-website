import { useLocale, useTranslations } from 'next-intl';
import { AnimatedContent } from '@/components/react-bits/animated-content';
import { values } from '@/content/about';
import { specialties } from '@/content/home';

/** What Innsof is good at, in words, then the five values it works by. No product screens: this is about the company. */
export function Specialties() {
  const t = useTranslations();
  const locale = useLocale();
  return (
    <section className="features" id="specialties">
      <div className="page-container">
        <AnimatedContent as="h2">{t('home.specialties')}</AnimatedContent>
        <AnimatedContent as="ul" className="specialties" stagger>
          {specialties.map(({ title, text }) => (
            <li key={title.en}>
              <h3>{title[locale]}</h3>
              <p>{text[locale]}</p>
            </li>
          ))}
        </AnimatedContent>
        <AnimatedContent as="h3" className="values-title">
          {t('about.values')}
        </AnimatedContent>
        <AnimatedContent as="ul" className="values" stagger>
          {values.map(({ title, text }) => (
            <li key={title.en}>
              <b>{title[locale]}</b>
              <p>{text[locale]}</p>
            </li>
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}
