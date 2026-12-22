import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Sans_Arabic, Onest } from 'next/font/google';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { TokenScreen } from '@/components/product-screens/medcare';
import { ExpiryScreen } from '@/components/product-screens/pharma';
import { isLive, site } from '@/config/site';
import { routing } from '@/i18n/routing';
import '@/styles/globals.css';

const onest = Onest({ subsets: ['latin'], variable: '--font-onest', display: 'swap' });
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-arabic',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  robots: isLive ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: '#FFFFFF', viewportFit: 'cover' };

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations('nav');

  return (
    <html
      lang={locale}
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      className={`${onest.variable} ${plexArabic.variable}`}
      // Browser extensions add their own attributes to this tag before React starts. Covers this tag only.
      suppressHydrationWarning
    >
      <body>
        <NextIntlClientProvider>
          <a className="skip" href="#main">
            {t('skip')}
          </a>
          <Header screens={{ pharma: <ExpiryScreen />, medcare: <TokenScreen /> }} />
          <main id="main">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
