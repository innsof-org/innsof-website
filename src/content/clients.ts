import { isLive } from '@/config/site';

/**
 * Client words from the old site (docs/content), cut to whole sentences and otherwise unchanged.
 * Set `approved` to true once the client has agreed to be named and quoted, and to show its logo. Until then the quote shows
 * only before launch, and never on the live site.
 */
export type Client = {
  name: string;
  logo: string;
  product: string;
  href: string;
  text: string;
  /** How long the client said it had used the product, in its words on the old site. Shown as "over N years". */
  years?: number;
  approved: boolean;
};

export const clients = {
  rafHealthcare: {
    name: 'Raf Healthcare',
    logo: '/images/clients/raf-healthcare.png',
    product: 'Pharma',
    href: '/products/pharma',
    text: 'Since we have multiple outlets and distribution channels, we were finding it a bit difficult to manage it efficiently. All this changed once we implemented Innsof Pharma.',
    approved: false,
  },
  allevia: {
    name: 'Allevia Clinic',
    logo: '/images/clients/allevia.png',
    product: 'Medcare',
    href: '/products/medcare',
    text: 'It has helped us in reducing the wait time for patients and advance the queue smoothly, both for doctor consultations, and for sample collection.',
    years: 5,
    approved: false,
  },
  oxotronix: {
    name: 'Oxotronix',
    logo: '/images/clients/oxotronix.png',
    product: 'ERP',
    href: '/products',
    text: 'It helps us to manage our stock better, track orders and deliveries, and helps us keep our customers happy. It has definitely helped us work faster and saved duplication of work.',
    approved: false,
  },
  wellcare: {
    name: 'Wellcare Pharmacy Qatar',
    logo: '/images/clients/wellcare.png',
    product: 'Pharma',
    href: '/products/pharma',
    text: 'They listened to what we wanted, what our goals were, and what our problems were, and then they showed us how they would resolve our pain points.',
    years: 10,
    approved: false,
  },
  rafPharmacy: {
    name: 'Raf Pharmacy',
    logo: '/images/clients/raf-pharmacy.png',
    product: 'Pharma',
    href: '/products/pharma',
    text: 'The Innsof team was very accommodating of our requirements and we have been able to ensure accurate order capturing and timely delivery of medicines thanks to the software.',
    approved: false,
  },
} satisfies Record<string, Client>;

export const canQuote = (client: Client) => client.approved || !isLive;

export const quotedClients = Object.values(clients).filter(canQuote);
