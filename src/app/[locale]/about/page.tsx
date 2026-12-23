import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { AnimatedContent } from '@/components/react-bits/animated-content';
import { Closing } from '@/components/sections/closing';
import { ScreenHero } from '@/components/sections/screen-hero';
import { Stats } from '@/components/sections/stats';
import { TextRows } from '@/components/sections/text-rows';
import { leaders, mission, values, vision } from '@/content/about';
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

      <section className="who">
        <div className="page-container">
          <AnimatedContent as="h2">{t('who')}</AnimatedContent>
          <div>
            <p>{t('whoText')}</p>
            <p>{t('teamText')}</p>
            <Stats />
          </div>
        </div>
      </section>

      <TextRows title={t('values')} rows={values} />

      <section>
        <div className="page-container">
          <AnimatedContent as="h2">{t('leadership')}</AnimatedContent>
          <AnimatedContent as="ul" className="leaders" stagger>
            {leaders.map((person) => (
              <li key={person.name}>
                <Image
                  src={person.photo}
                  alt=""
                  width={390}
                  height={390}
                  sizes="(width < 48rem) 40vw, 240px"
                />
                <div>
                  <h3>
                    <bdi lang="en">{person.name}</bdi>
                  </h3>
                  <b>{person.role[locale]}</b>
                  <p>{person.text[locale]}</p>
                </div>
              </li>
            ))}
          </AnimatedContent>
        </div>
      </section>

      <Closing />
    </>
  );
}
