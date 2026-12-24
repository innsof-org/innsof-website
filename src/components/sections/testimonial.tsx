import type { ReactNode } from 'react';
import { AnimatedContent } from '@/components/react-bits/animated-content';
import { type Client, canQuote } from '@/content/clients';
import { ClientUse } from './client-use';

type TestimonialProps = { client: Client; id?: string; children?: ReactNode };

/** Real client words only, shown in the language they were given in. Hidden if the client may not be quoted. */
export function Testimonial({ client, id, children }: TestimonialProps) {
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
            <span>
              <ClientUse client={client} />
            </span>
          </figcaption>
        </AnimatedContent>
        {children}
      </div>
    </section>
  );
}
