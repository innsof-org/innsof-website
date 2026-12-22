import { useLocale, useTranslations } from 'next-intl';
import { type PolicyName, policies } from '@/content/policies';
import { formatDate } from '@/lib/dates';

/** Marks what Innsof still has to decide, so nobody mistakes a draft for the final text. */
const withGaps = (text: string) =>
  text
    .split(/(\[TO CONFIRM[^\]]*\])/)
    .map((part) => (part.startsWith('[TO CONFIRM') ? <mark key={part}>{part}</mark> : part));

export function PolicyPage({ name }: { name: PolicyName }) {
  const t = useTranslations('policy');
  const locale = useLocale();
  const { lead, updated, approved, sections } = policies[name];
  return (
    <article className="article policy">
      <div className="page-container">
        <h1>{t(name)}</h1>
        <p className="lead">{locale === 'en' ? lead : t('inEnglish')}</p>
        <time dateTime={updated}>{t('updated', { date: formatDate(updated, locale) })}</time>
        {!approved && <p className="policy-draft">{t('draft')}</p>}
        <div className="policy-columns" lang="en" dir="ltr">
          <nav aria-label="On this page">
            <ul>
              {sections.map(({ id, title }) => (
                <li key={id}>
                  <a href={`#${id}`}>{title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="article-body">
            {sections.map(({ id, title, blocks }) => (
              <section key={id} id={id}>
                <h2>{title}</h2>
                {blocks.map((block) =>
                  'text' in block ? (
                    <p key={block.text}>{withGaps(block.text)}</p>
                  ) : (
                    <ul key={block.list[0]}>
                      {block.list.map((item) => (
                        <li key={item}>{withGaps(item)}</li>
                      ))}
                    </ul>
                  ),
                )}
              </section>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
