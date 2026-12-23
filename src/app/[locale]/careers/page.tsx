import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ApplyForm } from '@/components/forms/apply-form';
import { PrivacyNote } from '@/components/forms/privacy-note';
import { AnimatedContent } from '@/components/react-bits/animated-content';
import { SplitText } from '@/components/react-bits/split-text';
import { JobFacts } from '@/components/sections/job-facts';
import { Offices } from '@/components/sections/offices';
import { jobs } from '@/content/jobs';
import { Link, type Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/metadata';

type Props = PageProps<'/[locale]/careers'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'careers' });
  return pageMetadata({ locale, path: '/careers', title: t('metaTitle'), description: t('lead') });
}

export default async function CareersPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations('careers');
  return (
    <>
      <section className="hero is-text">
        <div className="page-container">
          <h1>
            <SplitText text={t('title')} />
          </h1>
          <div className="ht">
            <p className="lead">{t('lead')}</p>
            <div className="actions">
              <a className="button button-secondary" href="#send-cv">
                {t('sendCv')}
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="link-rows">
        <div className="page-container">
          <h2>{t('roles')}</h2>
          {jobs.length === 0 && <p>{t('noRoles')}</p>}
          <AnimatedContent as="ul" stagger>
            {jobs.map((job) => (
              <li key={job.slug}>
                <h3>
                  <Link href={`/careers/${job.slug}`}>{job.title[locale]}</Link>
                </h3>
                <JobFacts job={job} />
                <span aria-hidden={job.isOpen}>{job.isOpen ? t('view') : t('closed')}</span>
              </li>
            ))}
          </AnimatedContent>
        </div>
      </section>
      <section className="form-page is-muted" id="send-cv">
        <div className="page-container">
          <div className="form-intro">
            <h2>{t('sendCv')}</h2>
            <p className="lead">{t('sendCvText')}</p>
          </div>
          <ApplyForm job="general" note={<PrivacyNote />} />
        </div>
      </section>
      <section className="closing">
        <div className="page-container">
          <Offices headingLevel={2} />
        </div>
      </section>
    </>
  );
}
