import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Actions } from '@/components/actions';
import { JsonLd } from '@/components/json-ld';
import { ArticleCards } from '@/components/sections/article-cards';
import { Closing } from '@/components/sections/closing';
import { ColourField } from '@/components/sections/colour-field';
import { PlayableRecord } from '@/components/sections/playable-record';
import { ProductTiles } from '@/components/sections/product-tiles';
import { StackedModules } from '@/components/sections/stacked-modules';
import { Stats } from '@/components/sections/stats';
import { Testimonial } from '@/components/sections/testimonial';
import { TextRows } from '@/components/sections/text-rows';
import { site } from '@/config/site';
import { articles } from '@/content/articles';
import { clients } from '@/content/clients';
import { socialLinks } from '@/content/company';
import { pharmaModules } from '@/content/home';
import { services } from '@/content/services';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/metadata';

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

      <StackedModules title={t('modules')} modules={pharmaModules} />

      <Testimonial client={clients.rafHealthcare}>
        <Stats />
      </Testimonial>

      <TextRows
        title={t('services')}
        rows={services.map((service) => ({ ...service, href: `/services/${service.slug}` }))}
      />

      <section className="articles">
        <div className="page-container">
          <h2>{t('articles')}</h2>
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
