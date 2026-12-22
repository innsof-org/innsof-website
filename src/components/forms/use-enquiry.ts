'use client';

import {
  type FocusEvent,
  type FormEvent,
  useActionState,
  useEffect,
  useRef,
  useState,
  useTransition,
} from 'react';
import { sendEnquiry } from '@/actions/enquiry';
import { type EnquiryKind, type EnquiryState, idle, readForm } from '@/lib/enquiry';

/**
 * State for the demo and contact forms. Without JavaScript the form posts to the server and
 * `posted` holds the answer. With it, `submit` checks first, then sends without leaving the page.
 */
export function useEnquiry(kind: EnquiryKind) {
  const [posted, formAction] = useActionState(sendEnquiry, idle);
  const [answer, setAnswer] = useState<EnquiryState>();
  const [found, setFound] = useState<string[]>();
  const [dirty, setDirty] = useState(false);
  const [pending, startTransition] = useTransition();
  const form = useRef<HTMLFormElement>(null);

  const state = answer ?? posted;
  const errors = found ?? state.errors;
  const unsaved = dirty && state.status !== 'sent';

  useEffect(() => {
    if (!unsaved) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    addEventListener('beforeunload', warn);
    return () => removeEventListener('beforeunload', warn);
  }, [unsaved]);

  const read = () => readForm(kind, new FormData(form.current ?? undefined));

  /** Shows what is wrong in these fields and moves to the first one. True when all are right. */
  const check = (names?: readonly string[]) => {
    const wrong = read().errors.filter((name) => !names || names.includes(name));
    setFound(wrong);
    const first = form.current?.elements.namedItem(wrong[0] ?? '');
    if (first instanceof HTMLElement) first.focus();
    return wrong.length === 0;
  };

  const send = () => {
    const data = new FormData(form.current ?? undefined);
    startTransition(async () => {
      const result = await sendEnquiry(idle, data).catch((): EnquiryState => ({ ...idle, status: 'failed' }));
      setAnswer(result);
      setFound(result.errors);
    });
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!pending && check()) send();
  };

  /** After a first try, a field is checked again when the person leaves it. */
  const recheck = (event: FocusEvent<HTMLFormElement>) => {
    const name = (event.target as unknown as HTMLInputElement).name;
    if (!found || !name) return;
    const isWrong = read().errors.includes(name);
    setFound((now = []) => [...now.filter((item) => item !== name), ...(isWrong ? [name] : [])]);
  };

  return {
    state,
    errors,
    pending,
    check,
    submit,
    formProps: {
      ref: form,
      action: formAction,
      noValidate: true,
      onBlur: recheck,
      onChange: () => setDirty(true),
    },
  };
}
