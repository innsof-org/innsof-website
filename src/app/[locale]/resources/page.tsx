import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { AnimatedContent } from '@/components/react-bits/animated-content';
import { SplitText } from '@/components/react-bits/split-text';
import { Closing } from '@/components/sections/closing';
import { brochures, companyVideo } from '@/content/resources';
import { Link, type Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/metadata';

type Props = PageProps<'/[locale]/resources'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'resources' });
  return pageMetadata({ locale, path: '/resources', title: t('metaTitle'), description: t('lead') });
}

export default async function ResourcesPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations('resources');
  return (
    <>
      <section className="hero is-text">
        <div className="page-container">
          <h1>
            <SplitText text={t('title')} />
          </h1>
          <div className="ht">
            <p className="lead">{t('lead')}</p>
          </div>
        </div>
      </section>
      <section className="link-rows">
        <div className="page-container">
          <h2>{t('brochures')}</h2>
          <AnimatedContent as="ul" stagger>
            {brochures.map(({ file, title, megabytes }) => (
              <li key={file}>
                <h3>
                  <a href={`/brochures/${file}`} download>
                    {title[locale]}
                  </a>
                </h3>
                <ul className="facts">
                  <li>PDF</li>
                  <li>{t('size', { megabytes })}</li>
                  <li>{t('inEnglish')}</li>
                </ul>
                <span aria-hidden="true">{t('download')}</span>
              </li>
            ))}
          </AnimatedContent>
        </div>
      </section>
      <section className="link-rows is-muted">
        <div className="page-container">
          <h2>{t('watch')}</h2>
          <AnimatedContent as="ul" stagger>
            <li>
              <h3>
                <Link href="/resources/medcare-video">{t('visit')}</Link>
              </h3>
              <ul className="facts">
                <li>{t('visitFacts')}</li>
              </ul>
              <span aria-hidden="true">{t('open')}</span>
            </li>
            <li>
              <h3>
                <a href={companyVideo}>{t('video')}</a>
              </h3>
              <ul className="facts">
                <li>YouTube</li>
                <li>{t('videoLength')}</li>
              </ul>
              <span aria-hidden="true">{t('open')}</span>
            </li>
          </AnimatedContent>
        </div>
      </section>
      <Closing />
    </>
  );
}
