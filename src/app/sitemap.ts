import type { MetadataRoute } from 'next';
import { site } from '@/config/site';
import { products } from '@/content/products';
import { getPathname, routing } from '@/i18n/routing';

/** Add each page here when it is built. */
const paths = ['/', '/products', ...products.map((product) => `/products/${product.slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  const address = (path: string, locale: (typeof routing.locales)[number]) =>
    site.url + getPathname({ href: path, locale });
  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: address(path, locale),
      alternates: { languages: { en: address(path, 'en'), ar: address(path, 'ar') } },
    })),
  );
}
