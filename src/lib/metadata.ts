import type { Metadata } from 'next';
import { getPathname, type Locale } from '@/i18n/routing';

/** Title, description, canonical address and language links for one page. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  image,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  /** A picture for shared links, 16:9. Without one, the picture of the home page is used. */
  image?: string;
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
      images: [image ? { url: image } : { url: `/images/share-${locale}.png`, width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image' },
  };
}
