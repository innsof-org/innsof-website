import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ProductScreen } from '@/components/product-screens/library';
import { AnimatedContent } from '@/components/react-bits/animated-content';
import { Closing } from '@/components/sections/closing';
import { Faq } from '@/components/sections/faq';
import { ProductHero } from '@/components/sections/product-hero';
import { Testimonial } from '@/components/sections/testimonial';
import { VisitSteps } from '@/components/sections/visit-steps';
import { canQuote, clients } from '@/content/clients';
import { financeModule, medcareFaqs, privacyModule, visitSteps } from '@/content/medcare';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/metadata';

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

  return (
    <>
      <ProductHero
        title={t('title')}
        lead={t('lead')}
        screen="labOrders"
        hasClients={canQuote(clients.allevia)}
      />

      <section id="overview">
        <div className="page-container">
          <AnimatedContent className="split" stagger>
            <h2>{t('visitTitle')}</h2>
            <p className="lead">{t('visitLead')}</p>
          </AnimatedContent>
          <VisitSteps
            steps={visitSteps.map((step) => ({
              id: step.screen,
              title: step.title[locale],
              text: step.text[locale],
              screen: <ProductScreen id={step.screen} />,
            }))}
          />
        </div>
      </section>

      <section className="section-night" id="modules">
        <div className="page-container">
          <AnimatedContent as="h2">{t('beyond')}</AnimatedContent>
          <AnimatedContent as="ul" className="modules" stagger>
            <li>
              <h3>{financeModule.title[locale]}</h3>
              <p className="lead">{financeModule.text[locale]}</p>
              <div className="panel-screen" inert>
                <ProductScreen id="journal" />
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
          </AnimatedContent>
        </div>
      </section>

      <Testimonial client={clients.allevia} id="clients" />

      <Faq title={t('faqTitle')} faqs={medcareFaqs} />

      <Closing />
    </>
  );
}
