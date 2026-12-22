import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
import { oldSiteRedirects } from './src/config/redirects';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  // Room for a 5 MB CV and the rest of the application form. See src/lib/cv.ts.
  experimental: { serverActions: { bodySizeLimit: '6mb' } },
  redirects: async () => oldSiteRedirects,
  headers: async () => [{ source: '/:path*', headers: securityHeaders }],
};

export default createNextIntlPlugin('./src/i18n/request.ts')(nextConfig);
