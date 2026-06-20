'use client';

// INTEGRATION: GHL_API_KEY

// ─── Types ────────────────────────────────────────────────────────────────────

type Stage =
  | 'Scoped'
  | 'Deposit Received'
  | 'In Build'
  | 'QA'
  | 'Delivered'
  | 'Recurring';

type PartnerStatus = 'Active' | 'Onboarding' | 'At Risk';

interface Deal {
  id: string;
  name: string;
  partner: string;
  stage: Stage;
  service: string;
  value: number;
  daysInStage: number;
}

interface Partner {
  id: string;
  name: string;
  activeDeals: number;
  mrr: number;
  status: PartnerStatus;
}

// ─── Mock fixtures ────────────────────────────────────────────────────────────

const DEALS: Deal[] = [
  {
    id: 'd1',
    name: 'Thornwood Dental — Voice Agent',
    partner: 'Alex Rivera',
    stage: 'In Build',
    service: 'Voice Agent',
    value: 3500,
    daysInStage: 4,
  },
  {
    id: 'd2',
    name: 'Meridian Realty — Lead Chatbot',
    partner: 'Sara Osei',
    stage: 'QA',
    service: 'Chatbot',
    value: 2800,
    daysInStage: 2,
  },
  {
    id: 'd3',
    name: 'PureFlow Supplements — CRM Setup',
    partner: 'Alex Rivera',
    stage: 'Recurring',
    service: 'CRM/GHL',
    value: 500,
    daysInStage: 22,
  },
  {
    id: 'd4',
    name: 'Harlow & Co. — Automation Stack',
    partner: 'Marcus DeLeon',
    stage: 'Deposit Received',
    service: 'Automation',
    value: 4200,
    daysInStage: 1,
  },
  {
    id: 'd5',
    name: 'Vance Law Group — Website',
    partner: 'Sara Osei',
    stage: 'Scoped',
    service: 'Website',
    value: 3000,
    daysInStage: 3,
  },
  {
    id: 'd6',
    name: 'Oakfield Physio — Voice Agent',
    partner: 'Marcus DeLeon',
    stage: 'Recurring',
    service: 'Voice Agent',
    value: 650,
    daysInStage: 41,
  },
  {
    id: 'd7',
    name: 'Zenith Coffee — Custom AI Menu',
    partner: 'Alex Rivera',
    stage: 'Delivered',
    service: 'Custom AI',
    value: 2200,
    daysInStage: 0,
  },
];

const PARTNERS: Partner[] = [
  { id: 'p1', name: 'Alex Rivera', activeDeals: 3, mrr: 500, status: 'Active' },
  { id: 'p2', name: 'Sara Osei', activeDeals: 2, mrr: 0, status: 'Active' },
  { id: 'p3', name: 'Marcus DeLeon', activeDeals: 2, mrr: 650, status: 'Onboarding' },
  { id: 'p4', name: 'Priya Nambiar', activeDeals: 0, mrr: 0, status: 'At Risk' },
];

// ─── Stage config ─────────────────────────────────────────────────────────────

const STAGE_CONFIG: Record<
  Stage,
  { bg: string; text: string; border: string }
> = {
  Scoped:            { bg: 'bg-offWhite/10',   text: 'text-offWhite/70',  border: 'border-offWhite/20' },
  'Deposit Received':{ bg: 'bg-mutedLime/10',  text: 'text-mutedLime',    border: 'border-mutedLime/30' },
  'In Build':        { bg: 'bg-lime/10',        text: 'text-lime',         border: 'border-lime/30' },
  QA:                { bg: 'bg-yellow-400/10',  text: 'text-yellow-300',   border: 'border-yellow-400/30' },
  Delivered:         { bg: 'bg-offWhite/5',     text: 'text-offWhite/40',  border: 'border-offWhite/10' },
  Recurring:         { bg: 'bg-lime/15',        text: 'text-lime',         border: 'border-lime/40' },
};

const PARTNER_STATUS_CONFIG: Record<
  PartnerStatus,
  { bg: string; text: string; border: string }
