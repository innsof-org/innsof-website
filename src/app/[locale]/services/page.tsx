import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Closing } from '@/components/sections/closing';
import { LinkTiles } from '@/components/sections/link-tiles';
import { ScreenHero } from '@/components/sections/screen-hero';
import { TextRows } from '@/components/sections/text-rows';
import { solutions } from '@/content/products';
import { services } from '@/content/services';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/metadata';

type Props = PageProps<'/[locale]/services'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'services' });
  return pageMetadata({ locale, path: '/services', title: t('metaTitle'), description: t('lead') });
}

export default async function ServicesPage({ params }: Props) {
  setRequestLocale((await params).locale as Locale);
  const t = await getTranslations('services');
  return (
    <>
      <ScreenHero title={t('title')} lead={t('lead')} />
      <TextRows
        title={t('rows')}
        rows={services.map((service) => ({ ...service, href: `/services/${service.slug}` }))}
      />
      <LinkTiles title={t('solutions')} solutions={solutions.map(({ slug }) => slug)} />
      <Closing />
    </>
  );
}
