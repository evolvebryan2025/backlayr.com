'use client';

import { useState, useCallback } from 'react';

type ServiceType =
  | 'Voice Agent'
  | 'Chatbot'
  | 'Automation'
  | 'Website'
  | 'CRM/GHL'
  | 'Custom AI'
  | 'Other';

type Timeline =
  | '1-2 weeks'
  | '2-4 weeks'
  | '4-8 weeks'
  | '6-12 weeks';

interface FormState {
  partnerName: string;
  partnerCompany: string;
  clientName: string;
  serviceType: ServiceType | '';
  scope: string;
  deliverables: string;
  upfrontFee: string;
  recurringFee: string;
  timeline: Timeline | '';
  startDate: string;
  specialTerms: string;
}

const SERVICE_TYPES: ServiceType[] = [
  'Voice Agent',
  'Chatbot',
  'Automation',
  'Website',
  'CRM/GHL',
  'Custom AI',
  'Other',
];

const TIMELINES: Timeline[] = [
  '1-2 weeks',
  '2-4 weeks',
  '4-8 weeks',
  '6-12 weeks',
];

const EMPTY_FORM: FormState = {
  partnerName: '',
  partnerCompany: '',
  clientName: '',
  serviceType: '',
  scope: '',
  deliverables: '',
  upfrontFee: '',
  recurringFee: '',
  timeline: '',
  startDate: '',
  specialTerms: '',
};

function formatDate(iso: string): string {
  if (!iso) return '[date not set]';
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function buildSOW(f: FormState): string {
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const deliverableLines = f.deliverables
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => `  • ${l}`)
    .join('\n');

  const fees =
    f.upfrontFee && f.recurringFee
      ? `$${f.upfrontFee} upfront + $${f.recurringFee}/mo recurring`
      : f.upfrontFee
      ? `$${f.upfrontFee} upfront (no recurring)`
      : f.recurringFee
      ? `$${f.recurringFee}/mo recurring (no upfront)`
      : '[fees not specified]';

  const terms = f.specialTerms.trim() || 'Standard Backlayr terms apply.';

  return `---
BACKLAYR — STATEMENT OF WORK
Date: ${today}
Partner: ${f.partnerName || '[partner name]'} / ${f.partnerCompany || '[company]'}
Client: ${f.clientName || '[end client]'}
---

SERVICE: ${f.serviceType || '[service type]'}

SCOPE:
${f.scope || '[scope description]'}

DELIVERABLES:
${deliverableLines || '  • [no deliverables listed]'}

FEES: ${fees}

TIMELINE: ${f.timeline || '[timeline]'} from ${formatDate(f.startDate)}

TERMS: ${terms}

---
Prepared by Backlayr · backlayr.com
"The build layer behind your brand."`;
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="font-mono text-xs uppercase tracking-widest text-mutedLime">
        {label}
      </label>
      {hint && <p className="font-body text-xs text-offWhite/40">{hint}</p>}
      {children}
    </div>
  );
}

const inputBase =
  'bg-nearBlack border border-mutedLime/30 rounded-lg px-4 py-2.5 font-body text-sm text-offWhite placeholder:text-offWhite/25 focus:outline-none focus:border-lime transition-colors duration-150 w-full';

