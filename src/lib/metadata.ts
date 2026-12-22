import type { Metadata } from 'next';
import { getPathname, type Locale } from '@/i18n/routing';

/** Title, description, canonical address and language links for one page. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const address = (language: Locale) => getPathname({ href: path, locale: language });
  return {
    title,
    description,
    alternates: {
      canonical: address(locale),
      languages: { en: address('en'), ar: address('ar'), 'x-default': address('en') },
    },
    openGraph: {
      title,
      description,
      url: address(locale),
      siteName: 'Innsof',
      locale: locale === 'ar' ? 'ar_QA' : 'en_US',
      type: 'website',
    },
  };
}
