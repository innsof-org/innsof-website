import Image from 'next/image';
import { useLocale } from 'next-intl';
import type { ReactNode } from 'react';
import { LabOrdersScreen, ResultsScreen, TokenScreen } from '@/components/product-screens/medcare';
import { ExpiryScreen, JournalScreen } from '@/components/product-screens/pharma';
import { MagicBento } from '@/components/react-bits/magic-bento';
import { products } from '@/content/products';
import { Link } from '@/i18n/routing';

/** The last four tiles are small and show no screen. Their screens are on their own pages. */
const layout: { slug: string; className: string; screen?: ReactNode }[] = [
  { slug: 'pharma', className: 'tile-a tile-blue', screen: <ExpiryScreen /> },
  { slug: 'medcare', className: 'tile-b tile-azure', screen: <TokenScreen /> },
  { slug: 'emr', className: 'tile-c', screen: <LabOrdersScreen /> },
  { slug: 'lims', className: 'tile-d', screen: <ResultsScreen /> },
  { slug: 'financials', className: 'tile-e', screen: <JournalScreen /> },
  { slug: 'ris', className: 'tile-f' },
  { slug: 'hrms', className: 'tile-f' },
  { slug: 'pos', className: 'tile-f' },
  { slug: 'ecommerce', className: 'tile-f' },
];

export function ProductTiles({ headingLevel: Heading = 'h3' }: { headingLevel?: 'h2' | 'h3' }) {
  const locale = useLocale();
  return (
    <MagicBento className="tiles" tilt={1.5} intro>
      {layout.map(({ slug, className, screen }) => {
        const product = products.find((item) => item.slug === slug);
        if (!product) return null;
        return (
          <li key={slug} className={`tile ${className}`}>
            <Link href={`/products/${slug}`}>
              <span className="tile-head">
                <Image src={`/images/products/${slug}.svg`} alt="" width={40} height={40} />
                <span>
                  <Heading lang="en">{product.name}</Heading>
                  <span>{product.summary[locale]}</span>
                </span>
              </span>
            </Link>
            {screen && (
              <div className="tile-screen" inert>
                {screen}
              </div>
            )}
          </li>
        );
      })}
    </MagicBento>
  );
}
