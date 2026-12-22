'use client';

import { useTranslations } from 'next-intl';
import { SalesLink } from '@/components/actions';

/** Shown inside the normal header and footer when a page fails. */
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const t = useTranslations('error');
  return (
    <section>
      <div className="page-container grid gap-6">
        <h1>{t('title')}</h1>
        <p className="lead">{t('text')}</p>
        <div className="actions">
          <button type="button" className="button button-secondary" onClick={reset}>
            {t('again')}
          </button>
          <SalesLink className="button button-secondary" />
        </div>
      </div>
    </section>
  );
}
