import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArticleCards } from '@/components/sections/article-cards';
import { Closing } from '@/components/sections/closing';
import { articles } from '@/content/articles';
import type { Locale } from '@/i18n/routing';
import { formatDate } from '@/lib/dates';
import { pageMetadata } from '@/lib/metadata';

type Props = PageProps<'/[locale]/blog/[slug]'>;

export const dynamicParams = false;
export const generateStaticParams = () => articles.filter(({ body }) => body).map(({ slug }) => ({ slug }));

async function load(params: Props['params']) {
  const { locale, slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article?.body) notFound();
  return { locale: locale as Locale, article, body: article.body };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, article, body } = await load(params);
  const first = body.find((block) => 'text' in block);
  return pageMetadata({
    locale,
    path: `/blog/${article.slug}`,
    title: `${article.title} | Innsof`,
    description: first?.text.split('. ')[0] ?? article.title,
    image: `/images/articles/${article.slug}.png`,
  });
}

export default async function ArticlePage({ params }: Props) {
  const { locale, article, body } = await load(params);
  setRequestLocale(locale);
  const t = await getTranslations('blog');
  return (
    <>
      <article className="article">
        <div className="page-container">
          <h1>
            <bdi lang="en">{article.title}</bdi>
          </h1>
          {article.date && <time dateTime={article.date}>{formatDate(article.date, locale)}</time>}
          {locale !== 'en' && <p className="lead">{t('inEnglish')}</p>}
          <Image
            src={`/images/articles/${article.slug}.png`}
            alt=""
            width={1280}
            height={720}
            sizes="(width < 90rem) 100vw, 1312px"
            priority
          />
          <div className="article-body" lang="en" dir="ltr">
            {body.map((block) => {
              if ('heading' in block) return <h2 key={block.heading}>{block.heading}</h2>;
              if ('text' in block) return <p key={block.text}>{block.text}</p>;
              return (
                <ul key={block.list[0]}>
                  {block.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            })}
          </div>
          {article.linkedIn && (
            <p>
              <a href={article.linkedIn}>{t('firstPublished')}</a>
            </p>
          )}
        </div>
      </article>
      <section className="articles">
        <div className="page-container">
          <h2>{t('more')}</h2>
          <ArticleCards articles={articles.filter((item) => item !== article).slice(0, 3)} layout="even" />
        </div>
      </section>
      <Closing kind="company" />
    </>
  );
}
