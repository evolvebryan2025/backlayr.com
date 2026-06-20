'use client';

import { Eyebrow, Pill, Button } from '@backlayr/ui';
import React, { useState, useEffect, useCallback } from 'react';

// ─── Slide definitions ────────────────────────────────────────────────────────

const slides = [
  // 0 — Cover
  {
    label: 'Cover',
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center gap-8 px-6">
        <Pill variant="outline">Partner Deck · 2025</Pill>
        <h1
          className="font-display font-black text-offWhite tracking-tight leading-tight"
          style={{ fontSize: 'clamp(3.5rem, 9vw, 8rem)' }}
        >
          BACK<span className="text-lime">LAYR</span>
        </h1>
        <p className="font-mono text-mutedLime text-lg tracking-widest uppercase">
          The build layer behind your brand.
        </p>
        <div
          className="mt-4 w-16 h-px bg-lime"
          aria-hidden="true"
        />
        <p className="font-body text-offWhite opacity-50 text-sm">
          Confidential · For partner use only
        </p>
      </div>
    ),
  },

  // 1 — The Problem
  {
    label: 'The Problem',
    content: (
      <div className="flex flex-col justify-center h-full max-w-3xl mx-auto px-6 gap-10">
        <Eyebrow>The problem</Eyebrow>
        <h2
          className="font-display font-black text-offWhite tracking-tight leading-tight"
          style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
        >
          You can close the deal.<br />
          <span className="text-lime">You just can't build it fast enough.</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { stat: '73%', label: 'of agency owners say delivery capacity limits their close rate' },
            { stat: '6 wks', label: 'average time to hire a vetted AI engineer' },
            { stat: '$0', label: 'revenue from deals you had to decline or delay' },
          ].map(({ stat, label }) => (
            <div key={stat} className="bg-panel border border-mutedLime rounded-xl p-6">
              <div className="font-display font-black text-3xl text-lime mb-2">{stat}</div>
              <p className="font-body text-sm text-offWhite opacity-60 leading-relaxed">{label}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  // 2 — The Solution
  {
    label: 'The Solution',
    content: (
      <div className="flex flex-col justify-center h-full max-w-3xl mx-auto px-6 gap-10">
        <Eyebrow>The solution</Eyebrow>
        <h2
          className="font-display font-black text-offWhite tracking-tight leading-tight"
          style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
        >
          White-label AI fulfillment.<br />
          <span className="text-lime">Backlayr builds. You deliver.</span>
        </h2>
        <p className="font-body text-offWhite opacity-70 text-lg leading-relaxed max-w-2xl">
          Submit a deal. Get a wholesale quote in 24 hours. We build the system invisibly under your brand. You deliver it, invoice it, and keep the margin. Your client never hears our name.
        </p>
        <div className="flex flex-wrap gap-3">
          {['No hiring', 'No subcontractor drama', 'No Backlayr branding', 'Flat wholesale pricing'].map((tag) => (
            <Pill key={tag} variant="outline">{tag}</Pill>
          ))}
        </div>
      </div>
    ),
  },

  // 3 — What We Build
  {
    label: 'What We Build',
    content: (
      <div className="flex flex-col justify-center h-full max-w-4xl mx-auto px-6 gap-10">
        <Eyebrow>Service categories</Eyebrow>
        <h2
          className="font-display font-black text-offWhite tracking-tight"
          style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}
        >
          Six things we build. All invisible.
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {[
            { name: 'Voice Agents', note: 'Inbound + outbound AI calling' },
            { name: 'Chatbots', note: 'Trained, deployed, integrated' },
            { name: 'Automation', note: 'n8n, Make, Zapier workflows' },
            { name: 'Websites', note: 'Fast, conversion-ready' },
            { name: 'CRM / GHL', note: 'Sub-accounts, pipelines, snapshots' },
            { name: 'Custom AI', note: 'Multi-agent, RAG, fine-tuned' },
          ].map(({ name, note }) => (
            <div
              key={name}
              className="bg-panel border border-mutedLime rounded-xl p-5 hover:border-lime transition-colors duration-150"
            >
              <div className="font-display font-black text-offWhite text-base mb-1">{name}</div>
              <div className="font-mono text-xs text-mutedLime">{note}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  // 4 — How It Works
  {
    label: 'How It Works',
    content: (
      <div className="flex flex-col justify-center h-full max-w-3xl mx-auto px-6 gap-10">
        <Eyebrow>The process</Eyebrow>
        <h2
          className="font-display font-black text-offWhite tracking-tight"
          style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}
        >
          Four steps. No surprises.
        </h2>
        <ol className="flex flex-col gap-5">
          {[
            { n: '01', t: 'Submit the deal', d: 'Use the partner portal. Include scope, timeline, and your target price.' },
            { n: '02', t: 'We scope and quote', d: 'Wholesale price back to you within 24 hours. You decide the markup.' },
            { n: '03', t: 'We build invisibly', d: '2–4 week delivery. No Backlayr branding. No client contact.' },
            { n: '04', t: 'You deliver', d: 'Present the finished system, collect payment, keep the margin.' },
          ].map(({ n, t, d }) => (
            <li key={n} className="flex items-start gap-5">
              <span className="font-mono text-lime text-sm w-8 flex-shrink-0 pt-0.5">{n}</span>
              <div>
                <div className="font-display font-black text-offWhite text-base">{t}</div>
                <div className="font-body text-sm text-offWhite opacity-60 mt-1 leading-relaxed">{d}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    ),
  },

  // 5 — Pricing Model
  {
    label: 'Pricing',
    content: (
      <div className="flex flex-col justify-center h-full max-w-3xl mx-auto px-6 gap-10">
        <Eyebrow>Pricing model</Eyebrow>
        <h2
          className="font-display font-black text-offWhite tracking-tight"
          style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}
        >
          Wholesale upfront.<br />
          <span className="text-lime">Recurring if it runs.</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="bg-panel border border-mutedLime rounded-xl p-7">
            <div className="font-mono text-xs text-mutedLime uppercase tracking-widest mb-3">Build fee</div>
            <div className="font-display font-black text-4xl text-offWhite mb-2">$X,000</div>
            <p className="font-body text-sm text-offWhite opacity-60 leading-relaxed">
              One-time wholesale price per project. You mark up to your retail rate. Typical partner margin: 40–60%.
            </p>
          </div>
          <div className="bg-panel border border-lime rounded-xl p-7">
            <div className="font-mono text-xs text-lime uppercase tracking-widest mb-3">Recurring</div>
            <div className="font-display font-black text-4xl text-offWhite mb-2">$X00<span className="text-2xl text-mutedLime">/mo</span></div>
            <p className="font-body text-sm text-offWhite opacity-60 leading-relaxed">
              Hosting, maintenance, and model costs for managed systems. Billed wholesale monthly.
            </p>
          </div>
        </div>
        <p className="font-mono text-xs text-mutedLime">
          * Exact figures shared after partner application review. Pricing scales with scope.
        </p>
      </div>
    ),
  },

  // 6 — What You Keep
  {
    label: 'What You Keep',
    content: (
      <div className="flex flex-col justify-center h-full max-w-3xl mx-auto px-6 gap-10">
        <Eyebrow>Partner terms</Eyebrow>
        <h2
          className="font-display font-black text-offWhite tracking-tight"
          style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}
        >
          Everything client-facing<br />
          <span className="text-lime">stays yours.</span>
        </h2>
        <div className="flex flex-col gap-4">
          {[
            { item: 'Your margin', detail: 'Set your own price. We never see what you charge your client.' },
            { item: 'Your brand', detail: 'Deliverables carry your name. Backlayr is invisible in every handoff.' },
            { item: 'Your relationship', detail: 'We have no contact with your client during or after the build.' },
            { item: 'Your IP ownership', detail: 'Everything we build for you transfers fully. No licensing clauses.' },
          ].map(({ item, detail }) => (
            <div key={item} className="flex items-start gap-4 py-4 border-b border-mutedLime last:border-0">
              <div className="w-2 h-2 rounded-full bg-lime flex-shrink-0 mt-2" aria-hidden="true" />
              <div>
                <div className="font-display font-black text-offWhite text-base">{item}</div>
                <div className="font-body text-sm text-offWhite opacity-60 mt-1">{detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  // 7 — Our Process
  {
    label: 'Our Process',
    content: (
      <div className="flex flex-col justify-center h-full max-w-3xl mx-auto px-6 gap-10">
        <Eyebrow>Delivery process</Eyebrow>
        <h2
          className="font-display font-black text-offWhite tracking-tight"
          style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}
        >
          Intake to handoff<br />
          <span className="text-lime">in 2–4 weeks.</span>
        </h2>
        <div className="flex flex-col gap-3">
          {[
            { phase: 'Intake', dur: 'Day 1', desc: 'Scope doc, access credentials, brand assets.' },
            { phase: 'Scope', dur: 'Day 1–2', desc: 'Architecture confirmed, edge cases flagged, timeline locked.' },
            { phase: 'Build', dur: 'Week 1–3', desc: 'Development with async update every 48 hours.' },
            { phase: 'QA', dur: 'Week 3–4', desc: 'Internal testing against agreed spec. You get the test log.' },
            { phase: 'Handoff', dur: 'Week 4', desc: 'Branded deliverable package with docs and handoff notes.' },
          ].map(({ phase, dur, desc }) => (
            <div key={phase} className="grid grid-cols-[80px_100px_1fr] gap-4 py-3 border-b border-mutedLime last:border-0 items-start">
              <div className="font-display font-black text-offWhite text-sm">{phase}</div>
              <div className="font-mono text-xs text-lime pt-0.5">{dur}</div>
              <div className="font-body text-sm text-offWhite opacity-60">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  // 8 — The Numbers
  {
    label: 'The Numbers',
    content: (
      <div className="flex flex-col justify-center h-full max-w-3xl mx-auto px-6 gap-10">
        <Eyebrow>Partner revenue model</Eyebrow>
        <h2
          className="font-display font-black text-offWhite tracking-tight"
          style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}
        >
          What the math looks like<br />
          <span className="text-lime">at scale.</span>
        </h2>
        <div className="bg-panel border border-mutedLime rounded-xl p-7 font-mono text-sm">
          <div className="flex flex-col gap-3 text-offWhite opacity-80">
            <div className="flex justify-between">
              <span>Active partners</span>
              <span className="text-lime">× 10</span>
            </div>
            <div className="flex justify-between">
              <span>Deals closed per partner / mo</span>
              <span className="text-lime">× 2</span>
            </div>
            <div className="flex justify-between">
              <span>Average partner margin per deal</span>
              <span className="text-lime">$3,000+</span>
            </div>
            <div className="border-t border-mutedLime pt-3 flex justify-between font-black text-offWhite">
              <span className="font-display">Combined partner revenue / mo</span>
              <span className="text-lime text-lg">$60,000+</span>
            </div>
          </div>
          <p className="mt-5 text-xs text-mutedLime leading-relaxed">
            Illustrative model. Actual results depend on deal size, margin, and volume. Partners report $2K–$15K+ per project.
          </p>
        </div>
      </div>
    ),
  },

  // 9 — Next Step
  {
    label: 'Next Step',
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center max-w-2xl mx-auto px-6 gap-8">
        <Eyebrow>Ready to start?</Eyebrow>
        <h2
          className="font-display font-black text-offWhite tracking-tight leading-tight"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
        >
          Apply to become<br />
          a <span className="text-lime">Backlayr partner.</span>
        </h2>
        <p className="font-body text-offWhite opacity-70 text-lg leading-relaxed">
          Tell us what you sell and what deals you're closing. We'll confirm fit within 48 hours and give you access to wholesale pricing.
        </p>
        <Button href="/partners" variant="primary" size="lg">
          Apply to Partner →
        </Button>
        <p className="font-mono text-xs text-mutedLime">
          backlayr.com/partners
        </p>
      </div>
    ),
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function PitchPage() {
  const [current, setCurrent] = useState(0);
  const total = slides.length;

  const prev = useCallback(() => setCurrent((c) => Math.max(0, c - 1)), []);
  const next = useCallback(() => setCurrent((c) => Math.min(total - 1, c + 1)), [total]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [prev, next]);

  const slide = slides[current];

  return (
    <div
      className="relative flex flex-col bg-nearBlack"
      style={{ minHeight: 'calc(100dvh - 64px)' }}
    >
      {/* Progress bar */}
      <div className="h-0.5 bg-panel w-full" aria-hidden="true">
        <div
          className="h-full bg-lime transition-all duration-300 ease-out"
          style={{ width: `${((current + 1) / total) * 100}%` }}
        />
      </div>

      {/* Slide area */}
      <div className="flex-1 flex flex-col">
        {/* Slide label row */}
        <div className="flex items-center justify-between px-6 pt-6 pb-2">
          <Eyebrow>{slide.label}</Eyebrow>
          <span className="font-mono text-xs text-mutedLime">
            {String(current + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>

        {/* Slide content */}
        <div className="flex-1 flex flex-col justify-center py-8">
          {slide.content}
        </div>
      </div>

      {/* Nav controls */}
      <div className="flex items-center justify-between px-6 py-6 border-t border-mutedLime">
        <button
          type="button"
          onClick={prev}
          disabled={current === 0}
          className="inline-flex items-center gap-2 font-mono text-sm text-offWhite opacity-60 hover:opacity-100 hover:text-lime disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime rounded"
          aria-label="Previous slide"
        >
          ← Prev
        </button>

        {/* Dot indicators */}
        <div className="flex gap-1.5" role="tablist" aria-label="Slide navigation">
          {slides.map((s, i) => (
            <button
              key={s.label}
              type="button"
              role="tab"
              aria-selected={i === current}
              aria-label={`Go to slide: ${s.label}`}
              onClick={() => setCurrent(i)}
              className={[
                'w-1.5 h-1.5 rounded-full transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime',
                i === current ? 'bg-lime w-4' : 'bg-mutedLime opacity-40 hover:opacity-100',
              ].join(' ')}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          disabled={current === total - 1}
          className="inline-flex items-center gap-2 font-mono text-sm text-offWhite opacity-60 hover:opacity-100 hover:text-lime disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime rounded"
          aria-label="Next slide"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
