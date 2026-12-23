import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { AnimatedContent } from '@/components/react-bits/animated-content';
import { quotedClients } from '@/content/clients';
import { Link } from '@/i18n/routing';
import { ClientPicker } from './client-picker';

/** Every client's logo, and the words of the one chosen. */
export function ClientQuotes({ children }: { children?: ReactNode }) {
  const t = useTranslations();
  if (!quotedClients.length) return null;
  return (
    <section className="client-quotes" id="clients">
      <div className="page-container">
        <AnimatedContent as="h2">{t('customers.title')}</AnimatedContent>
        <ClientPicker clients={quotedClients}>
          <div className="client-side">
            {children}
            <Link href="/customers">{t('testimonial.all')}</Link>
          </div>
        </ClientPicker>
      </div>
    </section>
  );
}
