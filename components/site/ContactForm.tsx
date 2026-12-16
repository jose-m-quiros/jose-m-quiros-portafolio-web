'use client';

import { PROFILE_LINKS } from '@/lib/constants';
import type { Content } from '@/lib/types';
import { useState } from 'react';

const ENDPOINT = 'https://api.web3forms.com/submit';
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

export default function ContactForm({ copy }: { copy: Content['contact'] }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? '').trim();
    setStatus('sending');

    try {
      if (!ACCESS_KEY) throw new Error('NEXT_PUBLIC_WEB3FORMS_KEY is not configured.');

      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: field('name'),
          email: field('email'),
          subject: `[Portfolio] ${field('subject')}`,
          message: field('message'),
          botcheck: field('website'),
        }),
      });
      const result = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !result.success) {
        throw new Error(`Web3Forms ${response.status}: ${result.message ?? 'unknown error'}`);
      }

      form.reset();
      setStatus('success');
    } catch (error) {
      console.error('[contact]', error);
      setStatus('error');
    }
  };

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="trap" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="field">
        <label htmlFor="name">{copy.name}</label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          minLength={2}
          maxLength={80}
          required
        />
      </div>
      <div className="field">
        <label htmlFor="email">{copy.mail}</label>
        <input id="email" name="email" type="email" autoComplete="email" maxLength={160} required />
      </div>
      <div className="field field-wide">
        <label htmlFor="subject">{copy.subject}</label>
        <input id="subject" name="subject" type="text" minLength={3} maxLength={120} required />
      </div>
      <div className="field field-wide">
        <label htmlFor="message">{copy.message}</label>
        <p id="message-hint">{copy.messageHint}</p>
        <textarea
          id="message"
          name="message"
          rows={6}
          minLength={10}
          maxLength={2000}
          aria-describedby="message-hint"
          required
        />
      </div>
      <div className="field-wide form-end">
        <button type="submit" className="button button-solid" aria-disabled={status === 'sending'}>
          {status === 'sending' ? copy.sending : copy.send}
        </button>
        <p role="status" data-status={status}>
          {status === 'success' && copy.success}
          {status === 'error' && (
            <>
              {copy.error} <a href={`mailto:${PROFILE_LINKS.email}`}>{PROFILE_LINKS.email}</a>.
            </>
          )}
        </p>
      </div>
    </form>
  );
}