> = {
  Active:      { bg: 'bg-lime/10',       text: 'text-lime',        border: 'border-lime/30' },
  Onboarding:  { bg: 'bg-mutedLime/10',  text: 'text-mutedLime',   border: 'border-mutedLime/30' },
  'At Risk':   { bg: 'bg-red-500/10',    text: 'text-red-400',     border: 'border-red-500/30' },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function StagePill({ stage }: { stage: Stage }) {
  const cfg = STAGE_CONFIG[stage];
  return (
    <span
      className={[
        'inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-xs font-medium border',
        cfg.bg,
        cfg.text,
        cfg.border,
      ].join(' ')}
    >
      {stage}
    </span>
  );
}

function StatusPill({ status }: { status: PartnerStatus }) {
  const cfg = PARTNER_STATUS_CONFIG[status];
  return (
    <span
      className={[
        'inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-xs font-medium border',
        cfg.bg,
        cfg.text,
        cfg.border,
      ].join(' ')}
    >
      {status}
    </span>
  );
}

// ─── KPI calculations ─────────────────────────────────────────────────────────

const activeDeals = DEALS.filter(
  (d) => d.stage !== 'Delivered'
).length;

const totalMRR = DEALS.filter((d) => d.stage === 'Recurring').reduce(
  (sum, d) => sum + d.value,
  0
);

const dealsThisMonth = DEALS.filter(
  (d) => d.stage === 'Deposit Received' || d.stage === 'In Build'
).length;

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const hasGHL = Boolean(
    typeof process !== 'undefined' && process.env?.GHL_API_KEY
  );

  return (
    <main className="min-h-dvh bg-nearBlack text-offWhite">
      {/* Header */}
      <header className="border-b border-mutedLime/30 px-6 py-5 md:px-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a
              href="/"
              className="font-mono text-xs text-mutedLime hover:text-lime transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime rounded"
            >
              ← Internal
            </a>
            <span className="text-mutedLime/30">/</span>
            <span className="font-mono text-xs text-offWhite/60">Ops Dashboard</span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={[
                'w-1.5 h-1.5 rounded-full',
                hasGHL ? 'bg-lime' : 'bg-mutedLime/40',
              ].join(' ')}
              aria-hidden="true"
            />
            <span className="font-mono text-xs text-offWhite/30">
              {hasGHL ? 'GHL live' : 'Mock data'}
            </span>
          </div>
        </div>
      </header>

      {/* Title */}
      <div className="px-6 pt-10 pb-8 md:px-10">
        <div className="max-w-7xl mx-auto flex items-start justify-between gap-4 flex-wrap">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-mutedLime mb-3">T-04</p>
            <h1 className="font-display font-black text-3xl md:text-4xl text-offWhite tracking-tight">
              Ops Dashboard
            </h1>
            <p className="mt-2 font-body text-offWhite/50 text-sm">
              Pipeline, partners, and recurring revenue at a glance.
            </p>
          </div>
          {!hasGHL && (
            <div className="bg-panel border border-mutedLime/20 rounded-xl px-4 py-3 max-w-xs">
              <p className="font-mono text-xs text-mutedLime/60 leading-relaxed">
                Set <span className="text-mutedLime">GHL_API_KEY</span> to pull live pipeline data from GoHighLevel.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="px-6 pb-16 md:px-10">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">

          {/* KPI row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                label: 'Active Deals',
                value: activeDeals,
                sub: 'Not yet delivered',
              },
              {
                label: 'Partners',
                value: PARTNERS.length,
                sub: `${PARTNERS.filter((p) => p.status === 'Active').length} active`,
              },
              {
                label: 'Monthly Recurring',
                value: `$${totalMRR.toLocaleString()}`,
                sub: `${DEALS.filter((d) => d.stage === 'Recurring').length} recurring deals`,
                accent: true,
              },
              {
                label: 'Deals This Month',
                value: dealsThisMonth,
                sub: 'Deposit or in build',
              },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="bg-panel border border-mutedLime/20 rounded-xl px-5 py-5 flex flex-col gap-1"
              >
                <span className="font-mono text-xs uppercase tracking-widest text-mutedLime/60">
                  {kpi.label}
                </span>
                <span
                  className={[
                    'font-display font-black text-3xl tracking-tight',
                    kpi.accent ? 'text-lime' : 'text-offWhite',
                  ].join(' ')}
                >
                  {kpi.value}
                </span>
                <span className="font-body text-xs text-offWhite/40">{kpi.sub}</span>
              </div>
            ))}
          </div>

          {/* Pipeline table */}
          <div className="bg-panel border border-mutedLime/20 rounded-xl overflow-hidden">
            <div className="border-b border-mutedLime/15 px-6 py-4 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-mutedLime">
                Pipeline
              </span>
              <span className="font-mono text-xs text-offWhite/30">
                {DEALS.length} deals
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px]">
                <thead>
                  <tr className="border-b border-mutedLime/10">
                    {['Deal', 'Partner', 'Stage', 'Service', 'Value', 'Days in stage'].map(
                      (col) => (
                        <th
                          key={col}
                          className="px-5 py-3 text-left font-mono text-xs uppercase tracking-widest text-mutedLime/50 font-medium"
                        >
                          {col}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-mutedLime/8">
                  {DEALS.map((deal) => (
                    <tr
                      key={deal.id}
                      className="hover:bg-mutedLime/5 transition-colors duration-100"
                    >
                      <td className="px-5 py-4">
                        <span className="font-body text-sm text-offWhite/90 leading-snug">
                          {deal.name}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="font-body text-sm text-offWhite/60">
                          {deal.partner}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <StagePill stage={deal.stage} />
                      </td>
                      <td className="px-5 py-4">
                        <span className="font-mono text-xs text-offWhite/50">
                          {deal.service}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="font-mono text-sm text-offWhite/80">
                          ${deal.value.toLocaleString()}
                          {deal.stage === 'Recurring' && (
                            <span className="text-mutedLime">/mo</span>
                          )}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={[
                            'font-mono text-sm',
                            deal.daysInStage > 14
                              ? 'text-red-400'
                              : deal.daysInStage > 7
                              ? 'text-yellow-300'
                              : 'text-offWhite/50',
                          ].join(' ')}
                        >
                          {deal.stage === 'Delivered'
                            ? '—'
                            : `${deal.daysInStage}d`}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Partner list */}
          <div className="bg-panel border border-mutedLime/20 rounded-xl overflow-hidden">
            <div className="border-b border-mutedLime/15 px-6 py-4 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-mutedLime">
                Partners
              </span>
              <span className="font-mono text-xs text-offWhite/30">
                {PARTNERS.length} total
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px]">
                <thead>
                  <tr className="border-b border-mutedLime/10">
                    {['Partner', 'Active deals', 'MRR', 'Status'].map((col) => (
                      <th
                        key={col}
                        className="px-5 py-3 text-left font-mono text-xs uppercase tracking-widest text-mutedLime/50 font-medium"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-mutedLime/8">
                  {PARTNERS.map((p) => (
                    <tr
                      key={p.id}
                      className="hover:bg-mutedLime/5 transition-colors duration-100"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-7 h-7 rounded-full bg-mutedLime/15 border border-mutedLime/20 flex items-center justify-center flex-shrink-0"
                            aria-hidden="true"
                          >
                            <span className="font-mono text-xs text-mutedLime font-medium">
                              {p.name.split(' ').map((n) => n[0]).join('')}
                            </span>
                          </div>
                          <span className="font-body text-sm text-offWhite/90">
                            {p.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="font-mono text-sm text-offWhite/70">
                          {p.activeDeals}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={[
                            'font-mono text-sm',
                            p.mrr > 0 ? 'text-lime' : 'text-offWhite/30',
                          ].join(' ')}
                        >
                          {p.mrr > 0 ? `$${p.mrr.toLocaleString()}/mo` : '—'}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <StatusPill status={p.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
