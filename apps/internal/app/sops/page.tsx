'use client';

import { useState } from 'react';

// ─── SOPs data ───────────────────────────────────────────────────────────────

interface SOP {
  code: string;
  title: string;
  owner: string;
  time: string;
  steps: string[];
}

const SOPS: SOP[] = [
  {
    code: 'SOP-01',
    title: 'Partner Intake → Scoping',
    owner: 'Account Lead',
    time: '24–48 hours',
    steps: [
      'Receive partner referral. Log contact details in GHL pipeline under "New Inquiry."',
      'Send intake form within 2 hours. Collect client name, business type, primary problem, and budget signal.',
      'Review intake. Identify service type and confirm it sits within Backlayr\'s core offers.',
      'Schedule 30-min scoping call with partner. Prepare a one-page brief with problem restatement and preliminary solution.',
      'After call: write scope summary, confirm deliverables, and move deal to "Scoped" stage in pipeline.',
    ],
  },
  {
    code: 'SOP-02',
    title: 'Deposit → Onboarding',
    owner: 'Account Lead + Ops',
    time: '24 hours after payment',
    steps: [
      'Confirm deposit receipt. Send automated payment confirmation via GHL.',
      'Create client folder in internal drive. Copy SOW into folder and tag with client slug.',
      'Send onboarding packet: Backlayr intro doc, asset request list, kickoff calendar invite.',
      'Log deal as "Active" in pipeline with start date, timeline, and assigned build lead.',
    ],
  },
  {
    code: 'SOP-03',
    title: 'Build Kickoff',
    owner: 'Build Lead',
    time: 'Day 1',
    steps: [
      'Review SOW with full build context. Flag any scope ambiguity before touching tools.',
      'Set up project environment: credentials in env file, workspace scaffolded, test environment live.',
      'Create internal task list mapped to SOW deliverables. Assign subtasks with day targets.',
      'Send partner a "build started" update — one sentence, no jargon. Include projected check-in date.',
      'Log first build-log entry. Note any discovered complexity or dependency that could affect timeline.',
    ],
  },
  {
    code: 'SOP-04',
    title: 'Weekly Build Check-In',
    owner: 'Build Lead',
    time: 'Weekly, same day each week',
    steps: [
      'Update internal task list: mark completed items, flag blockers, revise day targets if needed.',
      'Send partner a one-paragraph status update. Format: done this week / coming next week / anything needed from client.',
      'If timeline is at risk, escalate immediately — don\'t wait for the next check-in.',
    ],
  },
  {
    code: 'SOP-05',
    title: 'QA Process',
    owner: 'Build Lead + QA Reviewer',
    time: '1–2 days before delivery',
    steps: [
      'Run full QA checklist (see QA tab). Every item must pass before handoff is scheduled.',
      'Test all integrations end-to-end in a clean environment — not the build environment.',
      'Verify mobile responsiveness on at least two screen sizes if front-end work is included.',
      'Confirm all API keys and credentials are in environment variables, not hardcoded.',
      'Document any known limitations or edge cases in the handoff notes.',
      'Get sign-off from a second team member on CRITICAL items. Build lead cannot self-approve QA.',
    ],
  },
  {
    code: 'SOP-06',
    title: 'Client Handoff',
    owner: 'Account Lead',
    time: 'Delivery day',
    steps: [
      'Schedule handoff call with partner. Block 45 minutes minimum.',
      'Share credentials package via secure method — never plain text in email or chat.',
      'Walk partner through the build live. Show each deliverable against the SOW line item.',
      'Provide training notes or screen recording for anything the client will operate themselves.',
      'Collect written sign-off or email confirmation that deliverables are accepted.',
    ],
  },
  {
    code: 'SOP-07',
    title: 'Recurring Management Check',
    owner: 'Account Lead',
    time: 'Monthly',
    steps: [
      'Review active recurring deal: confirm integrations are running, no silent failures.',
      'Check in with partner — one message asking if the client has raised any concerns.',
      'Log health status in GHL pipeline. Flag any deal at risk of churn.',
      'Identify upsell or expansion opportunity if deal is healthy and client is active.',
    ],
  },
];

// ─── QA data ─────────────────────────────────────────────────────────────────

interface QAItem {
  id: string;
  category: string;
  label: string;
}

