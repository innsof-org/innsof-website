import type { MetadataRoute } from 'next';
import { site } from '@/config/site';
import { articles } from '@/content/articles';
import { quotedClients } from '@/content/clients';
import { jobs } from '@/content/jobs';
import { publishedPolicies } from '@/content/policies';
import { products, solutions } from '@/content/products';
import { services } from '@/content/services';
import { getPathname, routing } from '@/i18n/routing';

/** Add each page here when it is built. */
const paths = [
  '/',
  '/products',
  ...products.map(({ slug }) => `/products/${slug}`),
  ...solutions.map(({ slug }) => `/solutions/${slug}`),
  '/services',
  ...services.map(({ slug }) => `/services/${slug}`),
  '/about',
  ...(quotedClients.length ? ['/customers'] : []),
  '/blog',
  ...articles.filter(({ body }) => body).map(({ slug }) => `/blog/${slug}`),
  '/resources',
  '/resources/medcare-video',
  '/careers',
  ...jobs.map(({ slug }) => `/careers/${slug}`),
  '/contact',
  '/demo',
  ...publishedPolicies.map((name) => `/${name}`),
];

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
