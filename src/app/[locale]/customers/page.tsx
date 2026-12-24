import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Headline } from '@/components/headline';
import { AnimatedContent } from '@/components/react-bits/animated-content';
import { ClientUse } from '@/components/sections/client-use';
import { Closing } from '@/components/sections/closing';
import { quotedClients } from '@/content/clients';
import { Link, type Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/metadata';

type Props = PageProps<'/[locale]/customers'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'customers' });
  return pageMetadata({ locale, path: '/customers', title: t('metaTitle'), description: t('lead') });
}

export default async function CustomersPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  if (!quotedClients.length) notFound();
  const t = await getTranslations();
  return (
    <>
      <section className="hero is-text">
        <div className="page-container">
          <Headline text={t('customers.title')} />
          <div className="ht">
            <p className="lead">{t('customers.lead')}</p>
          </div>
        </div>
      </section>
      <section className="clients">
        <div className="page-container">
          <AnimatedContent as="ul" stagger>
            {quotedClients.map((client) => (
              <li key={client.name}>
                <div>
                  <h2 lang="en">{client.name}</h2>
                  <Link href={client.href}>
                    <ClientUse client={client} />
                  </Link>
                </div>
                <blockquote lang="en" dir="ltr">
                  “{client.text}”
                </blockquote>
              </li>
            ))}
          </AnimatedContent>
        </div>
      </section>
      <Closing kind="company" />
    </>
  );
}
