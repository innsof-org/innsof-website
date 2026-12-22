'use server';

import { headers } from 'next/headers';
import { choices } from '@/content/enquiry';
import { type EnquiryState, idle, isEnquiryKind, kindField, readForm, trapField } from '@/lib/enquiry';
import { isLimited } from '@/lib/rate-limit';
import { sendEmail } from '@/lib/send-email';

const labels: Record<string, string> = {
  business: 'Business',
  products: 'Products',
  branches: 'Branches',
  subject: 'Subject',
  name: 'Name',
  email: 'Email',
  mobile: 'Mobile',
  company: 'Company',
  country: 'Country',
  message: 'Message',
};

function describe(name: string, value: string | string[]) {
  const options = choices[name as keyof typeof choices];
  const words = [value].flat().map((id) => options?.find((item) => item.id === id)?.label.en ?? id);
  return `${labels[name] ?? name}: ${words.join(', ') || '-'}`;
}

/** Checks an enquiry again on the server and emails it to Innsof. Anyone can call this, so nothing is trusted. */
export async function sendEnquiry(_: EnquiryState, form: FormData): Promise<EnquiryState> {
  const kind = form instanceof FormData && form.get(kindField);
  if (!isEnquiryKind(kind)) return { ...idle, status: 'failed' };
  if (form.get(trapField)) return { ...idle, status: 'sent' };

  const { data, errors, values } = readForm(kind, form);
  if (!data) return { status: 'invalid', errors, values };

  const visitor = (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  if (isLimited(visitor)) return { status: 'limited', errors: [], values };

  const from = `${data.company || data.name}`.replace(/\s+/g, ' ');
  const sent = await sendEmail({
    subject: kind === 'demo' ? `Demo request from ${from}` : `Website message from ${from}`,
    text: Object.entries(data)
      .map(([name, value]) => describe(name, value))
      .join('\n'),
    replyTo: String(data.email),
  });
  return sent ? { ...idle, status: 'sent' } : { status: 'failed', errors: [], values };
}
