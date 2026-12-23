import { CodeXml, Scale, UserRoundCheck, Workflow } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { AnimatedContent } from '@/components/react-bits/animated-content';
import { MagicBento } from '@/components/react-bits/magic-bento';
import { specialties } from '@/content/home';

const icons = { domain: Workflow, technical: CodeXml, customer: UserRoundCheck, ethics: Scale };

/** What Innsof is good at: four cards, not links. */
export function Specialties() {
  const t = useTranslations('home');
  const locale = useLocale();
  return (
    <section id="specialties">
      <div className="page-container">
        <AnimatedContent as="h2">{t('specialties')}</AnimatedContent>
        <MagicBento className="specialties" tilt={3} intro>
          {specialties.map(({ icon, title, text }) => {
            const Icon = icons[icon];
            return (
              <li key={icon}>
                <Icon aria-hidden="true" />
                <h3>{title[locale]}</h3>
                <p>{text[locale]}</p>
              </li>
            );
          })}
        </MagicBento>
      </div>
    </section>
  );
}
