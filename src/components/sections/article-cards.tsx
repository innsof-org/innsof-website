import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import type { Article } from '@/content/articles';
import { Link } from '@/i18n/routing';
import { formatDate } from '@/lib/dates';

type ArticleCardsProps = {
  articles: Article[];
  /** "lead" makes the first card twice as wide. "even" sets three equal cards in a row. */
  layout: 'lead' | 'even';
  /** 2 when no heading stands above the cards. */
  headingLevel?: 2 | 3;
};

export function ArticleCards({ articles, layout, headingLevel = 3 }: ArticleCardsProps) {
  const t = useTranslations('blog');
  const locale = useLocale();
  const Title = `h${headingLevel}` as const;
  return (
    <ul className={`article-cards is-${layout}`}>
      {articles.map(({ slug, title, date, linkedIn, body }, i) => {
        const card = (
          <>
            <Image
              src={`/images/articles/${slug}.png`}
              alt=""
              width={1280}
              height={720}
              sizes={`(width < 60rem) 100vw, ${layout === 'even' ? 420 : i === 0 ? 640 : 320}px`}
            />
            <Title>
              <bdi lang="en">{title}</bdi>
            </Title>
            <p>
              {date && <time dateTime={date}>{formatDate(date, locale)}</time>}
              {!body && <span>{t('onLinkedIn')}</span>}
            </p>
          </>
        );
        return (
          <li key={slug}>
            {body ? <Link href={`/blog/${slug}`}>{card}</Link> : <a href={linkedIn}>{card}</a>}
          </li>
        );
      })}
    </ul>
  );
}
