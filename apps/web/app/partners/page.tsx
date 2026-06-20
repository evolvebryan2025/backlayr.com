'use client';

import { Eyebrow, Pill } from '@backlayr/ui';
import React, { useState, useTransition } from 'react';
import { submitPartnerDeal, type PartnerFormData } from './actions';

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

function Select(props: React.SelectHTMLAttributes<HTMLSelectElement> & { children: React.ReactNode }) {
  return (
    <select
      {...props}
      className={`${fieldBase} appearance-none cursor-pointer`}
    >
      {props.children}
    </select>
  );
}

function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`${fieldBase} resize-none`} />;
}

// ─── Empty / success state ────────────────────────────────────────────────────

function SuccessState() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-24 gap-6 max-w-lg mx-auto">
      <div className="w-14 h-14 rounded-full bg-panel border-2 border-lime flex items-center justify-center">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20 6 9 17l-5-5" stroke="#C6FB3A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <h2 className="font-display font-black text-3xl text-offWhite tracking-tight">Application received.</h2>
      <p className="font-body text-offWhite opacity-70 leading-relaxed">
        We review every application and respond within 48 hours. Check your inbox at the email you submitted.
      </p>
      <p className="font-mono text-xs text-mutedLime">
        Questions? Email <a href="mailto:hello@backlayr.com" className="text-lime hover:underline">hello@backlayr.com</a>
      </p>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const emptyForm: PartnerFormData = {
  partnerName: '',
  partnerCompany: '',
  endClientRef: '',
  serviceType: '',
  scopeDescription: '',
  budgetRange: '',
  timeline: '',
  partnerEmail: '',
};

export default function PartnersPage() {
  const [form, setForm] = useState<PartnerFormData>(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function set(field: keyof PartnerFormData) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);
    startTransition(async () => {
      const result = await submitPartnerDeal(form);
      if (result.success) {
        setSubmitted(true);
      } else {
        setServerError(result.error ?? 'Something went wrong.');
      }
    });
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-nearBlack">
        <SuccessState />
      </main>
    );
  }

  return (
    <main className="bg-nearBlack min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

        {/* Header */}
        <div className="mb-12">
          <Eyebrow>Partner intake</Eyebrow>
          <h1
            className="mt-4 font-display font-black text-offWhite tracking-tight leading-tight"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            Submit a deal.<br />
            <span className="text-lime">We'll price it within 24 hours.</span>
          </h1>
          <p className="mt-5 font-body text-offWhite opacity-60 leading-relaxed">
            Fill in what you know. We'll follow up if we need anything else before sending a wholesale quote.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Pill variant="outline">No commitment to proceed</Pill>
            <Pill variant="outline">Confidential</Pill>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-7">

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="partnerName">Your name</Label>
              <Input
                id="partnerName"
                name="partnerName"
                type="text"
                required
                placeholder="Alex Rivera"
                value={form.partnerName}
                onChange={set('partnerName')}
                autoComplete="name"
              />
            </div>
            <div>
              <Label htmlFor="partnerCompany">Your company</Label>
              <Input
                id="partnerCompany"
                name="partnerCompany"
                type="text"
                required
                placeholder="Apex Agency"
                value={form.partnerCompany}
                onChange={set('partnerCompany')}
                autoComplete="organization"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="endClientRef">Who is this deal for? <span className="normal-case opacity-60">(optional)</span></Label>
            <Input
              id="endClientRef"
              name="endClientRef"
              type="text"
              placeholder="e.g. 'dental clinic in Austin' — no need for exact name"
              value={form.endClientRef}
              onChange={set('endClientRef')}
            />
          </div>

          <div>
            <Label htmlFor="serviceType">Service type</Label>
            <Select
              id="serviceType"
              name="serviceType"
              required
              value={form.serviceType}
              onChange={set('serviceType')}
            >
              <option value="" disabled>Select a category</option>
              <option value="voice-agent">Voice Agent</option>
              <option value="chatbot">Chatbot</option>
              <option value="automation">Automation</option>
              <option value="website">Website</option>
              <option value="crm-ghl">CRM / GHL Build</option>
              <option value="custom-ai">Custom AI System</option>
              <option value="other">Other</option>
            </Select>
          </div>

          <div>
            <Label htmlFor="scopeDescription">What needs to be built</Label>
            <Textarea
              id="scopeDescription"
              name="scopeDescription"
              required
              rows={5}
              placeholder="Describe the system as you understand it — what it should do, what it connects to, what the client expects at delivery."
              value={form.scopeDescription}
              onChange={set('scopeDescription')}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="budgetRange">Estimated budget range</Label>
              <Select
                id="budgetRange"
                name="budgetRange"
                required
                value={form.budgetRange}
                onChange={set('budgetRange')}
              >
                <option value="" disabled>Select a range</option>
                <option value="under-1k">Under $1,000</option>
                <option value="1k-5k">$1,000 – $5,000</option>
                <option value="5k-15k">$5,000 – $15,000</option>
                <option value="15k-plus">$15,000+</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="timeline">Timeline needed</Label>
              <Select
                id="timeline"
                name="timeline"
                required
                value={form.timeline}
                onChange={set('timeline')}
              >
                <option value="" disabled>Select a timeline</option>
                <option value="asap">ASAP</option>
                <option value="2-4-weeks">2–4 weeks</option>
                <option value="1-3-months">1–3 months</option>
                <option value="flexible">Flexible</option>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="partnerEmail">Your email</Label>
            <Input
              id="partnerEmail"
              name="partnerEmail"
              type="email"
              required
              placeholder="alex@apexagency.com"
              value={form.partnerEmail}
              onChange={set('partnerEmail')}
              autoComplete="email"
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
            {isPending ? 'Submitting…' : 'Submit deal →'}
          </button>

          <p className="text-center font-mono text-xs text-mutedLime">
            We respond within 48 hours. No obligation to proceed after receiving a quote.
          </p>
        </form>
      </div>
    </main>
  );
}
