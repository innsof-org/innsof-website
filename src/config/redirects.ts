/**
 * Old innsof.com addresses, sent to their new pages with a permanent 301. See plan.md section 3.1.
 * Each one is written out, because a pattern would keep the capitals of an old link such as /Pharma
 * and lead to a page that does not exist.
 */
const products = ['pharma', 'medcare', 'hrms', 'ecommerce', 'pos', 'emr', 'lims', 'ris', 'financials'];
const renamedProducts = { rims: 'ris', financial: 'financials' };
const solutions = [
  'asset-management',
  'finance-management',
  'inventory-management',
  'procurement-management',
];

const map: [from: string, to: string][] = [
  ['/aboutus', '/about'],
  ['/teampage', '/about#team'],
  ['/product', '/products'],
  ...[...products.map((slug) => [slug, slug]), ...Object.entries(renamedProducts)].flatMap(
    ([from, to]): [string, string][] => [
      [`/product/${from}`, `/products/${to}`],
      [`/${from}`, `/products/${to}`],
    ],
  ),
  ...solutions.map((slug): [string, string] => [`/module/${slug}`, `/solutions/${slug}`]),
  ['/service', '/services'],
  ['/service/details', '/blog/cloud-erp-benefits'],
  ['/contactus', '/contact'],
  ['/termofservice', '/terms'],
  ['/signup', '/demo'],
  ['/signin', '/demo'],
  ['/logout', '/demo'],
  ['/profile', '/resources'],
  ['/medcare-video', '/resources/medcare-video'],
  ...['profile', 'pharma', 'medcare', 'hrms', 'lims'].map((name): [string, string] => [
    `/${name}.pdf`,
    `/brochures/innsof-${name}.pdf`,
  ]),
  ['/videos/hms.mp4', '/resources/medcare-video'],
  ['/index', '/'],
  ['/home/:path*', '/'],
];

export const oldSiteRedirects = map.map(([source, destination]) => ({
  source,
  destination,
  statusCode: 301 as const,
}));
