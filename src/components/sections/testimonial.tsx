import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { AnimatedContent } from '@/components/react-bits/animated-content';
import { type Client, canQuote } from '@/content/clients';

type TestimonialProps = { client: Client; id?: string; children?: ReactNode };

/** Real client words only, shown in the language they were given in. Hidden if the client may not be quoted. */
export function Testimonial({ client, id, children }: TestimonialProps) {
  const t = useTranslations('testimonial');
  if (!canQuote(client)) return null;
  return (
    <section className="testimonial" id={id}>
      <div className="page-container">
        <AnimatedContent as="figure">
          <blockquote lang="en" dir="ltr">
            “{client.text}”
          </blockquote>
          <figcaption>
            <b>{client.name}</b>
            <span>{t('uses', { product: client.product })}</span>
          </figcaption>
        </AnimatedContent>
        {children}
      </div>
    </section>
  );
}
