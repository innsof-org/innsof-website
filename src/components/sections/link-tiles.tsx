import Image from 'next/image';
import { useLocale } from 'next-intl';
import { products, solutions } from '@/content/products';
import { solutionPages } from '@/content/solution-pages';
import { Link } from '@/i18n/routing';

type LinkTilesProps = { title: string; products?: string[]; solutions?: string[] };

/** Small tiles that lead to products or solutions, given by slug. */
export function LinkTiles({
  title,
  products: productSlugs = [],
  solutions: solutionSlugs = [],
}: LinkTilesProps) {
  const locale = useLocale();
  return (
    <section>
      <div className="page-container">
        <h2>{title}</h2>
        <ul className="tiles is-even">
          {products
            .filter((product) => productSlugs.includes(product.slug))
            .map((product) => (
              <li key={product.slug} className="tile">
                <Link href={`/products/${product.slug}`}>
                  <span className="tile-head">
                    <Image src={`/images/products/${product.slug}.svg`} alt="" width={40} height={40} />
                    <span>
                      <h3 lang="en">{product.name}</h3>
                      <span>{product.summary[locale]}</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          {solutions
            .filter((solution) => solutionSlugs.includes(solution.slug))
            .map((solution) => (
              <li key={solution.slug} className="tile">
                <Link href={`/solutions/${solution.slug}`}>
                  <span className="tile-head">
                    <span>
                      <h3>{solution.name[locale]}</h3>
                      <span>{solutionPages[solution.slug]?.title[locale]}</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
