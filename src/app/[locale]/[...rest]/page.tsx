import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Message } from '@/components/sections/message';
import { isLive, plannedPaths } from '@/config/site';
import type { Locale } from '@/i18n/routing';

export const metadata: Metadata = { robots: { index: false } };

/** Every address without a page. Before launch, planned pages say they are being built instead of "not found". */
export default async function MissingPage({ params }: PageProps<'/[locale]/[...rest]'>) {
  const { locale, rest } = await params;
  setRequestLocale(locale as Locale);
  if (isLive || !plannedPaths.includes(rest[0] ?? '')) notFound();
  const t = await getTranslations('soon');
  return <Message title={t('title')} text={t('text')} />;
}
