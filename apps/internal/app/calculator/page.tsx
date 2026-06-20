'use client';

import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// ─── Types ────────────────────────────────────────────────────────────────────

interface Inputs {
  ownedClients: number;
  partnerCount: number;
  dealsPerPartner: number;
  avgUpfront: number;
  avgRecurring: number;
  activeRecurring: number;
  overhead: number;
  collectionsRate: number;
}

const DEFAULTS: Inputs = {
  ownedClients: 0,
  partnerCount: 0,
  dealsPerPartner: 0.5,
  avgUpfront: 3000,
  avgRecurring: 500,
  activeRecurring: 0,
  overhead: 500,
  collectionsRate: 85,
};

// ─── Calculations ─────────────────────────────────────────────────────────────

function calc(inp: Inputs) {
  const rate = inp.collectionsRate / 100;
  const grossMRR = inp.activeRecurring * inp.avgRecurring * rate;
  const netMRR = Math.max(0, grossMRR - inp.overhead);
  const monthlyDeals =
    inp.ownedClients + inp.partnerCount * inp.dealsPerPartner;
  const monthlyUpfront = monthlyDeals * inp.avgUpfront * rate;
  const gapTo20k = Math.max(0, 20000 - netMRR);
  const monthsTo20k =
    netMRR >= 20000
      ? 0
      : inp.avgRecurring > 0 && monthlyDeals > 0
      ? Math.ceil((20000 + inp.overhead - grossMRR) / (monthlyDeals * inp.avgRecurring * rate))
      : null;

  return { grossMRR, netMRR, monthlyUpfront, gapTo20k, monthsTo20k };
}

