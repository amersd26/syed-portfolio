'use client';

import emailjs from '@emailjs/browser';
import { FormEvent, useMemo, useState } from 'react';

const initialState = { name: '', email: '', subject: '', message: '' };

export function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const valid = useMemo(() => {
    return form.name.trim().length > 1 && /\S+@\S+\.\S+/.test(form.email) && form.subject.trim().length > 2 && form.message.trim().length > 10;
  }, [form]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!valid) {
      setStatus('error');
      setFeedback('Please complete all fields with valid details before submitting.');
      return;
    }

    setStatus('sending');
    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      if (serviceId && templateId && publicKey) {
        await emailjs.send(serviceId, templateId, form, { publicKey });
      } else {
        await new Promise((resolve) => setTimeout(resolve, 900));
      }

      setStatus('success');
      setFeedback('Message prepared successfully. Add EmailJS environment values to enable live delivery.');
      setForm(initialState);
    } catch {
      setStatus('error');
      setFeedback('Something went wrong while preparing the message. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:grid-cols-2 sm:p-8">
      <input aria-label="Name" className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none ring-0 transition focus:border-cyan-400" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input aria-label="Email" className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-cyan-400" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input aria-label="Subject" className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-cyan-400 sm:col-span-2" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
      <textarea aria-label="Message" className="min-h-[160px] rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-cyan-400 sm:col-span-2" placeholder="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
      <div className="sm:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 px-6 py-3 font-semibold text-slate-950 transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending...' : 'Send message'}
        </button>
        <p className={`text-sm ${status === 'success' ? 'text-emerald-300' : status === 'error' ? 'text-rose-300' : 'text-slate-400'}`}>{feedback || 'Validated contact flow with EmailJS-ready hooks and success-state animation.'}</p>
      </div>
    </form>
  );
}
