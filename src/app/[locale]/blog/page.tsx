import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { SplitText } from '@/components/react-bits/split-text';
import { ArticleCards } from '@/components/sections/article-cards';
import { Closing } from '@/components/sections/closing';
import { articles } from '@/content/articles';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/metadata';

type Props = PageProps<'/[locale]/blog'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'blog' });
  return pageMetadata({ locale, path: '/blog', title: t('metaTitle'), description: t('lead') });
}

export default async function BlogPage({ params }: Props) {
  setRequestLocale((await params).locale as Locale);
  const t = await getTranslations('blog');
  return (
    <>
      <section className="blog">
        <div className="page-container">
          <h1>
            <SplitText text={t('title')} />
          </h1>
          <p className="lead">{t('lead')}</p>
          <ArticleCards articles={articles} layout="even" headingLevel={2} />
        </div>
      </section>
      <Closing />
    </>
  );
}
