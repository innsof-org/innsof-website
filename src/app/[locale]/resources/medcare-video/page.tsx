import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Actions } from '@/components/actions';
import { ProductScreen } from '@/components/product-screens/library';
import { SplitText } from '@/components/react-bits/split-text';
import { Closing } from '@/components/sections/closing';
import { VisitSteps } from '@/components/sections/visit-steps';
import { visitWalkthrough } from '@/content/resources';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/metadata';

type Props = PageProps<'/[locale]/resources/medcare-video'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'medcareVisit' });
  return pageMetadata({
    locale,
    path: '/resources/medcare-video',
    title: t('title'),
    description: t('lead'),
  });
}

/** Printed QR codes lead here, so the address must stay. */
export default async function MedcareVisitPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations('medcareVisit');
  return (
    <>
      <section className="hero is-text">
        <div className="page-container">
          <h1>
            <SplitText text={t('title')} />
          </h1>
          <div className="ht">
            <p className="lead">{t('lead')}</p>
            <Actions />
          </div>
        </div>
      </section>
      <section>
        <div className="page-container">
          <h2>{t('steps')}</h2>
          <VisitSteps
            steps={visitWalkthrough.map((step) => ({
              id: step.screen,
              title: step.title[locale],
              text: step.text[locale],
              screen: <ProductScreen id={step.screen} />,
            }))}
          />
        </div>
      </section>
      <Closing />
    </>
  );
}
