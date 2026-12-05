'use client';
import { useId, useState } from 'react';
import { COPY, type Lang } from '@/content/copy';
import { Arrow } from './ui';

type Status = 'idle' | 'sending' | 'success' | 'error' | 'rate-limited' | 'invalid-email';

export default function ContactForm({ lang }: { lang: Lang }) {
  const c = COPY[lang].contact;
  const id = useId();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  // Honeypot: off-screen, real visitors never fill it.
  const [company, setCompany] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || status === 'sending') return;
    setStatus('sending');
    try {
      const res = await fetch('/api/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, company }),
      });
      if (res.status === 429) return setStatus('rate-limited');
      if (res.status === 400 && (await res.json().catch(() => null))?.error === 'Invalid email') {
        return setStatus('invalid-email');
      }
      if (!res.ok) return setStatus('error');
      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col items-start gap-5 py-6" role="status">
        <p className="display text-[1.6rem] leading-snug">{c.success}</p>
        <button type="button" className="btn btn-ghost" onClick={() => setStatus('idle')}>
          {c.again}
        </button>
      </div>
    );
  }

  const problem =
    status === 'error' ? c.error : status === 'rate-limited' ? c.rateLimited : status === 'invalid-email' ? c.invalidEmail : null;

  return (
    <form onSubmit={submit} className="space-y-3" noValidate>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">{c.name}</span>
          <input className="field" placeholder={c.name} value={name} maxLength={120} autoComplete="name" onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="block">
          <span className="sr-only">{c.email}</span>
          <input
            className="field"
            type="email"
            placeholder={c.email}
            value={email}
            autoComplete="email"
            aria-invalid={status === 'invalid-email'}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
      </div>
      <label className="block">
        <span className="sr-only">{c.message}</span>
        <textarea
          className="field min-h-[9rem] resize-y"
          placeholder={c.message}
          value={message}
          maxLength={4000}
          required
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-co`}>Company</label>
        <input id={`${id}-co`} tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
      </div>
      <div className="flex flex-wrap items-center gap-4 pt-4">
        <button type="submit" className="btn disabled:opacity-50" disabled={status === 'sending' || !message.trim()}>
          {status === 'sending' ? c.sending : c.send} <Arrow />
        </button>
        {problem ? (
          <p className="text-[0.95rem] text-clay" role="alert">
            {problem}
          </p>
        ) : null}
      </div>
    </form>
  );
}
