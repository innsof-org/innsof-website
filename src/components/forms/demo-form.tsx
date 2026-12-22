'use client';

import { useLocale, useTranslations } from 'next-intl';
import { type FormEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { choices } from '@/content/enquiry';
import { isPointer } from '@/lib/pointer';
import { FormStatus, HiddenFields, MessageField, SelectField, Sent, SubmitButton, TextField } from './fields';
import { useEnquiry } from './use-enquiry';

const firstStep = ['business', 'products', 'branches'] as const;

const inSecondStep = () => new URLSearchParams(location.search).get('step') === '2';

/** Two steps. The second is in the address, so the browser's Back button returns to the first. */
export function DemoForm({ note }: { note: ReactNode }) {
  const t = useTranslations('form');
  const locale = useLocale();
  const { state, errors, pending, check, submit, formProps } = useEnquiry('demo');
  // An answer posted before the page was ready opens on the step it is about.
  const [step, setStep] = useState(() =>
    state.status === 'idle' || firstStep.some((name) => errors.includes(name)) ? 1 : 2,
  );
  /** Which way a pressed button leads. Unset for the keyboard and the browser's own buttons, which change the step at once. */
  const [move, setMove] = useState<'next' | 'back'>();
  const isBackPressed = useRef(false);
  const firstTitle = useRef<HTMLHeadingElement>(null);
  const secondTitle = useRef<HTMLHeadingElement>(null);
  const lastStep = useRef(step);
  const field = { state, errors };
  const isSent = state.status === 'sent';

  useEffect(() => {
    // A reload starts again at the first step, so the address has to as well.
    if (inSecondStep()) history.replaceState(null, '', location.pathname);
    const onBack = () => {
      setMove(isBackPressed.current ? 'back' : undefined);
      isBackPressed.current = false;
      setStep(inSecondStep() ? 2 : 1);
    };
    addEventListener('popstate', onBack);
    return () => removeEventListener('popstate', onBack);
  }, []);

  useEffect(() => {
    if (step === 2) secondTitle.current?.focus();
    else if (lastStep.current === 2) firstTitle.current?.focus();
    lastStep.current = step;
  }, [step]);

  useEffect(() => {
    if (isSent) history.replaceState(null, '', location.pathname);
  }, [isSent]);

  const next = (withMotion: boolean) => {
    if (!check(firstStep)) return;
    history.pushState(null, '', '?step=2');
    setMove(withMotion ? 'next' : undefined);
    setStep(2);
  };
  const back = (withMotion: boolean) => {
    if (inSecondStep()) {
      isBackPressed.current = withMotion;
      history.back();
      return;
    }
    setMove(withMotion ? 'back' : undefined);
    setStep(1);
  };
  const onSubmit = (event: FormEvent) => {
    if (step === 2) return submit(event);
    event.preventDefault();
    next(false);
  };

  if (isSent) return <Sent title={t('demoSent')} text={t('demoSentText')} sales />;
  return (
    <form className="form" {...formProps} onSubmit={onSubmit} data-move={move}>
      {/* Without JavaScript both steps show as one form. */}
      <noscript>
        <style>{'.form-step{display:block!important}.form-next,.form-back{display:none!important}'}</style>
      </noscript>

      <div className={step === 1 ? 'form-step is-on' : 'form-step'}>
        <p className="form-progress">{t('step', { step: 1 })}</p>
        <h2 tabIndex={-1} ref={firstTitle}>
          {t('businessTitle')}
        </h2>
        <div className="form-grid">
          <SelectField {...field} name="business" options={choices.business} />
          <SelectField {...field} name="branches" options={choices.branches} />
          <fieldset className="form-choices">
            <legend>
              {t('fields.products')} <span>{t('optional')}</span>
            </legend>
            {choices.products.map((item) => (
              <label key={item.id}>
                <input
                  type="checkbox"
                  name="products"
                  value={item.id}
                  defaultChecked={state.values.products?.includes(item.id)}
                />
                <bdi lang="en">{item.label[locale]}</bdi>
              </label>
            ))}
          </fieldset>
        </div>
        <button
          type="button"
          className="button button-primary form-next"
          onClick={(event) => next(isPointer(event))}
        >
          {t('continue')}
        </button>
      </div>

      <div className={step === 2 ? 'form-step is-on' : 'form-step'}>
        <p className="form-progress">{t('step', { step: 2 })}</p>
        <h2 tabIndex={-1} ref={secondTitle}>
          {t('youTitle')}
        </h2>
        <div className="form-grid">
          <TextField {...field} name="name" autoComplete="name" maxLength={100} />
          <TextField {...field} name="company" autoComplete="organization" maxLength={100} />
          <TextField
            {...field}
            name="email"
            type="email"
            autoComplete="email"
            dir="ltr"
            spellCheck={false}
            maxLength={200}
          />
          <TextField {...field} name="mobile" type="tel" autoComplete="tel" dir="ltr" maxLength={24} />
          <SelectField {...field} name="country" options={choices.country} />
          <MessageField {...field} name="message" optional />
        </div>
        <HiddenFields kind="demo" />
        <FormStatus state={state} />
        <div className="actions">
          <SubmitButton pending={pending} demo>
            {t('demoSend')}
          </SubmitButton>
          <button
            type="button"
            className="button button-secondary form-back"
            onClick={(event) => back(isPointer(event))}
          >
            {t('back')}
          </button>
        </div>
        {note}
      </div>
    </form>
  );
}
