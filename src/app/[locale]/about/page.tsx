import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { AnimatedContent } from '@/components/react-bits/animated-content';
import { Closing } from '@/components/sections/closing';
import { ScreenHero } from '@/components/sections/screen-hero';
import { Stats } from '@/components/sections/stats';
import { TeamWall } from '@/components/sections/team-wall';
import { TextRows } from '@/components/sections/text-rows';
import { mission, values, vision } from '@/content/about';
import { companyProfile, companyVideo } from '@/content/resources';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/metadata';

type Props = PageProps<'/[locale]/about'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'about' });
  return pageMetadata({ locale, path: '/about', title: t('metaTitle'), description: t('lead') });
}

export default async function AboutPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations('about');

  return (
    <>
      <ScreenHero title={t('title')} lead={t('lead')} />

      <section className="who">
        <div className="page-container">
          <AnimatedContent as="h2">{t('who')}</AnimatedContent>
          <div>
            <p>{t('whoText')}</p>
            <p>{t('teamText')}</p>
            <p className="who-links">
              <a href={companyVideo}>{t('video')}</a>
              <a href={`/brochures/${companyProfile}`} download>
                {t('profile')}
              </a>
            </p>
            <Stats />
          </div>
        </div>
      </section>

      <section className="section-night">
        <div className="page-container">
          <AnimatedContent as="ul" className="statements" stagger>
            <li>
              <h2>{t('vision')}</h2>
              <p>{vision[locale]}</p>
            </li>
            <li>
              <h2>{t('mission')}</h2>
              <p>{mission[locale]}</p>
            </li>
          </AnimatedContent>
        </div>
      </section>

      <TextRows title={t('values')} rows={values} />

      <TeamWall title={t('team')} />

      <Closing kind="company" />
    </>
  );
}
