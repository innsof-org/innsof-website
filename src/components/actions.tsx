import { useTranslations } from 'next-intl';
import { Magnet } from '@/components/react-bits/magnet';
import { site } from '@/config/site';
import { Link } from '@/i18n/routing';

/** Opens WhatsApp once Innsof gives a number, and the contact page until then. */
export function SalesLink({ className }: { className?: string }) {
  const t = useTranslations('actions');
  if (!site.whatsapp)
    return (
      <Link className={className} href="/contact">
        {t('sales')}
      </Link>
    );
  return (
    <a className={className} href={`https://wa.me/${site.whatsapp}`}>
      {t('sales')}
    </a>
  );
}

export function Actions() {
  const t = useTranslations('actions');
  return (
    <Magnet className="actions">
      <Link className="button button-primary" href="/demo">
        {t('demo')}
      </Link>
      <SalesLink className="button button-secondary" />
    </Magnet>
  );
}
