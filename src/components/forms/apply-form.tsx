'use client';

import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { CvField, FormStatus, HiddenFields, MessageField, Sent, SubmitButton, TextField } from './fields';
import { useEnquiry } from './use-enquiry';

/** `job` is a slug from `jobs`, or "general" when the person isn't applying for a listed role. */
export function ApplyForm({ job, note }: { job: string; note: ReactNode }) {
  const t = useTranslations('form');
  const { state, errors, pending, submit, formProps } = useEnquiry('application');
  const field = { state, errors };

  if (state.status === 'sent') return <Sent title={t('applySent')} text={t('applySentText')} />;
  return (
    <form className="form" {...formProps} onSubmit={submit}>
      <div className="form-grid">
        <TextField {...field} name="name" autoComplete="name" maxLength={100} />
        <TextField {...field} name="mobile" type="tel" autoComplete="tel" dir="ltr" maxLength={24} />
        <TextField
          {...field}
          name="email"
          label="personalEmail"
          type="email"
          autoComplete="email"
          dir="ltr"
          spellCheck={false}
          maxLength={200}
        />
        <CvField {...field} name="cv" />
        <MessageField {...field} name="message" optional />
      </div>
      <input type="hidden" name="role" value={job} />
      <HiddenFields kind="application" />
      <FormStatus state={state} />
      <SubmitButton pending={pending}>{t('applySend')}</SubmitButton>
      {note}
    </form>
  );
}
