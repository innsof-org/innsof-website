/** True only on the launched site. Before launch, pages are hidden from search engines. */
export const isLive = process.env.SITE_LIVE === 'true';

export const site = {
  name: 'Innsof',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://innsof.com',
  email: 'info@innsof.com',
  /** Digits only, with the country code. Empty until Innsof chooses a number. */
  whatsapp: '',
  /** "20+ years" and "1000+ users" are not confirmed, so they never show on the live site until this is true. */
  statsConfirmed: false,
};

export const showStats = site.statsConfirmed || !isLive;

/** Pages in plan.md that are not built yet. Remove each prefix as its page is added. */
export const plannedPaths = [
  'about', // for /about/team
  'blog',
  'careers',
  'resources',
  'customers',
  'privacy',
  'terms',
];
