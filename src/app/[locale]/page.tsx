import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { SalesLink } from '@/components/actions';
import { JsonLd } from '@/components/json-ld';
import { AnimatedContent } from '@/components/react-bits/animated-content';
import { ArticleCards } from '@/components/sections/article-cards';
import { BackgroundThreads } from '@/components/sections/background-threads';
import { ClientQuotes } from '@/components/sections/client-quotes';
import { Closing } from '@/components/sections/closing';
import { PlayableRecord } from '@/components/sections/playable-record';
import { LeadingProducts } from '@/components/sections/product-tiles';
import { Specialties } from '@/components/sections/specialties';
import { Stats } from '@/components/sections/stats';
import { Leaders } from '@/components/sections/team-wall';
import { TextRows } from '@/components/sections/text-rows';
import { TurningHeadline } from '@/components/turning-headline';
import { site } from '@/config/site';
import { mission, vision } from '@/content/about';
import { articles } from '@/content/articles';
import { socialLinks } from '@/content/company';
import { services } from '@/content/services';
import { Link, type Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'home' });
  return pageMetadata({ locale, path: '/', title: t('metaTitle'), description: t('metaDescription') });
}

/** Home is about the company: who Innsof is, then what it makes and does, then its clients and people. */
export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <>
      <section className="hero has-threads is-giant">
        <BackgroundThreads place="hero" />
        <div className="page-container">
          <TurningHeadline
            text={t('home.title')}
            phrase={t('home.titlePhrase')}
            line={t('home.titleLine')}
            words={t('home.titleWords').split('|')}
            accent={locale === 'en'}
          />
          <div className="ht">
            <p className="lead">{t('home.lead')}</p>
            <div className="actions">
              <Link className="button button-primary" href="/demo">
                {t('actions.demo')}
              </Link>
              <Link className="button button-secondary" href="/about">
                {t('home.aboutAction')}
              </Link>
              <SalesLink className="button button-secondary" />
            </div>
          </div>
        </div>
        <div className="hero-scene">
          <div className="page-container">
            <div className="hero-facts">
              <Stats />
            </div>
          </div>
        </div>
      </section>

      <section className="who" id="about">
        <div className="page-container">
          <AnimatedContent as="h2">{t('about.who')}</AnimatedContent>
          <AnimatedContent>
            <p>{t('about.whoText')}</p>
            <p>{t('about.teamText')}</p>
            <p>
              <Link href="/about">{t('home.about')}</Link>
            </p>
          </AnimatedContent>
        </div>
      </section>

      <section className="section-night">
        <div className="page-container">
          <AnimatedContent as="ul" className="statements" stagger>
            <li>
              <h2>{t('about.vision')}</h2>
              <p>{vision[locale]}</p>
            </li>
            <li>
              <h2>{t('about.mission')}</h2>
              <p>{mission[locale]}</p>
            </li>
          </AnimatedContent>
        </div>
      </section>

      <section id="products">
        <div className="page-container">
          <AnimatedContent className="split" stagger>
            <h2>{t('home.products')}</h2>
            <p className="lead">{t('home.productsLead')}</p>
          </AnimatedContent>
          <div className="demo">
            <p className="hero-note">{t('home.try')}</p>
            <PlayableRecord />
          </div>
          <LeadingProducts />
        </div>
      </section>

      <TextRows
        title={t('home.services')}
        rows={services.map((service) => ({ ...service, href: `/services/${service.slug}` }))}
      />

      <Specialties />

      <ClientQuotes />

      <Leaders title={t('home.leaders')} more={t('home.team')} />

      <section className="articles">
        <div className="page-container">
          <AnimatedContent as="h2">{t('home.articles')}</AnimatedContent>
          <ArticleCards articles={articles.slice(0, 3)} layout="lead" />
        </div>
      </section>

      <Closing />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: site.name,
          url: site.url,
          logo: `${site.url}/images/logo.svg`,
          email: site.email,
          sameAs: socialLinks.map(({ href }) => href),
        }}
      />
    </>
  );
}
