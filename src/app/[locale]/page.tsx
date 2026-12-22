import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Actions } from '@/components/actions';
import {
  ExpiryScreen,
  JournalScreen,
  PurchaseOrdersScreen,
  TillScreen,
} from '@/components/product-screens/pharma';
import { Closing } from '@/components/sections/closing';
import { ColourField } from '@/components/sections/colour-field';
import { PlayableRecord } from '@/components/sections/playable-record';
import { ProductTiles } from '@/components/sections/product-tiles';
import { Testimonial } from '@/components/sections/testimonial';
import { showStats } from '@/config/site';
import { latestArticles, pharmaModules, pharmaQuote, services } from '@/content/home';
import { Link, type Locale } from '@/i18n/routing';
import { formatDate } from '@/lib/dates';
import { pageMetadata } from '@/lib/metadata';

const screens = {
  till: TillScreen,
  expiry: ExpiryScreen,
  purchaseOrders: PurchaseOrdersScreen,
  journal: JournalScreen,
};

export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'home' });
  return pageMetadata({ locale, path: '/', title: t('metaTitle'), description: t('metaDescription') });
}

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations('home');

  return (
    <>
      <section className="hero">
        <div className="page-container">
          <h1>{t('title')}</h1>
          <div className="ht">
            <p className="lead">{t('lead')}</p>
            <Actions />
          </div>
        </div>
        <div className="hero-scene">
          <ColourField id="hero" />
          <div className="page-container">
            <p className="hero-note">{t('try')}</p>
            <PlayableRecord />
          </div>
        </div>
      </section>

      <section id="products">
        <div className="page-container">
          <h2>{t('products')}</h2>
          <ProductTiles />
        </div>
      </section>

      <section className="section-night">
        <div className="page-container">
          <h2>{t('modules')}</h2>
          <ol className="stacked">
            {pharmaModules.map((module) => {
              const ModuleScreen = screens[module.screen];
              return (
                <li key={module.screen}>
                  <div>
                    <h3>{module.title[locale]}</h3>
                    <p className="lead">{module.text[locale]}</p>
                  </div>
                  <div className="panel-screen" inert>
                    <ModuleScreen />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <Testimonial quote={pharmaQuote}>
        {showStats && (
          <ul className="proof">
            <li>
              <b>
                <bdi dir="ltr">20+</bdi>
              </b>
              <span>{t('years')}</span>
            </li>
            <li>
              <b>
                <bdi dir="ltr">1000+</bdi>
              </b>
              <span>{t('users')}</span>
            </li>
          </ul>
        )}
      </Testimonial>

      <section className="services">
        <div className="page-container">
          <h2>{t('services')}</h2>
          <ul>
            {services.map((service) => (
              <li key={service.title.en}>
                <h3>{service.title[locale]}</h3>
                <p>{service.text[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="articles">
        <div className="page-container">
          <h2>{t('articles')}</h2>
          <ul>
            {latestArticles.map((article, i) => (
              <li key={article.slug}>
                <Link href={`/blog/${article.slug}`}>
                  <Image
                    src={`/images/articles/${article.slug}.png`}
                    alt=""
                    width={1280}
                    height={720}
                    sizes={i === 0 ? '(width < 60rem) 100vw, 640px' : '(width < 60rem) 100vw, 320px'}
                  />
                  <h3>
                    <bdi lang="en">{article.title}</bdi>
                  </h3>
                  <time dateTime={article.date}>{formatDate(article.date, locale)}</time>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Closing />
    </>
  );
}
