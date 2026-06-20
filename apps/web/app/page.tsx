import { Section, Card, Button, Eyebrow, Pill } from '@backlayr/ui';
import React from 'react';

// ─── Service cards ───────────────────────────────────────────────────────────

const services = [
  {
    title: 'Voice Agents',
    description: 'Inbound and outbound AI voice — books, qualifies, and routes without a human on the line.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 1a3 3 0 0 1 3 3v8a3 3 0 0 1-6 0V4a3 3 0 0 1 3-3Z" stroke="#C6FB3A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8" stroke="#C6FB3A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: 'Chatbots',
    description: 'Trained on your client\'s content. Deployed on their site, WhatsApp, or portal.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z" stroke="#C6FB3A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 10h.01M12 10h.01M16 10h.01" stroke="#C6FB3A" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: 'Automation',
    description: 'n8n and Make workflows that replace the manual steps slowing your clients down.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" stroke="#C6FB3A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: 'Websites',
    description: 'Fast, conversion-ready sites. We build — you invoice.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" stroke="#C6FB3A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 21h8M12 17v4" stroke="#C6FB3A" strokeWidth="1.75" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: 'CRM / GHL Builds',
    description: 'Full GoHighLevel sub-account builds, pipelines, and snapshot delivery under your agency.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="#C6FB3A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="9" cy="7" r="4" stroke="#C6FB3A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="#C6FB3A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: 'Custom AI Systems',
    description: 'Multi-agent pipelines, RAG stacks, fine-tuned models — scoped to what the deal actually needs.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="11" width="18" height="11" rx="2" stroke="#C6FB3A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="#C6FB3A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="16" r="1.5" fill="#C6FB3A"/>
      </svg>
    ),
  },
];

// ─── How-it-works steps ──────────────────────────────────────────────────────

