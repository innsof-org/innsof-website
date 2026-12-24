import { useTranslations } from 'next-intl';
import { Actions } from '@/components/actions';
import { AnimatedContent } from '@/components/react-bits/animated-content';
import { Link } from '@/i18n/routing';
import { BackgroundThreads } from './background-threads';
import { Offices } from './offices';

/** `demo` closes pages about the software, `company` those about Innsof and its services. */
export function Closing({ kind = 'demo' }: { kind?: 'demo' | 'company' }) {
  const t = useTranslations();
  const isCompany = kind === 'company';
  return (
    <section className="closing">
      <div className="closing-field">
        <BackgroundThreads place="closing" />
        <div className="page-container">
          <AnimatedContent className="split" stagger>
            <h2>{t(isCompany ? 'closing.companyTitle' : 'closing.title')}</h2>
            <div>
              <p className="lead">{t(isCompany ? 'closing.companyText' : 'closing.text')}</p>
              {isCompany ? (
                <div className="actions">
                  <Link className="button button-primary" href="/contact">
                    {t('actions.contact')}
                  </Link>
                  <Link className="button button-secondary" href="/demo">
                    {t('actions.demo')}
                  </Link>
                </div>
              ) : (
                <Actions />
              )}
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
