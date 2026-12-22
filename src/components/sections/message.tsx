import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Closing } from './closing';

export function Message({ title, text }: { title: string; text: string }) {
  const t = useTranslations('notFound');
  return (
    <>
      <section>
        <div className="page-container grid gap-6">
          <h1>{title}</h1>
          <p className="lead">{text}</p>
          <div className="actions">
            <Link className="button button-secondary" href="/">
              {t('home')}
            </Link>
          </div>
        </div>
      </section>
      <Closing />
    </>
  );
}
