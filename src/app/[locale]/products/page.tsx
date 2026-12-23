import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Actions } from '@/components/actions';
import { SplitText } from '@/components/react-bits/split-text';
import { Closing } from '@/components/sections/closing';
import { FeatureGrid } from '@/components/sections/feature-grid';
import { ProductTiles } from '@/components/sections/product-tiles';
import { benefits } from '@/content/benefits';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/metadata';

type Props = PageProps<'/[locale]/products'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'products' });
  return pageMetadata({
    locale,
    path: '/products',
    title: t('metaTitle'),
    description: t('metaDescription'),
  });
}

export default async function ProductsPage({ params }: Props) {
  setRequestLocale((await params).locale as Locale);
  const t = await getTranslations('products');
  return (
    <>
      <section className="hero">
        <div className="page-container">
          <h1>
            <SplitText text={t('title')} />
          </h1>
          <div className="ht">
            <p className="lead">{t('lead')}</p>
            <Actions />
          </div>
        </div>
      </section>
      <section className="is-following">
        <div className="page-container">
          <ProductTiles headingLevel="h2" />
        </div>
      </section>
      <FeatureGrid title={t('benefits')} items={benefits} />
      <Closing />
    </>
  );
}
