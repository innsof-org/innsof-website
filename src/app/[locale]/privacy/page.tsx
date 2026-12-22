import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PolicyPage } from '@/components/sections/policy-page';
import { isPublished, policies } from '@/content/policies';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/metadata';

type Props = PageProps<'/[locale]/privacy'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'policy' });
  return pageMetadata({
    locale,
    path: '/privacy',
    title: `${t('privacy')} | Innsof`,
    description: policies.privacy.lead,
  });
}

export default async function PrivacyPage({ params }: Props) {
  setRequestLocale((await params).locale as Locale);
  if (!isPublished('privacy')) notFound();
  return <PolicyPage name="privacy" />;
}
