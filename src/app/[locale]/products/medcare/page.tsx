import { Minus, Plus } from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Actions } from '@/components/actions';
import {
  LabOrdersScreen,
  PortalScreen,
  ResultsScreen,
  TokenScreen,
} from '@/components/product-screens/medcare';
import { JournalScreen, TillScreen } from '@/components/product-screens/pharma';
import { Closing } from '@/components/sections/closing';
import { ColourField } from '@/components/sections/colour-field';
import { Testimonial } from '@/components/sections/testimonial';
import { VisitSteps } from '@/components/sections/visit-steps';
import { financeModule, medcareFaqs, medcareQuote, privacyModule, visitSteps } from '@/content/medcare';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/metadata';

const screens = {
  portal: PortalScreen,
  token: TokenScreen,
  labOrders: LabOrdersScreen,
  results: ResultsScreen,
  till: TillScreen,
};

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/products/medcare'>): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'medcare' });
  return pageMetadata({
    locale,
    path: '/products/medcare',
    title: t('metaTitle'),
    description: t('metaDescription'),
  });
}

export default async function MedcarePage({ params }: PageProps<'/[locale]/products/medcare'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations('medcare');
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: medcareFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question[locale],
      acceptedAnswer: { '@type': 'Answer', text: faq.answer[locale] },
    })),
  };

  return (
    <>
      <section className="hero">
        <div className="page-container">
          <h1>{t('title')}</h1>
          <div className="ht">
            <p className="lead">{t('lead')}</p>
            <Actions />
          </div>
        </div>
        <div className="hero-scene med">
          <ColourField id="hero" />
          <div className="page-container">
            <div className="hero-screen" inert>
              <LabOrdersScreen />
            </div>
          </div>
        </div>
      </section>

      <nav className="page-links" aria-label={t('onThisPage')}>
        <div className="page-container">
          <a href="#journey">{t('overview')}</a>
          <a href="#modules">{t('modules')}</a>
          <a href="#clients">{t('clients')}</a>
          <a href="#questions">{t('questions')}</a>
        </div>
      </nav>

      <section id="journey">
        <div className="page-container">
          <div className="split">
            <h2>{t('visitTitle')}</h2>
            <p className="lead">{t('visitLead')}</p>
          </div>
          <VisitSteps
            steps={visitSteps.map((step) => {
              const StepScreen = screens[step.screen];
              return {
                id: step.screen,
                title: step.title[locale],
                text: step.text[locale],
                screen: <StepScreen />,
              };
            })}
          />
        </div>
      </section>

      <section className="section-night" id="modules">
        <div className="page-container">
          <h2>{t('beyond')}</h2>
          <ul className="modules">
            <li>
              <h3>{financeModule.title[locale]}</h3>
              <p className="lead">{financeModule.text[locale]}</p>
              <div className="panel-screen" inert>
                <JournalScreen />
              </div>
            </li>
            <li>
              <h3>{privacyModule.title[locale]}</h3>
              <p className="lead">{privacyModule.text[locale]}</p>
              <ul className="roles">
                {privacyModule.roles.map((role) => (
                  <li key={role.name.en}>
                    <b>{role.name[locale]}</b>
                    {role.access[locale]}
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <Testimonial quote={medcareQuote} id="clients" />

      <section className="faq" id="questions">
        <div className="page-container">
          <h2>{t('faqTitle')}</h2>
          <ul>
            {medcareFaqs.map((faq, i) => (
              <li key={faq.question.en}>
                <details open={i === 0}>
                  <summary>
                    <h3>{faq.question[locale]}</h3>
                    <Plus className="icon icon-closed" aria-hidden="true" />
                    <Minus className="icon icon-open" aria-hidden="true" />
                  </summary>
                  <p>{faq.answer[locale]}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData).replaceAll('<', '\\u003c') }}
        />
      </section>

      <Closing />
    </>
  );
}
