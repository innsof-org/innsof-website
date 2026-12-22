import Image from 'next/image';
import { useLocale } from 'next-intl';
import type { ReactNode } from 'react';
import { LabOrdersScreen, ResultsScreen, TokenScreen } from '@/components/product-screens/medcare';
import { ExpiryScreen, JournalScreen } from '@/components/product-screens/pharma';
import { products } from '@/content/products';
import { Link } from '@/i18n/routing';

/** RIS, HRMS, Retail POS and E-commerce have no screen until real ones are supplied. */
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

export function ProductTiles() {
  const locale = useLocale();
  return (
    <ul className="tiles">
      {layout.map(({ slug, className, screen }) => {
        const product = products.find((item) => item.slug === slug);
        if (!product) return null;
        return (
          <li key={slug} className={`tile ${className}`}>
            <Link href={`/products/${slug}`}>
              <span className="tile-head">
                <Image src={`/images/products/${slug}.svg`} alt="" width={40} height={40} />
                <span>
                  <h3 lang="en">{product.name}</h3>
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
    </ul>
  );
}