const QA_ITEMS: QAItem[] = [
  // Technical
  { id: 'tech-1', category: 'Technical', label: 'All integrations tested end-to-end in a clean environment' },
  { id: 'tech-2', category: 'Technical', label: 'Mobile responsive — tested at 375px and 768px minimum' },
  { id: 'tech-3', category: 'Technical', label: 'Page or tool loads in under 3 seconds on a standard connection' },
  { id: 'tech-4', category: 'Technical', label: 'Error states handled — no blank screens or unhandled exceptions' },
  { id: 'tech-5', category: 'Technical', label: 'All API keys and secrets stored in environment variables' },
  { id: 'tech-6', category: 'Technical', label: 'Security review complete — no exposed credentials, no public endpoints without auth' },
  // Design
  { id: 'design-1', category: 'Design', label: 'Colors match client or Backlayr brand spec — no off-brand values' },
  { id: 'design-2', category: 'Design', label: 'Typography is consistent — correct fonts, weights, and sizes throughout' },
  { id: 'design-3', category: 'Design', label: 'Responsive breakpoints tested and layout intact at all sizes' },
  { id: 'design-4', category: 'Design', label: 'Accessibility: sufficient color contrast, keyboard navigable, focus states visible' },
  { id: 'design-5', category: 'Design', label: 'No placeholder or dummy content remaining in the build' },
  // Delivery
  { id: 'del-1', category: 'Delivery', label: 'Documentation provided — what was built, how to use it, how to maintain it' },
  { id: 'del-2', category: 'Delivery', label: 'Credentials packaged securely and ready to transfer' },
  { id: 'del-3', category: 'Delivery', label: 'Training video or written walkthrough prepared for client-operated features' },
  { id: 'del-4', category: 'Delivery', label: 'Partner walkthrough call scheduled before handoff date' },
  { id: 'del-5', category: 'Delivery', label: 'Invoice sent and payment status confirmed before credentials release' },
  // Content
  { id: 'copy-1', category: 'Content', label: 'All copy reviewed for clarity — no jargon, no run-on sentences' },
  { id: 'copy-2', category: 'Content', label: 'No placeholder text (lorem ipsum, "TBD", "Coming soon") present' },
  { id: 'copy-3', category: 'Content', label: 'Client name spelled correctly and consistently throughout' },
  { id: 'copy-4', category: 'Content', label: 'Contact details, links, and CTAs accurate and tested' },
  { id: 'copy-5', category: 'Content', label: 'Legal or compliance copy (if required) reviewed and approved' },
];

const QA_CATEGORIES = ['Technical', 'Design', 'Delivery', 'Content'] as const;

const CATEGORY_COUNTS = QA_CATEGORIES.reduce<Record<string, number>>((acc, cat) => {
  acc[cat] = QA_ITEMS.filter((i) => i.category === cat).length;
  return acc;
}, {});

// ─── Sub-components ───────────────────────────────────────────────────────────

