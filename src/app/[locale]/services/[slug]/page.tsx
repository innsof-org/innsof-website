import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Closing } from '@/components/sections/closing';
import { FeatureGrid } from '@/components/sections/feature-grid';
import { LinkTiles } from '@/components/sections/link-tiles';
import { ScreenHero } from '@/components/sections/screen-hero';
import { services } from '@/content/services';
import { Link, type Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/metadata';

type Props = PageProps<'/[locale]/services/[slug]'>;

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

async function load(params: Props['params']) {
  const { locale, slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  return { locale: locale as Locale, service };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, service } = await load(params);
  return pageMetadata({
    locale,
    path: `/services/${service.slug}`,
    title: `${service.title[locale]}: ${service.headline[locale]} | Innsof`,
    description: service.lead[locale],
  });
}

export default async function ServicePage({ params }: Props) {
  const { locale, service } = await load(params);
  setRequestLocale(locale);
  const t = await getTranslations('services');

  return (
    <>
      <ScreenHero
        title={service.headline[locale]}
        lead={service.lead[locale]}
        screens={service.screens}
        actions={
          <div className="actions">
            <Link className="button button-secondary" href="/contact">
              {t('start')}
            </Link>
          </div>
        }
      />
      <FeatureGrid title={t('work')} items={service.work} />
      <LinkTiles title={t('related')} solutions={service.related} />
      <Closing kind="company" />
    </>
  );
}
