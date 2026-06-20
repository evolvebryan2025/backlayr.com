'use client';

import { Eyebrow, Pill } from '@backlayr/ui';
import React, { useState, useTransition } from 'react';

// INTEGRATION: NEXT_PUBLIC_BOOKING_EMBED_URL
// INTEGRATION: NEXT_PUBLIC_CONTACT_WEBHOOK_URL

// ─── Field primitives ─────────────────────────────────────────────────────────

function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label
      htmlFor={htmlFor}
      className="block font-mono text-xs uppercase tracking-widest text-mutedLime mb-2"
    >
      {children}
    </label>
  );
}

const fieldBase =
  'w-full bg-nearBlack border border-mutedLime rounded-lg px-4 py-3 font-body text-sm text-offWhite placeholder-offWhite placeholder-opacity-30 focus:outline-none focus:border-lime focus:ring-1 focus:ring-lime transition-colors duration-150';

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={fieldBase} />;
}

function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`${fieldBase} resize-none`} />;
}

// ─── Contact form data ────────────────────────────────────────────────────────

interface ContactFormData {
  name: string;
  email: string;
  company: string;
  message: string;
}

const emptyForm: ContactFormData = { name: '', email: '', company: '', message: '' };

// ─── Calendar column ──────────────────────────────────────────────────────────

function CalendarColumn() {
  const embedUrl = process.env.NEXT_PUBLIC_BOOKING_EMBED_URL;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Eyebrow>Book a call</Eyebrow>
        <h2 className="mt-3 font-display font-black text-2xl text-offWhite tracking-tight leading-tight">
          Pick a time that works.
        </h2>
        <p className="mt-3 font-body text-sm text-offWhite opacity-60 leading-relaxed">
          30-minute intro call. We'll cover your use case, whether Backlayr is a fit, and what a first project could look like.
        </p>
      </div>

      {embedUrl ? (
        <iframe
          src={embedUrl}
          title="Book a call with Backlayr"
          className="w-full rounded-xl border border-mutedLime bg-panel"
          style={{ height: '580px' }}
          frameBorder="0"
          loading="lazy"
        />
      ) : (
        // Placeholder shown when env var is not set
        <div className="flex flex-col items-center justify-center rounded-xl border border-mutedLime bg-panel text-center gap-4 py-16 px-8">
          <div className="w-12 h-12 rounded-full border border-mutedLime flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" stroke="#9BBF2E" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M16 2v4M8 2v4M3 10h18" stroke="#9BBF2E" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="font-display font-black text-offWhite text-lg">Calendar not yet connected</div>
          <p className="font-body text-sm text-offWhite opacity-50 leading-relaxed max-w-xs">
            Set <span className="font-mono text-mutedLime">NEXT_PUBLIC_BOOKING_EMBED_URL</span> to your Cal.com or GHL embed URL.
          </p>
          <a
            href="mailto:hello@backlayr.com"
            className="mt-2 font-mono text-xs text-lime hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime rounded"
          >
            Or email us directly →
          </a>
        </div>
      )}
    </div>
  );
}

// ─── Contact form column ──────────────────────────────────────────────────────

function ContactForm() {
  const [form, setForm] = useState<ContactFormData>(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function set(field: keyof ContactFormData) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);

    startTransition(async () => {
      const webhookUrl = process.env.NEXT_PUBLIC_CONTACT_WEBHOOK_URL;

      if (!webhookUrl) {
        setServerError('Contact endpoint not configured. Email hello@backlayr.com directly.');
        return;
      }

      try {
        const res = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...form,
            submittedAt: new Date().toISOString(),
            source: 'backlayr.com/contact',
          }),
        });

        if (!res.ok) {
          setServerError('Submission failed. Try again or email hello@backlayr.com.');
          return;
        }

        setSubmitted(true);
      } catch {
        setServerError('Could not reach the contact endpoint. Try again shortly.');
      }
    });
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center text-center gap-6 py-16 px-8 rounded-xl border border-lime bg-panel">
        <div className="w-12 h-12 rounded-full bg-nearBlack border-2 border-lime flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" stroke="#C6FB3A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div>
          <h3 className="font-display font-black text-xl text-offWhite">Message sent.</h3>
          <p className="mt-2 font-body text-sm text-offWhite opacity-60 leading-relaxed">
            We read every message and reply within one business day.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Eyebrow>Send a message</Eyebrow>
        <h2 className="mt-3 font-display font-black text-2xl text-offWhite tracking-tight leading-tight">
          Prefer async? Write to us.
        </h2>
        <p className="mt-3 font-body text-sm text-offWhite opacity-60 leading-relaxed">
          Questions about fit, pricing, or what we can build. We reply within one business day.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <Label htmlFor="contact-name">Name</Label>
            <Input
              id="contact-name"
              name="name"
              type="text"
              required
              placeholder="Alex Rivera"
              value={form.name}
              onChange={set('name')}
              autoComplete="name"
            />
          </div>
          <div>
            <Label htmlFor="contact-email">Email</Label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              required
              placeholder="alex@agency.com"
              value={form.email}
              onChange={set('email')}
              autoComplete="email"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="contact-company">Company</Label>
          <Input
            id="contact-company"
            name="company"
            type="text"
            placeholder="Apex Agency"
            value={form.company}
            onChange={set('company')}
            autoComplete="organization"
          />
        </div>

        <div>
          <Label htmlFor="contact-message">Message</Label>
          <Textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            placeholder="Tell us what you're working on or what you'd like to know."
            value={form.message}
            onChange={set('message')}
          />
        </div>

        {serverError && (
          <p role="alert" className="font-mono text-sm text-lime bg-panel border border-lime rounded-lg px-4 py-3">
            {serverError}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="w-full inline-flex items-center justify-center bg-lime text-nearBlack font-display font-black text-base rounded-xl px-6 py-4 hover:bg-opacity-90 active:scale-[0.99] transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-nearBlack"
        >
          {isPending ? 'Sending…' : 'Send message →'}
        </button>
      </form>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ContactPage() {
  return (
    <main className="bg-nearBlack min-h-screen">
      {/* Page header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <Pill variant="outline">Get in touch</Pill>
        <h1
          className="mt-5 font-display font-black text-offWhite tracking-tight leading-tight"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          Two ways to reach us.
        </h1>
        <p className="mt-4 font-body text-offWhite opacity-60 text-lg leading-relaxed max-w-xl">
          Book a call to talk through a deal or ask questions, or send a message if async works better for you.
        </p>
      </div>

      {/* Two-column layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <CalendarColumn />
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
