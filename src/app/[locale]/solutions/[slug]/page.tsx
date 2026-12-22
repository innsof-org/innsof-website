import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Closing } from '@/components/sections/closing';
import { FeatureGrid } from '@/components/sections/feature-grid';
import { LinkTiles } from '@/components/sections/link-tiles';
import { ScreenHero } from '@/components/sections/screen-hero';
import { StackedModules } from '@/components/sections/stacked-modules';
import { solutions } from '@/content/products';
import { solutionPages } from '@/content/solution-pages';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/metadata';

type Props = PageProps<'/[locale]/solutions/[slug]'>;

export const dynamicParams = false;
export const generateStaticParams = () => solutions.map(({ slug }) => ({ slug }));

async function load(params: Props['params']) {
  const { locale, slug } = await params;
  const page = solutionPages[slug];
  const solution = solutions.find((item) => item.slug === slug);
  if (!page || !solution) notFound();
  return { locale: locale as Locale, page, solution };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, page, solution } = await load(params);
  return pageMetadata({
    locale,
    path: `/solutions/${solution.slug}`,
    title: `${solution.name[locale]}: ${page.title[locale]} | Innsof`,
    description: page.lead[locale],
  });
}

export default async function SolutionPage({ params }: Props) {
  const { locale, page, solution } = await load(params);
  setRequestLocale(locale);
  const t = await getTranslations('solution');

  return (
    <>
      <ScreenHero title={page.title[locale]} lead={page.lead[locale]} screens={[page.heroScreen]} />
      <StackedModules title={page.screensTitle[locale]} modules={page.modules} />
      <FeatureGrid title={t('features', { name: solution.name[locale] })} items={page.features} />
      <LinkTiles title={t('products')} products={page.products} />
      <Closing />
    </>
  );
}
