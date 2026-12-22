'use client';

import { ChevronDown, CircleAlert, LoaderCircle } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { type ComponentProps, type ReactNode, useRef, useState } from 'react';
import { SalesLink } from '@/components/actions';
import { site } from '@/config/site';
import type { Option } from '@/content/enquiry';
import { cvTypes } from '@/lib/cv';
import { type EnquiryKind, type EnquiryState, kindField, trapField } from '@/lib/enquiry';

type FormMessage =
  | 'business'
  | 'branches'
  | 'subject'
  | 'name'
  | 'email'
  | 'mobile'
  | 'company'
  | 'country'
  | 'message'
  | 'cv';

type FieldProps = {
  name: FormMessage;
  state: EnquiryState;
  errors: string[];
  optional?: boolean;
  /** Another label from the messages, when the field's own doesn't fit. */
  label?: 'personalEmail';
};

function Field({
  name,
  errors,
  optional,
  label,
  children,
}: Omit<FieldProps, 'state'> & { children: (props: ControlProps) => ReactNode }) {
  const t = useTranslations('form');
  const isWrong = errors.includes(name);
  const errorId = `${name}-error`;
  return (
    <div className={`form-field is-${name}`}>
      <label htmlFor={name}>
        {t(`fields.${label ?? name}`)} {optional && <span>{t('optional')}</span>}
      </label>
      {children({
        id: name,
        name,
        required: !optional,
        'aria-invalid': isWrong || undefined,
        'aria-describedby': isWrong ? errorId : undefined,
      })}
      <div className="form-slot">
        {isWrong && (
          <p className="form-error" id={errorId}>
            <CircleAlert className="icon" aria-hidden="true" />
            {t(`errors.${name}`)}
          </p>
        )}
      </div>
    </div>
  );
}

type ControlProps = {
  id: string;
  name: string;
  required: boolean;
  'aria-invalid'?: boolean;
  'aria-describedby'?: string;
};

export function TextField({ state, ...field }: FieldProps & { maxLength: number } & ComponentProps<'input'>) {
  const { name, errors, optional, label, ...input } = field;
  return (
    <Field name={name} errors={errors} optional={optional} label={label}>
      {(props) => <input dir="auto" defaultValue={state.values[name]?.[0]} {...input} {...props} />}
    </Field>
  );
}

export function MessageField({ state, ...field }: FieldProps) {
  return (
    <Field {...field}>
      {(props) => (
        <textarea
          dir="auto"
          rows={5}
          maxLength={2000}
          defaultValue={state.values[field.name]?.[0]}
          {...props}
        />
      )}
    </Field>
  );
}

export function SelectField({
  state,
  options,
  autoComplete,
  ...field
}: FieldProps & { options: Option[]; autoComplete?: string }) {
  const t = useTranslations('form');
  const locale = useLocale();
  return (
    <Field {...field}>
      {(props) => (
        <div className="form-select">
          <select autoComplete={autoComplete} defaultValue={state.values[field.name]?.[0] ?? ''} {...props}>
            <option value="" disabled>
              {t('choose')}
            </option>
            {options.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label[locale]}
              </option>
            ))}
          </select>
          <ChevronDown className="icon" aria-hidden="true" />
        </div>
      )}
    </Field>
  );
}

/** The real file input lies invisibly over the box, so clicking and dropping a file both work. */
export function CvField({ state, ...field }: FieldProps) {
  const t = useTranslations('form');
  const locale = useLocale();
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File>();
  const size = new Intl.NumberFormat(locale === 'ar' ? 'ar-QA-u-nu-latn' : 'en', {
    style: 'unit',
    unit: 'megabyte',
    maximumFractionDigits: 1,
  });
  const remove = () => {
    if (!input.current) return;
    input.current.value = '';
    setFile(undefined);
    input.current.focus();
  };
  return (
    <Field {...field}>
      {(props) => (
        <div className="form-file">
          <input
            ref={input}
            type="file"
            accept={cvTypes.join()}
            onChange={(event) => setFile(event.target.files?.[0])}
            {...props}
            aria-describedby={['cv-chosen', props['aria-describedby']].filter(Boolean).join(' ')}
          />
          <p id="cv-chosen">
            {file ? (
              <>
                <bdi>{file.name}</bdi> <span>{size.format(Math.max(file.size / 1024 ** 2, 0.1))}</span>
              </>
            ) : (
              t('chooseCv')
            )}
          </p>
          {file && (
            <button type="button" onClick={remove}>
              {t('removeCv')}
            </button>
          )}
        </div>
      )}
    </Field>
  );
}

/** The two fields people never see. See `kindField` and `trapField`. */
export function HiddenFields({ kind }: { kind: EnquiryKind }) {
  return (
    <>
      <input type="hidden" name={kindField} value={kind} />
      <div className="form-trap" aria-hidden="true">
        <label>
          Leave this empty
          <input name={trapField} tabIndex={-1} autoComplete="off" />
        </label>
      </div>
    </>
  );
}

/** Says that the form couldn't be sent. Always on the page, so screen readers announce the change. */
export function FormStatus({ state }: { state: EnquiryState }) {
  const t = useTranslations('form');
  const { status } = state;
  return (
    <div className="form-status" aria-live="polite">
      {(status === 'failed' || status === 'limited') && (
        <p className="form-error">
          <CircleAlert className="icon" aria-hidden="true" />
          <span>
            {t.rich(status, {
              email: () => (
                <a href={`mailto:${site.email}`}>
                  <bdi dir="ltr">{site.email}</bdi>
                </a>
              ),
            })}
          </span>
        </p>
      )}
    </div>
  );
}

type SubmitButtonProps = {
  pending: boolean;
  /** Orange is for "Request a demo" only. See DESIGN.md section 1. */
  demo?: boolean;
  children: ReactNode;
};

/** Stays focusable while sending, so keyboard users keep their place if it fails. */
export function SubmitButton({ pending, demo, children }: SubmitButtonProps) {
  const t = useTranslations('form');
  return (
    <button
      type="submit"
      className={demo ? 'button button-primary' : 'button button-secondary'}
      aria-disabled={pending}
    >
      {pending && <LoaderCircle className="icon form-spinner" aria-hidden="true" />}
      {pending ? t('sending') : children}
    </button>
  );
}

/** Takes the form's place once it is sent, and takes the focus with it. */
export function Sent({ title, text, sales }: { title: string; text: string; sales?: boolean }) {
  return (
    <div className="form-sent">
      <h2 tabIndex={-1} ref={(heading) => heading?.focus()}>
        {title}
      </h2>
      <p className="lead">{text}</p>
      {sales && <SalesLink className="button button-secondary" />}
    </div>
  );
}
