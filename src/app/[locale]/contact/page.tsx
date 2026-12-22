import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { SalesLink } from '@/components/actions';
import { ContactForm } from '@/components/forms/contact-form';
import { PrivacyNote } from '@/components/forms/privacy-note';
import { Offices } from '@/components/sections/offices';
import { site } from '@/config/site';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/metadata';

type Props = PageProps<'/[locale]/contact'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'contact' });
  return pageMetadata({ locale, path: '/contact', title: t('metaTitle'), description: t('lead') });
}

export default async function ContactPage({ params }: Props) {
  setRequestLocale((await params).locale as Locale);
  const t = await getTranslations('contact');
  return (
    <>
      <section className="form-page">
        <div className="page-container">
          <div className="form-intro">
            <h1>{t('title')}</h1>
            <p className="lead">{t('lead')}</p>
          </div>
          <aside className="contact-ways">
            <h2>{t('ways')}</h2>
            <ul>
              {site.whatsapp && (
                <li>
                  <SalesLink />
                </li>
              )}
              <li>
                <a href={`mailto:${site.email}`}>
                  <bdi dir="ltr">{site.email}</bdi>
                </a>
              </li>
              <li>
                <a href="#offices">{t('call')}</a>
              </li>
            </ul>
          </aside>
          <ContactForm note={<PrivacyNote />} />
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
