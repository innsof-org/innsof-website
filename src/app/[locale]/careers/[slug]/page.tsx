import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ApplyForm } from '@/components/forms/apply-form';
import { PrivacyNote } from '@/components/forms/privacy-note';
import { JobFacts } from '@/components/sections/job-facts';
import { jobs } from '@/content/jobs';
import { Link, type Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/metadata';

type Props = PageProps<'/[locale]/careers/[slug]'>;

export const dynamicParams = false;
export const generateStaticParams = () => jobs.map(({ slug }) => ({ slug }));

async function load(params: Props['params']) {
  const { locale, slug } = await params;
  const job = jobs.find((item) => item.slug === slug);
  if (!job) notFound();
  return { locale: locale as Locale, job };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, job } = await load(params);
  const t = await getTranslations({ locale, namespace: 'careers' });
  const title = job.title[locale];
  return pageMetadata({
    locale,
    path: `/careers/${job.slug}`,
    title: t('roleMetaTitle', { title }),
    description: t('roleMetaText', { title, location: job.location[locale] }),
  });
}

export default async function JobPage({ params }: Props) {
  const { locale, job } = await load(params);
  setRequestLocale(locale);
  const t = await getTranslations('careers');
  const others = jobs.filter((item) => item.isOpen && item !== job);
  return (
    <section className="form-page">
      <div className="page-container">
        <div className="form-intro">
          <h1>{job.title[locale]}</h1>
          <JobFacts job={job} />
          {job.description && <p className="job-text">{job.description[locale]}</p>}
        </div>
        {job.isOpen ? (
          <div className="form-main">
            <h2>{t('apply')}</h2>
            <ApplyForm job={job.slug} note={<PrivacyNote />} />
          </div>
        ) : (
          <p className="form-main lead">{t('closedText')}</p>
        )}
        <aside className="contact-ways">
          <h2>{t('others')}</h2>
          <ul>
            {others.map((item) => (
              <li key={item.slug}>
                <Link href={`/careers/${item.slug}`}>{item.title[locale]}</Link>
              </li>
            ))}
            <li>
              <Link href="/careers">{t('all')}</Link>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
