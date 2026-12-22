'use client';

import SubmitButton, { type SubmitStatus } from '@/components/site/SubmitButton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { PROFILE_LINKS } from '@/lib/constants';
import { submitContact } from '@/lib/contact';
import { SPRING, swap } from '@/lib/motion';
import { contactSchema } from '@/lib/schemas';
import type { ContactField, Content } from '@/lib/types';
import { cn } from '@/lib/utils';
import { AnimatePresence } from 'framer-motion';
import * as m from 'framer-motion/m';
import { Check } from 'lucide-react';
import { useRef, useState } from 'react';

const FIELDS: readonly ContactField[] = ['name', 'email', 'subject', 'message'];
const EMPTY = { name: '', email: '', subject: '', message: '', website: '' };

type Values = typeof EMPTY;
type Failure = 'failed' | 'limited';

/** Campos que no cumplen el contrato que también aplica la ruta /api/contact. */
function invalidFields(values: Values): Set<ContactField> {
  const parsed = contactSchema.safeParse(values);
  if (parsed.success) return new Set();
  return new Set(
    FIELDS.filter((field) => parsed.error.issues.some(({ path }) => path[0] === field))
  );
}

export default function ContactForm({ copy }: { copy: Content['contact'] }) {
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<ReadonlySet<ContactField>>(new Set());
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [failure, setFailure] = useState<Failure | null>(null);

  const change = (field: keyof Values, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (status === 'error') setStatus('idle');
    // Un error visible se retira en cuanto el campo queda bien.
    if (errors.size) {
      const invalid = invalidFields(next);
      setErrors(new Set([...errors].filter((name) => invalid.has(name))));
    }
  };

  const check = (field: ContactField) => {
    if (!values[field] || !invalidFields(values).has(field)) return;
    setErrors(new Set([...errors, field]));
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;

    const invalid = invalidFields(values);
    setErrors(invalid);
    setFailure(null);
    const [first] = invalid;
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus('sending');
    const outcome = await submitContact(values);
    if (outcome === 'sent') {
      setStatus('success');
      setValues(EMPTY);
    } else {
      setStatus('error');
      setFailure(outcome);
    }
  };

  const fieldProps = (field: ContactField) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    required: true,
    'aria-invalid': errors.has(field),
    'aria-describedby': cn(
      field === 'message' && 'contact-message-hint',
      errors.has(field) && `contact-${field}-error`
    ),
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      change(field, event.target.value),
    onBlur: () => check(field),
  });

  const renderError = (field: ContactField) => (
    <div className="min-h-7 pt-1.5 text-sm text-fault">
      <AnimatePresence initial={false}>
        {errors.has(field) && (
          <m.p
            id={`contact-${field}-error`}
            variants={swap}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {copy.errors[field]}
          </m.p>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === 'success' ? (
          <m.div
            key="sent"
            role="status"
            variants={swap}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="flex min-h-[34rem] flex-col items-start justify-center"
          >
            <m.span
              aria-hidden="true"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ ...SPRING.ui, delay: 0.15 }}
              className="grid size-14 place-items-center rounded-full border border-ok/40 text-ok"
            >
              <Check size={24} strokeWidth={2} />
            </m.span>
            <p className="mt-7 text-heading font-medium">{copy.sent.title}</p>
            <p className="mt-2 max-w-[42ch] text-steel">{copy.sent.text}</p>
            <Button variant="outline" className="mt-8" onClick={() => setStatus('idle')}>
              {copy.sent.again}
            </Button>
          </m.div>
        ) : (
          <m.form
            key="form"
            ref={form}
            noValidate
            onSubmit={submit}
            variants={swap}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="grid gap-x-5 gap-y-2 sm:grid-cols-2"
          >
            <div className="absolute -left-[100vw] size-px overflow-hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={(event) => change('website', event.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="contact-name" className="mb-2 block">
                {copy.fields.name}
              </Label>
              <Input {...fieldProps('name')} type="text" autoComplete="name" maxLength={80} />
              {renderError('name')}
            </div>
            <div>
              <Label htmlFor="contact-email" className="mb-2 block">
                {copy.fields.email}
              </Label>
              <Input
                {...fieldProps('email')}
                type="email"
                inputMode="email"
                autoComplete="email"
                maxLength={160}
              />
              {renderError('email')}
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="contact-subject" className="mb-2 block">
                {copy.fields.subject}
              </Label>
              <Input {...fieldProps('subject')} type="text" autoComplete="off" maxLength={120} />
              {renderError('subject')}
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="contact-message" className="block">
                {copy.fields.message}
              </Label>
              <p id="contact-message-hint" className="mt-0.5 mb-2 text-sm text-mist">
                {copy.messageHint}
              </p>
              <Textarea {...fieldProps('message')} rows={6} maxLength={2000} />
              {renderError('message')}
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:col-span-2">
              <SubmitButton status={status} copy={copy.submit} className="max-sm:w-full" />
              <p role="status" className="min-w-0 flex-1 basis-60 text-[0.95rem] text-fault">
                {failure === 'limited' && copy.limited}
                {failure === 'failed' && (
                  <>
                    {copy.failed}{' '}
                    <a
                      href={`mailto:${PROFILE_LINKS.email}`}
                      className="break-all underline underline-offset-4"
                    >
                      {PROFILE_LINKS.email}
                    </a>
                    .
                  </>
                )}
              </p>
            </div>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
