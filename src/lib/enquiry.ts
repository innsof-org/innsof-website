import { z } from 'zod';
import { choices, type Option } from '@/content/enquiry';
import { isCv } from './cv';

/** The rules for every form. The browser and the server use the same ones. */
const text = (max: number) => z.string().trim().min(1).max(max);
const optionalText = (max: number) => z.string().trim().max(max).default('');
const oneOf = (options: Option[]) => z.enum(options.map(({ id }) => id));
const mobile = z
  .string()
  .trim()
  .max(24)
  .regex(/^\+?[\d\s().-]+$/)
  .refine((value) => value.replace(/\D/g, '').length >= 7);

/** Fields stand in the order the forms show them, because focus goes to the first wrong one. */
const schemas = {
  demo: z.object({
    business: oneOf(choices.business),
    branches: oneOf(choices.branches),
    products: z.array(oneOf(choices.products)).max(choices.products.length),
    name: text(100),
    company: text(100),
    email: z.email().max(200),
    mobile,
    country: oneOf(choices.country),
    message: optionalText(2000),
  }),
  contact: z.object({
    name: text(100),
    company: optionalText(100),
    email: z.email().max(200),
    mobile: mobile.or(z.literal('')),
    subject: oneOf(choices.subject),
    message: text(2000),
  }),
  application: z.object({
    role: oneOf(choices.role),
    name: text(100),
    mobile,
    email: z.email().max(200),
    cv: z.custom<File>(isCv),
    message: optionalText(2000),
  }),
};

export type EnquiryKind = keyof typeof schemas;
export type EnquiryState = {
  status: 'idle' | 'invalid' | 'limited' | 'failed' | 'sent';
  errors: string[];
  /** What the person typed, so that a page loaded without JavaScript can show it again. */
  values: Record<string, string[]>;
};

export const idle: EnquiryState = { status: 'idle', errors: [], values: {} };

/**
 * Tells the server which form was sent. Don't use `sendEnquiry.bind(null, kind)` in a component instead:
 * a form posted without JavaScript then makes React render forever, which freezes the whole server.
 */
export const kindField = 'kind';

/** People never see this field. Programs that fill in every field do. */
export const trapField = 'leave_empty';

export const isEnquiryKind = (kind: unknown): kind is EnquiryKind =>
  typeof kind === 'string' && Object.hasOwn(schemas, kind);

export function readForm(kind: EnquiryKind, form: FormData) {
  const fields = Object.keys(schemas[kind].shape);
  const values = Object.fromEntries(
    fields.map((name) => [name, form.getAll(name).filter((value) => typeof value === 'string')]),
  );
  const input = Object.fromEntries(
    fields.map((name) => [name, name === 'products' ? values[name] : (values[name]?.[0] ?? '').trim()]),
  );
  const result = schemas[kind].safeParse('cv' in input ? { ...input, cv: form.get('cv') } : input);
  const failed = new Set(result.success ? [] : result.error.issues.map((issue) => String(issue.path[0])));
  return {
    values,
    data: result.success ? (result.data as Record<string, string | string[] | File>) : undefined,
    /** Names of the wrong fields, in the order they appear. */
    errors: fields.filter((name) => failed.has(name)),
  };
}
