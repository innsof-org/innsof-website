import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';

export const metadata: Metadata = { robots: { index: false } };

/** Every address without a page, so that "not found" shows in the visitor's language. */
export default async function MissingPage({ params }: PageProps<'/[locale]/[...rest]'>) {
  setRequestLocale((await params).locale as Locale);
  notFound();
}