const steps = [
  {
    n: '01',
    title: 'You close the deal',
    body: 'Submit the scope through our partner portal. Client name stays with you.',
  },
  {
    n: '02',
    title: 'We scope and price',
    body: 'You get a wholesale quote within 24 hours. Mark it up however you like.',
  },
  {
    n: '03',
    title: 'We build — invisibly',
    body: 'No Backlayr branding. No client contact. Delivered to your spec.',
  },
  {
    n: '04',
    title: 'You hand it off',
    body: 'Take the delivery, present it as your own work, collect the margin.',
  },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────

const testimonials = [
  {
    quote: 'I pitched an AI voice agent to a healthcare client on Monday. Backlayr had a working demo back to me by Wednesday. Closed at $12K. I\'ve never moved that fast.',
    name: '[Partner Name]',
    company: 'Growth agency, Austin TX',
  },
  {
    quote: 'We were a two-person shop with no engineering capacity. Now we sell AI systems confidently because we know exactly what\'s behind us. The margin is real.',
    name: '[Partner Name]',
    company: 'Marketing consultancy, London',
  },
  {
    quote: 'The wholesale pricing model lets me set my own margin on every deal. I\'m not reselling a SaaS — I\'m delivering custom work with my name on it.',
    name: '[Partner Name]',
    company: 'Automation consultant, Toronto',
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <main>

      {/* ── 1. Hero ─────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden bg-nearBlack"
        aria-labelledby="hero-heading"
      >
        {/* Lime grid overlay — CSS-only, no JS */}
        <div
          className="absolute inset-0 pointer-events-none select-none"
          aria-hidden="true"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(198,251,58,0.04) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(198,251,58,0.04) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
          }}
        />
        {/* Radial fade so grid recedes toward edges */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% 0%, transparent 40%, #0A0C0A 100%)',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-32 lg:pt-40 lg:pb-48">
          <Pill variant="outline" className="mb-8">White-label AI fulfillment</Pill>

          <h1
            id="hero-heading"
            className="font-display font-black text-offWhite leading-tight tracking-tight"
            style={{ fontSize: 'clamp(2.75rem, 7vw, 6rem)' }}
          >
            The{' '}
            <span className="text-lime">build layer</span>
            <br />
            behind your brand.
          </h1>

          <p className="mt-8 max-w-2xl font-body text-offWhite opacity-70 text-lg leading-relaxed">
            You sell the AI project. We build it under your name and deliver it to your spec.
            Your client never knows we exist — and your margin is yours to set.
          </p>

          <div className="mt-12 flex flex-wrap gap-4 items-center">
            <Button href="/partners" variant="primary" size="lg">
              Apply to Partner
            </Button>
            <Button href="/pitch" variant="ghost" size="lg">
              See what we build →
            </Button>
          </div>

          {/* Anchor stat row */}
          <div className="mt-20 flex flex-wrap gap-x-12 gap-y-6">
            {[
              { value: '2–4 wks', label: 'Average delivery' },
              { value: '100%', label: 'White-label delivery' },
              { value: '6', label: 'Service categories' },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="font-display font-black text-3xl text-offWhite">{value}</div>
                <div className="mt-1 font-mono text-xs uppercase tracking-widest text-mutedLime">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. Value prop ────────────────────────────────────────────────── */}
      <Section className="bg-panel border-y border-mutedLime">
        <div className="text-center mb-14">
          <Eyebrow>The arrangement</Eyebrow>
          <h2
            className="mt-4 font-display font-black text-offWhite tracking-tight leading-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
          >
            Your clients. Our systems. Your brand.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              role: 'You sell',
              detail: 'Pitch, close, and price the project. You own the client relationship from first call to final invoice.',
              accent: false,
            },
            {
              role: 'We build',
              detail: 'Our team scopes, builds, QAs, and delivers the system to your spec — with no Backlayr branding anywhere.',
              accent: true,
            },
            {
              role: 'You keep the margin',
              detail: 'Pay wholesale. Charge retail. The difference is yours. We never touch your client\'s budget or bank details.',
              accent: false,
            },
          ].map(({ role, detail, accent }) => (
            <Card
              key={role}
              padding="lg"
              className={accent ? 'border-lime' : ''}
            >
              <div className={`font-display font-black text-2xl mb-4 ${accent ? 'text-lime' : 'text-offWhite'}`}>
                {role}
              </div>
              <p className="font-body text-offWhite opacity-70 leading-relaxed">
                {detail}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* ── 3. Services grid ─────────────────────────────────────────────── */}
      <Section id="services">
        <div className="mb-14">
          <Eyebrow>What we build</Eyebrow>
          <h2
            className="mt-4 font-display font-black text-offWhite tracking-tight leading-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
          >
            Six categories. One fulfilment partner.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ title, description, icon }) => (
            <Card
              key={title}
              padding="lg"
              className="group hover:border-lime transition-colors duration-200"
            >
              <div className="mb-5 w-10 h-10 flex items-center justify-center rounded-lg bg-nearBlack border border-mutedLime group-hover:border-lime transition-colors duration-200">
                {icon}
              </div>
              <h3 className="font-display font-black text-xl text-offWhite mb-2">{title}</h3>
              <p className="font-body text-sm text-offWhite opacity-60 leading-relaxed">{description}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* ── 4. How it works ──────────────────────────────────────────────── */}
      <Section id="how-it-works" className="bg-panel border-y border-mutedLime">
        <div className="mb-14">
          <Eyebrow>The process</Eyebrow>
          <h2
            className="mt-4 font-display font-black text-offWhite tracking-tight leading-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
          >
            From deal to delivery in four steps.
          </h2>
        </div>

        {/* Desktop: horizontal timeline. Mobile: vertical stack. */}
        <div className="relative">
          {/* Connecting line — desktop only */}
          <div
            className="hidden lg:block absolute top-8 left-0 right-0 h-px bg-mutedLime"
            style={{ top: '2rem' }}
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-6">
            {steps.map(({ n, title, body }) => (
              <li key={n} className="relative flex flex-col">
                {/* Step number bubble */}
                <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-0">
                  <div className="relative z-10 flex-shrink-0 w-16 h-16 rounded-full bg-nearBlack border-2 border-lime flex items-center justify-center lg:mb-6">
                    <span className="font-mono font-medium text-lime text-sm">{n}</span>
                  </div>
                  {/* Mobile connecting line */}
                  <div className="lg:hidden flex-1 h-px bg-mutedLime opacity-40" aria-hidden="true" />
                </div>
                <div className="mt-4 lg:mt-0">
                  <h3 className="font-display font-black text-lg text-offWhite mb-2">{title}</h3>
                  <p className="font-body text-sm text-offWhite opacity-60 leading-relaxed">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* ── 5. Proof ─────────────────────────────────────────────────────── */}
      <Section>
        <div className="mb-14">
          <Eyebrow>Partner experience</Eyebrow>
          <h2
            className="mt-4 font-display font-black text-offWhite tracking-tight leading-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
          >
            What partners say.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(({ quote, name, company }) => (
            <Card key={company} padding="lg" className="flex flex-col gap-6">
              {/* Opening mark */}
              <span className="font-display font-black text-5xl text-lime leading-none select-none" aria-hidden="true">
                &ldquo;
              </span>
              <p className="font-body text-offWhite opacity-80 leading-relaxed flex-1 -mt-4">
                {quote}
              </p>
              <div className="border-t border-mutedLime pt-4">
                <div className="font-display font-black text-sm text-offWhite">{name}</div>
                <div className="font-mono text-xs text-mutedLime mt-0.5">{company}</div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* ── 6. CTA banner ────────────────────────────────────────────────── */}
      <section className="bg-lime" aria-labelledby="cta-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2
              id="cta-heading"
              className="font-display font-black text-nearBlack tracking-tight leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3rem)' }}
            >
              Ready to build at scale?
            </h2>
            <p className="mt-3 font-body text-nearBlack opacity-60 text-lg max-w-lg">
              Apply to become a Backlayr partner. We review every application and respond within 48 hours.
            </p>
          </div>
          <div className="flex-shrink-0">
            <Button
              href="/partners"
              variant="secondary"
              size="lg"
              className="!border-nearBlack !text-nearBlack hover:!bg-nearBlack hover:!text-lime"
            >
              Apply to Partner
            </Button>
          </div>
        </div>
      </section>

    </main>
  );
}