export default function OrderFormPage() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [copied, setCopied] = useState(false);

  const set = useCallback(
    <K extends keyof FormState>(key: K, value: FormState[K]) => {
      setForm((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const sow = buildSOW(form);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(sow);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback: select text
    }
  };

  const handleDownload = () => {
    const blob = new Blob([sow], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const slug = (form.clientName || 'client').toLowerCase().replace(/\s+/g, '-');
    a.href = url;
    a.download = `backlayr-sow-${slug}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-dvh bg-nearBlack text-offWhite">
      {/* Header */}
      <header className="border-b border-mutedLime/30 px-6 py-5 md:px-10">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <a
            href="/"
            className="font-mono text-xs text-mutedLime hover:text-lime transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime rounded"
          >
            ← Internal
          </a>
          <span className="text-mutedLime/30">/</span>
          <span className="font-mono text-xs text-offWhite/60">SOW Generator</span>
        </div>
      </header>

      {/* Page title */}
      <div className="px-6 pt-10 pb-8 md:px-10">
        <div className="max-w-7xl mx-auto">
          <p className="font-mono text-xs uppercase tracking-widest text-mutedLime mb-3">T-01</p>
          <h1 className="font-display font-black text-3xl md:text-4xl text-offWhite tracking-tight">
            SOW Generator
          </h1>
          <p className="mt-2 font-body text-offWhite/50 text-sm">
            Fill the left panel. The document builds itself on the right.
          </p>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="px-6 pb-16 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">

          {/* LEFT — form */}
          <div className="bg-panel border border-mutedLime/20 rounded-xl p-6 md:p-8 flex flex-col gap-6">

            <fieldset className="flex flex-col gap-6">
              <legend className="font-mono text-xs uppercase tracking-widest text-mutedLime/50 mb-2">
                Parties
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Partner name">
                  <input
                    type="text"
                    value={form.partnerName}
                    onChange={(e) => set('partnerName', e.target.value)}
                    placeholder="Alex Rivera"
                    className={inputBase}
                  />
                </Field>
                <Field label="Partner company">
                  <input
                    type="text"
                    value={form.partnerCompany}
                    onChange={(e) => set('partnerCompany', e.target.value)}
                    placeholder="Apex Growth Co."
                    className={inputBase}
                  />
                </Field>
              </div>

              <Field label="End client name">
                <input
                  type="text"
                  value={form.clientName}
                  onChange={(e) => set('clientName', e.target.value)}
                  placeholder="Thornwood Dental"
                  className={inputBase}
                />
              </Field>
            </fieldset>

            <div className="border-t border-mutedLime/15" />

            <fieldset className="flex flex-col gap-6">
              <legend className="font-mono text-xs uppercase tracking-widest text-mutedLime/50 mb-2">
                Service
              </legend>

              <Field label="Service type">
                <select
                  value={form.serviceType}
                  onChange={(e) => set('serviceType', e.target.value as ServiceType)}
                  className={inputBase}
                >
                  <option value="" disabled>Select a service</option>
                  {SERVICE_TYPES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </Field>

              <Field label="Scope description" hint="What problem does this solve? What's in and out?">
                <textarea
                  value={form.scope}
                  onChange={(e) => set('scope', e.target.value)}
                  placeholder="Build a 24/7 AI voice receptionist that qualifies inbound leads for the dental practice. Handles appointment booking, FAQ, and escalation to front desk..."
                  rows={4}
                  className={`${inputBase} resize-y`}
                />
              </Field>

              <Field label="Deliverables" hint="One item per line.">
                <textarea
                  value={form.deliverables}
                  onChange={(e) => set('deliverables', e.target.value)}
                  placeholder={`Trained voice agent live on client phone number\nGHL pipeline + appointment triggers\nHandoff SOP document\n7-day post-launch support`}
                  rows={5}
                  className={`${inputBase} resize-y`}
                />
              </Field>
            </fieldset>

            <div className="border-t border-mutedLime/15" />

            <fieldset className="flex flex-col gap-6">
              <legend className="font-mono text-xs uppercase tracking-widest text-mutedLime/50 mb-2">
                Commercial
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Upfront fee ($)">
                  <input
                    type="number"
                    min="0"
                    value={form.upfrontFee}
                    onChange={(e) => set('upfrontFee', e.target.value)}
                    placeholder="3000"
                    className={inputBase}
                  />
                </Field>
                <Field label="Monthly recurring ($)" hint="Leave blank if none.">
                  <input
                    type="number"
                    min="0"
                    value={form.recurringFee}
                    onChange={(e) => set('recurringFee', e.target.value)}
                    placeholder="500"
                    className={inputBase}
                  />
                </Field>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Estimated timeline">
                  <select
                    value={form.timeline}
                    onChange={(e) => set('timeline', e.target.value as Timeline)}
                    className={inputBase}
                  >
                    <option value="" disabled>Select timeline</option>
                    {TIMELINES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Project start date">
                  <input
                    type="date"
                    value={form.startDate}
                    onChange={(e) => set('startDate', e.target.value)}
                    className={`${inputBase} [color-scheme:dark]`}
                  />
                </Field>
              </div>

              <Field label="Special terms" hint="Leave blank to use standard Backlayr terms.">
                <textarea
                  value={form.specialTerms}
                  onChange={(e) => set('specialTerms', e.target.value)}
                  placeholder="Payment due before kickoff. Revisions capped at 2 rounds..."
                  rows={3}
                  className={`${inputBase} resize-y`}
                />
              </Field>
            </fieldset>
          </div>

          {/* RIGHT — live preview */}
          <div className="lg:sticky lg:top-6 flex flex-col gap-4">
            <div className="bg-panel border border-mutedLime/20 rounded-xl overflow-hidden">
              <div className="border-b border-mutedLime/15 px-6 py-4 flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-mutedLime">
                  Preview
                </span>
                <span className="font-mono text-xs text-offWhite/30">Live output</span>
              </div>
              <pre className="px-6 py-6 font-mono text-xs text-offWhite/80 leading-relaxed whitespace-pre-wrap break-words overflow-x-auto max-h-[600px] overflow-y-auto">
                {sow}
              </pre>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="flex-1 bg-lime text-nearBlack font-display font-black text-sm rounded-lg px-4 py-3 hover:opacity-90 active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-nearBlack"
              >
                {copied ? 'Copied.' : 'Copy to clipboard'}
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="flex-1 bg-panel text-offWhite font-display font-black text-sm rounded-lg px-4 py-3 border border-mutedLime hover:border-lime hover:text-lime active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-nearBlack"
              >
                Download .txt
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
