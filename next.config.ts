import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
import { oldSiteRedirects } from './src/config/redirects';

/**
 * The pages are built ahead of time, so Next.js's own inline scripts cannot carry a one-time code and
 * 'unsafe-inline' is needed. Everything else may only come from this site. Add a host here before using
 * analytics, Turnstile or an embedded video.
 */
const contentPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const securityHeaders = [
  // The development server needs eval and a live connection, so the policy applies to real builds only.
  ...(process.env.NODE_ENV === 'production'
    ? [{ key: 'Content-Security-Policy', value: contentPolicy }]
    : []),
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
