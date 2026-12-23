import { useTranslations } from 'next-intl';
import { CountUp } from '@/components/react-bits/count-up';
import { showStats } from '@/config/site';
import { offices } from '@/content/company';
import { products } from '@/content/products';

/** Company figures. Years and users stay hidden on the live site until Innsof confirms them. */
export function Stats() {
  const t = useTranslations('stats');
  const figures = [
    ...(showStats
      ? ([
          ['20+', 'years'],
          ['1000+', 'users'],
        ] as const)
      : []),
    [String(products.length), 'products'] as const,
    [String(offices.length), 'countries'] as const,
  ];
  return (
    <ul className="proof">
      {figures.map(([figure, name]) => (
        <li key={name}>
          <b>
            <bdi dir="ltr">
              <CountUp figure={figure} />
            </bdi>
          </b>
          <span>{t(name)}</span>
        </li>
      ))}
    </ul>
  );
}
