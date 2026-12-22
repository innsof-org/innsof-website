import { useTranslations } from 'next-intl';
import { showStats } from '@/config/site';

/** Company figures. Hidden on the live site until Innsof confirms them. */
export function Stats() {
  const t = useTranslations('stats');
  if (!showStats) return null;
  return (
    <ul className="proof">
      <li>
        <b>
          <bdi dir="ltr">20+</bdi>
        </b>
        <span>{t('years')}</span>
      </li>
      <li>
        <b>
          <bdi dir="ltr">1000+</bdi>
        </b>
        <span>{t('users')}</span>
      </li>
    </ul>
  );
}
