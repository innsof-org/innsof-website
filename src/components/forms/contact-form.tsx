'use client';

import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { choices } from '@/content/enquiry';
import { FormStatus, HiddenFields, MessageField, SelectField, Sent, SubmitButton, TextField } from './fields';
import { useEnquiry } from './use-enquiry';

export function ContactForm({ note }: { note: ReactNode }) {
  const t = useTranslations('form');
  const { state, errors, pending, submit, formProps } = useEnquiry('contact');
  const field = { state, errors };

  if (state.status === 'sent') return <Sent title={t('contactSent')} text={t('contactSentText')} />;
  return (
    <form className="form" {...formProps} onSubmit={submit}>
      <div className="form-grid">
        <TextField {...field} name="name" autoComplete="name" maxLength={100} />
        <TextField {...field} name="company" autoComplete="organization" maxLength={100} optional />
        <TextField
          {...field}
          name="email"
          type="email"
          autoComplete="email"
          dir="ltr"
          spellCheck={false}
          maxLength={200}
        />
        <TextField {...field} name="mobile" type="tel" autoComplete="tel" dir="ltr" maxLength={24} optional />
        <SelectField {...field} name="subject" options={choices.subject} />
        <MessageField {...field} name="message" />
      </div>
      <HiddenFields kind="contact" />
      <FormStatus state={state} />
      <SubmitButton pending={pending}>{t('send')}</SubmitButton>
      {note}
    </form>
  );
}
