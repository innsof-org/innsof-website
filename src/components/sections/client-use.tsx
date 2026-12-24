import { useTranslations } from 'next-intl';
import type { Client } from '@/content/clients';

/** The product a client uses, and for how long where the client said so. */
export function ClientUse({ client }: { client: Client }) {
  const t = useTranslations('testimonial');
  return client.years
    ? t('usesFor', { product: client.product, years: client.years })
    : t('uses', { product: client.product });
}
