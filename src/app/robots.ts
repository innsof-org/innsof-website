import type { MetadataRoute } from 'next';
import { isLive, site } from '@/config/site';

export default function robots(): MetadataRoute.Robots {
  if (!isLive) return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/', disallow: '/admin' }, sitemap: `${site.url}/sitemap.xml` };
}
