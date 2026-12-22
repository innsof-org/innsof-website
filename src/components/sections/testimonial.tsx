import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';

type Quote = { client: string; product: string; text: string };

/** Real client words only, shown in the language they were given in. */
export function Testimonial({ quote, id, children }: { quote: Quote; id?: string; children?: ReactNode }) {
  const t = useTranslations('testimonial');
  return (
    <section className="testimonial" id={id}>
      <div className="page-container">
        <figure>
          <blockquote lang="en" dir="ltr">
            “{quote.text}”
          </blockquote>
          <figcaption>
            <b>{quote.client}</b>
            <span>{t('uses', { product: quote.product })}</span>
          </figcaption>
        </figure>
        {children}
      </div>
    </section>
  );
}
