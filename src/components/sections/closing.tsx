import { useTranslations } from 'next-intl';
import { Actions } from '@/components/actions';
import { AnimatedContent } from '@/components/react-bits/animated-content';
import { BackgroundThreads } from './background-threads';
import { Offices } from './offices';

export function Closing() {
  const t = useTranslations('closing');
  return (
    <section className="closing">
      <div className="closing-field">
        <BackgroundThreads place="closing" />
        <div className="page-container">
          <AnimatedContent className="split" stagger>
            <h2>{t('title')}</h2>
            <div>
              <p className="lead">{t('text')}</p>
              <Actions />
            </div>
          </AnimatedContent>
        </div>
      </div>
      <div className="page-container">
        <Offices />
      </div>
    </section>
  );
}
