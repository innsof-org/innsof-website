import { Minus, Plus } from 'lucide-react';
import { useLocale } from 'next-intl';
import type { Localized } from '@/content/types';

type FaqProps = { title: string; faqs: { question: Localized; answer: Localized }[] };

/** Questions and answers, repeated as structured data for search engines. */
export function Faq({ title, faqs }: FaqProps) {
  const locale = useLocale();
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question[locale],
      acceptedAnswer: { '@type': 'Answer', text: faq.answer[locale] },
    })),
  };
  return (
    <section className="faq" id="questions">
      <div className="page-container">
        <h2>{title}</h2>
        <ul>
          {faqs.map((faq, i) => (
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replaceAll('<', '\\u003c') }}
      />
    </section>
  );
}
