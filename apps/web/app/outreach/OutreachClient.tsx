'use client';

import React, { useState } from 'react';

type OutreachItem = {
  id: string;
  title: string;
  file: string;
  type: string;
  description: string;
  content: string;
};

type GroupedItems = Record<string, OutreachItem[]>;

const TYPE_ORDER = ['DM', 'Email', 'Sequence', 'Script'];

const TYPE_LABELS: Record<string, string> = {
  DM: 'Direct Messages',
  Email: 'Email Templates',
  Sequence: 'Follow-Up Sequences',
  Script: 'Call Scripts',
};

const PILL_STYLES: Record<string, string> = {
  DM: 'bg-[#1a1f14] text-[#C6FB3A] border border-[#9BBF2E]',
  Email: 'bg-[#1a1f14] text-[#EEF1E8] border border-[#9BBF2E]',
  Sequence: 'bg-[#1a1f14] text-[#9BBF2E] border border-[#9BBF2E]',
  Script: 'bg-[#1a1f14] text-[#EEF1E8] border border-[#9BBF2E]',
};

function TypePill({ type }: { type: string }) {
  const style = PILL_STYLES[type] ?? PILL_STYLES['Email'];
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-0.5 font-mono text-xs font-medium tracking-wide ${style}`}
    >
      {type}
    </span>
  );
}

function TemplateCard({ item }: { item: OutreachItem }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(item.content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <article className="bg-[#12150F] border border-[#9BBF2E] rounded-xl overflow-hidden transition-colors duration-150 hover:border-[#C6FB3A]">
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="mb-2">
              <TypePill type={item.type} />
            </div>
            <h3 className="font-display font-black text-[#EEF1E8] text-lg leading-tight mb-1">
              {item.title}
            </h3>
            <p className="font-body text-sm text-[#9BBF2E] leading-relaxed">
              {item.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-5">
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-display font-bold text-sm bg-[#C6FB3A] text-[#0A0C0A] border-2 border-[#C6FB3A] transition-all duration-150 hover:bg-opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FB3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12150F]"
            aria-expanded={open}
          >
            {open ? 'Collapse' : 'View template'}
          </button>

          <a
            href={`/outreach/${item.id}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-display font-bold text-sm bg-[#12150F] text-[#EEF1E8] border-2 border-[#9BBF2E] transition-all duration-150 hover:border-[#C6FB3A] hover:text-[#C6FB3A] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FB3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12150F]"
          >
            Full page
          </a>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#9BBF2E]">
          <div className="flex items-center justify-between px-6 py-3 bg-[#0A0C0A]">
            <span className="font-mono text-xs text-[#9BBF2E] uppercase tracking-widest">
              {item.file}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="font-mono text-xs text-[#9BBF2E] hover:text-[#C6FB3A] transition-colors duration-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C6FB3A] rounded"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <div className="px-6 py-5 overflow-x-auto">
            <pre className="font-mono text-sm text-[#EEF1E8] whitespace-pre-wrap leading-relaxed">
              {item.content}
            </pre>
          </div>
        </div>
      )}
    </article>
  );
}

export default function OutreachClient({ items }: { items: OutreachItem[] }) {
  const grouped: GroupedItems = {};

  for (const item of items) {
    if (!grouped[item.type]) {
      grouped[item.type] = [];
    }
    grouped[item.type].push(item);
  }

  return (
    <main className="min-h-dvh bg-[#0A0C0A] pb-24">
      {/* Header */}
      <header className="border-b border-[#9BBF2E] px-6 py-5 flex items-center gap-4">
        <a
          href="/"
          className="font-mono text-xs text-[#9BBF2E] hover:text-[#C6FB3A] transition-colors duration-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C6FB3A] rounded"
        >
          backlayr.com
        </a>
        <span className="text-[#9BBF2E] text-xs">/</span>
        <span className="font-mono text-xs text-[#EEF1E8]">outreach</span>

        <div className="ml-auto">
          <span className="inline-flex items-center rounded-full px-3 py-0.5 font-mono text-xs font-medium tracking-wide bg-[#C6FB3A] text-[#0A0C0A] border border-[#C6FB3A]">
            INTERNAL
          </span>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 pt-14">
        {/* Page heading */}
        <div className="mb-12">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#9BBF2E]">
            Outreach Library
          </span>
          <h1 className="font-display font-black text-[#EEF1E8] text-4xl md:text-5xl leading-tight mt-3 mb-4">
            Copy-paste outreach.<br />
            <span className="text-[#C6FB3A]">No rewriting required.</span>
          </h1>
          <p className="font-body text-[#9BBF2E] text-base leading-relaxed max-w-xl">
            Every template is written for a specific moment in the sales motion. Pick the right one, swap the brackets, send.
          </p>
        </div>

        {/* Stat bar */}
        <div className="grid grid-cols-3 gap-px bg-[#9BBF2E] border border-[#9BBF2E] rounded-xl overflow-hidden mb-14">
          {[
            { value: items.length.toString(), label: 'Templates' },
            { value: Object.keys(grouped).length.toString(), label: 'Formats' },
            { value: '15 min', label: 'Discovery script' },
          ].map(({ value, label }) => (
            <div
              key={label}
              className="bg-[#12150F] px-6 py-5 flex flex-col gap-1"
            >
              <span className="font-display font-black text-2xl text-[#C6FB3A]">
                {value}
              </span>
              <span className="font-mono text-xs text-[#9BBF2E] uppercase tracking-widest">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Template groups */}
        <div className="flex flex-col gap-14">
          {TYPE_ORDER.filter((t) => grouped[t]).map((type) => (
            <section key={type}>
              <div className="flex items-center gap-4 mb-6">
                <h2 className="font-display font-black text-[#EEF1E8] text-xl">
                  {TYPE_LABELS[type] ?? type}
                </h2>
                <div className="flex-1 h-px bg-[#9BBF2E]" aria-hidden="true" />
                <span className="font-mono text-xs text-[#9BBF2E]">
                  {grouped[type].length}
                </span>
              </div>

              <div className="flex flex-col gap-4">
                {grouped[type].map((item) => (
                  <TemplateCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
