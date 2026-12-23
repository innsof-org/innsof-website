import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { AnimatedContent } from '@/components/react-bits/animated-content';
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
    <AnimatedContent as="ul" className={`article-cards is-${layout}`} stagger>
      {articles.map(({ slug, title, date, linkedIn, body }, i) => {
        const card = (
          <>
            <span className="article-cover">
              <Image
                src={`/images/articles/${slug}.png`}
                alt=""
                width={1280}
                height={720}
                sizes={`(width < 60rem) 100vw, ${layout === 'even' ? 420 : i === 0 ? 640 : 320}px`}
              />
            </span>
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
    </AnimatedContent>
  );
}
