import { useTranslations } from 'next-intl';
import { isPublished } from '@/content/policies';
import { Link } from '@/i18n/routing';

/** Rendered on the server and passed to a form, because the browser cannot read whether the site is live. */
export function PrivacyNote() {
  const t = useTranslations('form');
  if (!isPublished('privacy')) return null;
  return (
    <p className="form-privacy">
      <Link href="/privacy" target="_blank">
        {t('privacy')}
      </Link>
    </p>
  );
}
