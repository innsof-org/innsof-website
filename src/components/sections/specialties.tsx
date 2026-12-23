import { useLocale, useTranslations } from 'next-intl';
import { ProductScreen } from '@/components/product-screens/library';
import { AnimatedContent } from '@/components/react-bits/animated-content';
import { specialties } from '@/content/home';

/** What Innsof is good at, each shown by a product screen. The last has none, so its words are set large. */
export function Specialties() {
  const t = useTranslations('home');
  const locale = useLocale();
  return (
    <section id="specialties">
      <div className="page-container">
        <AnimatedContent as="h2">{t('specialties')}</AnimatedContent>
        <AnimatedContent as="ul" className="specialties" stagger>
          {specialties.map(({ screen, title, text }) => (
            <li key={title.en} className="tile">
              <div>
                <h3>{title[locale]}</h3>
                <p>{text[locale]}</p>
              </div>
              {screen && (
                <div className="tile-screen" inert>
                  <ProductScreen id={screen} />
                </div>
              )}
            </li>
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}