function buildRamp(inp: Inputs) {
  const rate = inp.collectionsRate / 100;
  const data = [];
  let cumulativeDeals = inp.activeRecurring;

  for (let month = 1; month <= 6; month++) {
    // +1 new partner per month, their deals compound linearly
    const partnersThisMonth = inp.partnerCount + month;
    const dealsThisMonth =
      inp.ownedClients + partnersThisMonth * inp.dealsPerPartner;
    cumulativeDeals += dealsThisMonth;
    const gross = cumulativeDeals * inp.avgRecurring * rate;
    const net = Math.max(0, gross - inp.overhead);
    data.push({
      month: `Mo ${month}`,
      'Gross MRR': Math.round(gross),
      'Net MRR': Math.round(net),
    });
  }
  return data;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function NumInput({
  label,
  hint,
  value,
  onChange,
  prefix,
  suffix,
  step = 1,
  min = 0,
}: {
  label: string;
  hint?: string;
  value: number;
  onChange: (v: number) => void;
  prefix?: string;
  suffix?: string;
  step?: number;
  min?: number;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="font-mono text-xs uppercase tracking-widest text-mutedLime">
        {label}
      </label>
      {hint && <p className="font-body text-xs text-offWhite/40">{hint}</p>}
      <div className="flex items-center bg-nearBlack border border-mutedLime/30 rounded-lg overflow-hidden focus-within:border-lime transition-colors duration-150">
        {prefix && (
          <span className="px-3 font-mono text-sm text-mutedLime border-r border-mutedLime/20 py-2.5 select-none">
            {prefix}
          </span>
        )}
        <input
          type="number"
          min={min}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          className="flex-1 bg-transparent px-3 py-2.5 font-mono text-sm text-offWhite placeholder:text-offWhite/25 focus:outline-none w-full"
        />
        {suffix && (
          <span className="px-3 font-mono text-sm text-mutedLime border-l border-mutedLime/20 py-2.5 select-none">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: string;
  sub?: string;
  accent?: 'green' | 'red' | 'default';
}) {
  const valueColor =
    accent === 'green'
      ? 'text-lime'
      : accent === 'red'
      ? 'text-red-400'
      : 'text-offWhite';

  return (
    <div className="bg-panel border border-mutedLime/20 rounded-xl px-5 py-5 flex flex-col gap-1">
      <span className="font-mono text-xs uppercase tracking-widest text-mutedLime/70">
        {label}
      </span>
      <span className={`font-display font-black text-2xl tracking-tight ${valueColor}`}>
        {value}
      </span>
      {sub && (
        <span className="font-body text-xs text-offWhite/40 leading-snug">{sub}</span>
      )}
    </div>
  );
}

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-panel border border-mutedLime/30 rounded-lg px-4 py-3 shadow-xl">
      <p className="font-mono text-xs text-mutedLime mb-2">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="font-mono text-xs" style={{ color: p.color }}>
          {p.name}: ${p.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CalculatorPage() {
  const [inp, setInp] = useState<Inputs>(DEFAULTS);

  const set = <K extends keyof Inputs>(key: K, value: number) =>
    setInp((prev) => ({ ...prev, [key]: value }));

  const { grossMRR, netMRR, monthlyUpfront, gapTo20k, monthsTo20k } =
    useMemo(() => calc(inp), [inp]);

  const rampData = useMemo(() => buildRamp(inp), [inp]);

  const fmt = (n: number) =>
    '$' + Math.round(n).toLocaleString('en-US');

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
          <span className="font-mono text-xs text-offWhite/60">Financial Calculator</span>
        </div>
      </header>

      {/* Title */}
      <div className="px-6 pt-10 pb-8 md:px-10">
        <div className="max-w-7xl mx-auto">
          <p className="font-mono text-xs uppercase tracking-widest text-mutedLime mb-3">T-03</p>
          <h1 className="font-display font-black text-3xl md:text-4xl text-offWhite tracking-tight">
            Financial Calculator
          </h1>
          <p className="mt-2 font-body text-offWhite/50 text-sm">
            Model your MRR, upfront revenue, and distance to $20K. Adjust inputs — outputs update instantly.
          </p>
        </div>
      </div>

      <div className="px-6 pb-16 md:px-10">
        <div className="max-w-7xl mx-auto flex flex-col gap-6">

          {/* Main two-col: inputs + outputs */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">

            {/* LEFT — inputs */}
            <div className="bg-panel border border-mutedLime/20 rounded-xl p-6 md:p-8 flex flex-col gap-6">

              <div className="flex flex-col gap-4">
                <span className="font-mono text-xs uppercase tracking-widest text-mutedLime/50">
                  Clients
                </span>
                <NumInput
                  label="Owned clients (direct)"
                  hint="Deals you hold directly — no partner split."
                  value={inp.ownedClients}
                  onChange={(v) => set('ownedClients', v)}
                />
                <NumInput
                  label="Partner relationships"
                  value={inp.partnerCount}
                  onChange={(v) => set('partnerCount', v)}
                />
                <NumInput
                  label="Avg deals per partner / month"
                  value={inp.dealsPerPartner}
                  onChange={(v) => set('dealsPerPartner', v)}
                  step={0.1}
                />
              </div>

              <div className="border-t border-mutedLime/15" />

              <div className="flex flex-col gap-4">
                <span className="font-mono text-xs uppercase tracking-widest text-mutedLime/50">
                  Deal economics
                </span>
                <NumInput
                  label="Avg upfront fee"
                  value={inp.avgUpfront}
                  onChange={(v) => set('avgUpfront', v)}
                  prefix="$"
                />
                <NumInput
                  label="Avg monthly recurring"
                  value={inp.avgRecurring}
                  onChange={(v) => set('avgRecurring', v)}
                  prefix="$"
                />
                <NumInput
                  label="Active recurring deals (current)"
                  hint="How many live recurring clients you have right now."
                  value={inp.activeRecurring}
                  onChange={(v) => set('activeRecurring', v)}
                />
              </div>

              <div className="border-t border-mutedLime/15" />

              <div className="flex flex-col gap-4">
                <span className="font-mono text-xs uppercase tracking-widest text-mutedLime/50">
                  Operations
                </span>
                <NumInput
                  label="Monthly overhead"
                  value={inp.overhead}
                  onChange={(v) => set('overhead', v)}
                  prefix="$"
                />
                <NumInput
                  label="Collections rate"
                  hint="Percentage of invoiced revenue that actually lands."
                  value={inp.collectionsRate}
                  onChange={(v) => set('collectionsRate', Math.min(100, Math.max(0, v)))}
                  suffix="%"
                  min={0}
                />
              </div>
            </div>

            {/* RIGHT — live outputs */}
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                <StatCard
                  label="Gross MRR"
                  value={fmt(grossMRR)}
                  sub="Before overhead"
                />
                <StatCard
                  label="Net MRR"
                  value={fmt(netMRR)}
                  sub="After overhead"
                  accent={netMRR >= 20000 ? 'green' : 'default'}
                />
                <StatCard
                  label="Monthly upfront"
                  value={fmt(monthlyUpfront)}
                  sub="New deal revenue this month"
                />
                <StatCard
                  label="Collections rate"
                  value={`${inp.collectionsRate}%`}
                  sub="Applied to all outputs"
                />
              </div>

              {/* Gap to $20K */}
              <div
                className={[
                  'rounded-xl border px-5 py-5 flex flex-col gap-2',
                  gapTo20k === 0
                    ? 'bg-lime/10 border-lime'
                    : 'bg-panel border-red-500/30',
                ].join(' ')}
              >
                <span className="font-mono text-xs uppercase tracking-widest text-mutedLime/70">
                  Gap to $20K MRR
                </span>
                <span
                  className={`font-display font-black text-3xl tracking-tight ${
                    gapTo20k === 0 ? 'text-lime' : 'text-red-400'
                  }`}
                >
                  {gapTo20k === 0 ? 'At target.' : fmt(gapTo20k)}
                </span>
                {gapTo20k > 0 && (
                  <span className="font-body text-xs text-offWhite/50">
                    {monthsTo20k !== null
                      ? `~${monthsTo20k} month${monthsTo20k === 1 ? '' : 's'} at current ramp rate`
                      : 'Add deals or partners to project a timeline.'}
                  </span>
                )}
              </div>

              {/* Assumptions note */}
              <div className="bg-panel border border-mutedLime/15 rounded-xl px-5 py-4">
                <p className="font-mono text-xs text-offWhite/35 leading-relaxed">
                  Ramp chart assumes +1 new partner per month. All figures apply the collections rate. Upfront revenue is not included in MRR.
                </p>
              </div>
            </div>
          </div>

          {/* 6-month ramp chart */}
          <div className="bg-panel border border-mutedLime/20 rounded-xl overflow-hidden">
            <div className="border-b border-mutedLime/15 px-6 py-4 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-mutedLime">
                6-Month MRR Ramp
              </span>
              <span className="font-mono text-xs text-offWhite/30">
                +1 partner / mo · deals compound
              </span>
            </div>
            <div className="px-2 py-6">
              <ResponsiveContainer width="100%" height={280}>
                <LineChart
                  data={rampData}
                  margin={{ top: 8, right: 24, left: 8, bottom: 8 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#9BBF2E"
                    strokeOpacity={0.12}
                  />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: '#9BBF2E', fontFamily: 'JetBrains Mono', fontSize: 11 }}
                    axisLine={{ stroke: '#9BBF2E', strokeOpacity: 0.2 }}
                    tickLine={false}
                  />
                  <YAxis
                    tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
                    tick={{ fill: '#9BBF2E', fontFamily: 'JetBrains Mono', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    width={48}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    wrapperStyle={{
                      fontFamily: 'JetBrains Mono',
                      fontSize: 11,
                      color: '#EEF1E8',
                      paddingTop: '12px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="Gross MRR"
                    stroke="#9BBF2E"
                    strokeWidth={2}
                    dot={{ fill: '#9BBF2E', r: 3, strokeWidth: 0 }}
                    activeDot={{ r: 5, fill: '#9BBF2E' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="Net MRR"
                    stroke="#C6FB3A"
                    strokeWidth={2.5}
                    dot={{ fill: '#C6FB3A', r: 3, strokeWidth: 0 }}
                    activeDot={{ r: 5, fill: '#C6FB3A' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
