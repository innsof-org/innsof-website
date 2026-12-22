import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Closing } from '@/components/sections/closing';
import { Faq } from '@/components/sections/faq';
import { ProductHero } from '@/components/sections/product-hero';
import { StackedModules } from '@/components/sections/stacked-modules';
import { Testimonial } from '@/components/sections/testimonial';
import { TextRows } from '@/components/sections/text-rows';
import { canQuote } from '@/content/clients';
import { productPages } from '@/content/product-pages';
import { products } from '@/content/products';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/metadata';

type Props = PageProps<'/[locale]/products/[slug]'>;

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(productPages).map((slug) => ({ slug }));

async function load(params: Props['params']) {
  const { locale, slug } = await params;
  const page = productPages[slug];
  const product = products.find((item) => item.slug === slug);
  if (!page || !product) notFound();
  return { locale: locale as Locale, page, product };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, page, product } = await load(params);
  const t = await getTranslations({ locale, namespace: 'product' });
  return pageMetadata({
    locale,
    path: `/products/${product.slug}`,
    title: t('metaTitle', { product: product.name, title: page.title[locale] }),
    description: page.lead[locale],
  });
}

export default async function ProductPage({ params }: Props) {
  const { locale, page, product } = await load(params);
  setRequestLocale(locale);
  const t = await getTranslations('product');
  // A word joiner keeps "E-commerce" on one line.
  const name = product.name.replace('-', '-\u2060');

  return (
    <>
      <ProductHero
        title={page.title[locale]}
        lead={page.lead[locale]}
        screen={page.heroScreen}
        hasClients={!!page.client && canQuote(page.client)}
      />
      <StackedModules id="overview" title={page.screensTitle[locale]} modules={page.modules} />
      <TextRows id="modules" title={t('more', { product: name })} rows={page.more} />
      {page.client && <Testimonial client={page.client} id="clients" />}
      <Faq title={t('faqTitle', { product: name })} faqs={page.faqs} />
      <Closing />
    </>
  );
}
