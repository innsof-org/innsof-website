import { createNavigation } from 'next-intl/navigation';
import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'ar'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
  // Visitors choose the language themselves, so every address always shows the same page.
  localeDetection: false,
  localeCookie: false,
});

export type Locale = (typeof routing.locales)[number];
export const { Link, usePathname, getPathname } = createNavigation(routing);
