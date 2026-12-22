import { useTranslations } from 'next-intl';
import { Actions } from '@/components/actions';
import { BackgroundThreads } from './background-threads';
import { Offices } from './offices';

export function Closing() {
  const t = useTranslations('closing');
  return (
    <section className="closing">
      <div className="closing-field">
        <BackgroundThreads place="closing" />
        <div className="page-container">
          <div className="split">
            <h2>{t('title')}</h2>
            <div>
              <p className="lead">{t('text')}</p>
              <Actions />
            </div>
          </div>
        </div>
      </div>
      <div className="page-container">
        <Offices />
      </div>
    </section>
  );
}