function SOPCard({ sop }: { sop: SOP }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-panel border border-mutedLime/20 rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="w-full flex items-start justify-between gap-4 px-6 py-5 text-left hover:bg-mutedLime/5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-inset"
      >
        <div className="flex flex-col gap-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="font-mono text-xs text-mutedLime">{sop.code}</span>
            <span className="font-mono text-xs text-offWhite/30 border border-mutedLime/20 rounded px-2 py-0.5">
              {sop.owner}
            </span>
            <span className="font-mono text-xs text-offWhite/30">{sop.time}</span>
          </div>
          <h3 className="font-display font-black text-lg text-offWhite tracking-tight">
            {sop.title}
          </h3>
        </div>
        <svg
          className={`w-4 h-4 text-mutedLime flex-shrink-0 mt-1 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="border-t border-mutedLime/15 px-6 py-5">
          <ol className="flex flex-col gap-3">
            {sop.steps.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="font-mono text-xs text-lime flex-shrink-0 w-5 pt-0.5">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="font-body text-sm text-offWhite/80 leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SOPsPage() {
  const [activeTab, setActiveTab] = useState<'sops' | 'qa'>('sops');
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [exported, setExported] = useState(false);

  const total = QA_ITEMS.length;
  const done = checked.size;
  const allDone = done === total;
  const pct = Math.round((done / total) * 100);

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleExport = () => {
    const lines: string[] = [
      'BACKLAYR — QA REPORT',
      `Generated: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`,
      `Result: ${allDone ? 'QA PASSED' : `${done}/${total} items complete`}`,
      '',
    ];

    for (const cat of QA_CATEGORIES) {
      const items = QA_ITEMS.filter((i) => i.category === cat);
      lines.push(`── ${cat.toUpperCase()} ──`);
      for (const item of items) {
        const status = checked.has(item.id) ? '[PASS]' : '[FAIL]';
        lines.push(`${status} ${item.label}`);
      }
      lines.push('');
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backlayr-qa-report-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setExported(true);
    setTimeout(() => setExported(false), 2000);
  };

  return (
    <main className="min-h-dvh bg-nearBlack text-offWhite">
      {/* Header */}
      <header className="border-b border-mutedLime/30 px-6 py-5 md:px-10">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <a
            href="/"
            className="font-mono text-xs text-mutedLime hover:text-lime transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime rounded"
          >
            ← Internal
          </a>
          <span className="text-mutedLime/30">/</span>
          <span className="font-mono text-xs text-offWhite/60">SOPs + QA</span>
        </div>
      </header>

      {/* Title */}
      <div className="px-6 pt-10 pb-8 md:px-10">
        <div className="max-w-5xl mx-auto">
          <p className="font-mono text-xs uppercase tracking-widest text-mutedLime mb-3">T-02</p>
          <h1 className="font-display font-black text-3xl md:text-4xl text-offWhite tracking-tight">
            SOPs + QA
          </h1>
          <p className="mt-2 font-body text-offWhite/50 text-sm">
            Delivery procedures and quality gates for every Backlayr build.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 md:px-10">
        <div className="max-w-5xl mx-auto">
          <div className="flex gap-1 bg-panel border border-mutedLime/20 rounded-xl p-1 w-fit">
            {(['sops', 'qa'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={[
                  'px-5 py-2 rounded-lg font-display font-black text-sm tracking-tight transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime',
                  activeTab === tab
                    ? 'bg-lime text-nearBlack'
                    : 'text-offWhite/60 hover:text-offWhite',
                ].join(' ')}
              >
                {tab === 'sops' ? 'Delivery SOPs' : 'QA Checklist'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab content */}
      <div className="px-6 pt-6 pb-16 md:px-10">
        <div className="max-w-5xl mx-auto">

          {/* SOPs tab */}
          {activeTab === 'sops' && (
            <div className="flex flex-col gap-3">
              {SOPS.map((sop) => (
                <SOPCard key={sop.code} sop={sop} />
              ))}
            </div>
          )}

          {/* QA tab */}
          {activeTab === 'qa' && (
            <div className="flex flex-col gap-6">

              {/* Progress bar */}
              <div className="bg-panel border border-mutedLime/20 rounded-xl px-6 py-5 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-display font-black text-offWhite text-lg tracking-tight">
                    {done}/{total} complete
                  </span>
                  <span className="font-mono text-xs text-mutedLime">{pct}%</span>
                </div>
                <div className="h-2 bg-nearBlack rounded-full overflow-hidden">
                  <div
                    className="h-full bg-lime rounded-full transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              {/* All-clear banner */}
              {allDone && (
                <div className="bg-lime/10 border border-lime rounded-xl px-6 py-4 flex items-center gap-3">
                  <svg className="w-5 h-5 text-lime flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="font-display font-black text-lime tracking-tight">
                    QA PASSED — Ready for Handoff
                  </span>
                </div>
              )}

              {/* Checklist by category */}
              {QA_CATEGORIES.map((cat) => {
                const items = QA_ITEMS.filter((i) => i.category === cat);
                const catDone = items.filter((i) => checked.has(i.id)).length;
                return (
                  <div key={cat} className="bg-panel border border-mutedLime/20 rounded-xl overflow-hidden">
                    <div className="border-b border-mutedLime/15 px-6 py-4 flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-widest text-mutedLime">
                        {cat}
                      </span>
                      <span className="font-mono text-xs text-offWhite/40">
                        {catDone}/{CATEGORY_COUNTS[cat]}
                      </span>
                    </div>
                    <ul className="flex flex-col divide-y divide-mutedLime/10">
                      {items.map((item) => {
                        const isChecked = checked.has(item.id);
                        return (
                          <li key={item.id}>
                            <label className="flex items-start gap-4 px-6 py-4 cursor-pointer hover:bg-mutedLime/5 transition-colors duration-100">
                              <div className="flex-shrink-0 mt-0.5">
                                <input
                                  type="checkbox"
                                  checked={isChecked}
                                  onChange={() => toggle(item.id)}
                                  className="sr-only"
                                />
                                <div
                                  className={[
                                    'w-4 h-4 rounded border-2 flex items-center justify-center transition-colors duration-150',
                                    isChecked
                                      ? 'bg-lime border-lime'
                                      : 'bg-transparent border-mutedLime/40 hover:border-mutedLime',
                                  ].join(' ')}
                                  aria-hidden="true"
                                >
                                  {isChecked && (
                                    <svg className="w-2.5 h-2.5 text-nearBlack" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                  )}
                                </div>
                              </div>
                              <span
                                className={[
                                  'font-body text-sm leading-relaxed transition-colors duration-150',
                                  isChecked ? 'text-offWhite/40 line-through' : 'text-offWhite/80',
                                ].join(' ')}
                              >
                                {item.label}
                              </span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}

              {/* Export */}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleExport}
                  className="bg-panel border border-mutedLime text-offWhite font-display font-black text-sm rounded-lg px-6 py-3 hover:border-lime hover:text-lime active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-nearBlack"
                >
                  {exported ? 'Exported.' : 'Export QA Report'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
