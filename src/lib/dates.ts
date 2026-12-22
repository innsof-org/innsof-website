import type { Locale } from '@/i18n/routing';

/** "1 February 2024" in English, and the same order with Western digits in Arabic. */
export function formatDate(date: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === 'ar' ? 'ar' : 'en-GB', {
    dateStyle: 'long',
    numberingSystem: 'latn',
    timeZone: 'UTC',
  }).format(new Date(date));
}
