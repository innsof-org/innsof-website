import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { DemoForm } from '@/components/forms/demo-form';
import { PrivacyNote } from '@/components/forms/privacy-note';
import { ProductScreen } from '@/components/product-screens/library';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/metadata';

type Props = PageProps<'/[locale]/demo'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'demo' });
  return pageMetadata({ locale, path: '/demo', title: t('metaTitle'), description: t('lead') });
}

export default async function DemoPage({ params }: Props) {
  setRequestLocale((await params).locale as Locale);
  const t = await getTranslations('demo');
  return (
    <section className="form-page">
      <div className="page-container">
        <div className="form-intro">
          <h1>{t('title')}</h1>
          <p className="lead">{t('lead')}</p>
        </div>
        <DemoForm note={<PrivacyNote />} />
        <div className="form-screen" inert>
          <ProductScreen id="till" />
        </div>
      </div>
    </section>
  );
}
