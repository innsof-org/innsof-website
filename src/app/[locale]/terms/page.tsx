import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PolicyPage } from '@/components/sections/policy-page';
import { isPublished, policies } from '@/content/policies';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/metadata';

type Props = PageProps<'/[locale]/terms'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'policy' });
  return pageMetadata({
    locale,
    path: '/terms',
    title: `${t('terms')} | Innsof`,
    description: policies.terms.lead,
  });
}

export default async function TermsPage({ params }: Props) {
  setRequestLocale((await params).locale as Locale);
  if (!isPublished('terms')) notFound();
  return <PolicyPage name="terms" />;
}
