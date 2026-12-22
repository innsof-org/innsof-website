import { useTranslations } from 'next-intl';
import { site } from '@/config/site';

/** Both links lead to the closing section until the demo form and the WhatsApp number are ready. */
export function Actions() {
  const t = useTranslations('actions');
  return (
    <div className="actions">
      <a className="button button-primary" href="#demo">
        {t('demo')}
      </a>
      <a className="button button-secondary" href="#offices">
        {t('sales')}
      </a>
    </div>
  );
}

export function ClosingActions() {
  const t = useTranslations('actions');
  return (
    <div className="actions">
      <a
        className="button button-primary"
        href={`mailto:${site.email}?subject=${encodeURIComponent('Demo request')}`}
      >
        {t('demo')}
      </a>
      <a className="button button-secondary" href="#offices">
        {t('sales')}
      </a>
    </div>
  );
}
