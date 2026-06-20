import Link from 'next/link';

const tools = [
  {
    href: '/order-form',
    label: 'SOW Generator',
    code: 'T-01',
    description: 'Fill in deal details. Get a complete Statement of Work in under two minutes.',
    detail: 'Partner intake → scoped contract, ready to send.',
  },
  {
    href: '/sops',
    label: 'SOPs + QA',
    code: 'T-02',
    description: 'Every delivery step documented. Run the QA checklist before any handoff.',
    detail: '7 SOPs · 20-point QA checklist · export report.',
  },
  {
    href: '/calculator',
    label: 'Financial Calculator',
    code: 'T-03',
    description: 'Model your MRR, upfront revenue, and the gap to $20K. 6-month ramp projection included.',
    detail: 'Live outputs · recharts projection · overhead-aware.',
  },
  {
    href: '/dashboard',
    label: 'Ops Dashboard',
    code: 'T-04',
    description: 'Active deals, partner pipeline, and recurring revenue — one screen.',
    detail: 'GHL-ready · pipeline stages · partner metrics.',
  },
];

export default function InternalHome() {
  return (
    <main className="min-h-dvh bg-nearBlack text-offWhite">
      {/* Header */}
      <header className="border-b border-mutedLime/30 px-6 py-5 md:px-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-display font-black text-xl tracking-tight text-offWhite">
              BACKLAYR
            </span>
            <span className="font-mono text-xs text-mutedLime border border-mutedLime/40 rounded px-2 py-0.5 uppercase tracking-widest">
              Internal
            </span>
          </div>
          <span className="font-mono text-xs text-mutedLime/60">
            Private — not for client access
          </span>
        </div>
      </header>

      {/* Hero */}
      <section className="px-6 pt-16 pb-12 md:px-10">
        <div className="max-w-6xl mx-auto">
          <p className="font-mono text-xs uppercase tracking-widest text-mutedLime mb-4">
            Operator toolkit
          </p>
          <h1 className="font-display font-black text-4xl md:text-6xl text-offWhite leading-tight tracking-tight max-w-3xl">
            The tools you open<br />
            <span className="text-lime">every single day.</span>
          </h1>
          <p className="mt-5 font-body text-offWhite/60 text-base max-w-lg">
            SOW contracts, delivery SOPs, financial projections, deal pipeline — all here. No shared docs, no switching apps.
          </p>
        </div>
      </section>

      {/* Tool grid */}
      <section className="px-6 pb-20 md:px-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group block bg-panel border border-mutedLime/30 rounded-xl p-7 hover:border-lime transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-nearBlack"
            >
              <div className="flex items-start justify-between mb-5">
                <span className="font-mono text-xs text-mutedLime">{tool.code}</span>
                <svg
                  className="w-5 h-5 text-mutedLime group-hover:text-lime group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </div>

              <h2 className="font-display font-black text-2xl text-offWhite tracking-tight mb-2 group-hover:text-lime transition-colors duration-150">
                {tool.label}
              </h2>
              <p className="font-body text-offWhite/70 text-sm leading-relaxed mb-5">
                {tool.description}
              </p>
              <p className="font-mono text-xs text-mutedLime/60">
                {tool.detail}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-mutedLime/20 px-6 py-6 md:px-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <span className="font-mono text-xs text-mutedLime/40">
            backlayr.com — internal ops
          </span>
          <span className="font-mono text-xs text-mutedLime/40">
            The build layer behind your brand.
          </span>
        </div>
      </footer>
    </main>
  );
}
