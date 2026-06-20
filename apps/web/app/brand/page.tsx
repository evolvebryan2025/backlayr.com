import { colors, fonts } from '@backlayr/tokens';
import { Eyebrow, Pill, Card } from '@backlayr/ui';

// Brand page — server component, no 'use client' needed
export const metadata = {
  title: 'Brand — Backlayr',
  description: 'Backlayr brand guidelines: color, typography, logo, and voice.',
};

interface SwatchProps {
  hex: string;
  name: string;
  token: string;
  usage: string;
}

function Swatch({ hex, name, token, usage }: SwatchProps) {
  const isLight = hex === '#C6FB3A' || hex === '#EEF1E8' || hex === '#9BBF2E';
  return (
    <div className="flex flex-col gap-0">
      <div
        className="w-full h-20 rounded-t-lg border border-mutedLime border-b-0"
        style={{ backgroundColor: hex }}
        aria-hidden="true"
      />
      <div className="bg-panel rounded-b-lg border border-mutedLime p-4 flex flex-col gap-1">
        <span className="font-display font-black text-sm text-offWhite leading-tight">
          {name}
        </span>
        <code className="font-mono text-xs text-lime">{hex}</code>
        <span className="font-mono text-xs text-mutedLime uppercase tracking-widest">{token}</span>
        <p className="font-body text-xs text-offWhite opacity-60 mt-1 leading-relaxed">{usage}</p>
      </div>
    </div>
  );
}

interface TypeSpecimenProps {
  label: string;
  family: string;
  weight: string;
  size: string;
  sample: string;
  className: string;
}

function TypeSpecimen({ label, family, weight, size, sample, className }: TypeSpecimenProps) {
  return (
    <div className="border-b border-mutedLime border-opacity-30 pb-6 last:border-b-0 last:pb-0">
      <div className="flex items-baseline justify-between mb-3 gap-4 flex-wrap">
        <Eyebrow>{label}</Eyebrow>
        <span className="font-mono text-xs text-offWhite opacity-40">
          {family} · {weight} · {size}
        </span>
      </div>
      <p className={className} style={{ lineHeight: 1.1 }}>
        {sample}
      </p>
    </div>
  );
}

interface VoiceExampleProps {
  before: string;
  after: string;
  note: string;
}

function VoiceExample({ before, after, note }: VoiceExampleProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-panel rounded-lg p-5 border border-mutedLime border-opacity-40">
        <Eyebrow className="mb-3 block text-offWhite opacity-40">Before</Eyebrow>
        <p className="font-body text-sm text-offWhite opacity-60 leading-relaxed italic">
          &ldquo;{before}&rdquo;
        </p>
      </div>
      <div className="bg-panel rounded-lg p-5 border border-lime border-opacity-30">
        <Eyebrow className="mb-3 block">After</Eyebrow>
        <p className="font-body text-sm text-offWhite leading-relaxed">
          &ldquo;{after}&rdquo;
        </p>
      </div>
      <p className="font-body text-xs text-offWhite opacity-50 leading-relaxed md:col-span-2">
        {note}
      </p>
    </div>
  );
}

export default function BrandPage() {
  const swatches: SwatchProps[] = [
    {
      hex: colors.lime,
      name: 'Lime',
      token: 'lime',
      usage: 'Primary CTA buttons, logo mark, single accent per section. Never on white or off-white backgrounds.',
    },
    {
      hex: colors.nearBlack,
      name: 'Near-black',
      token: 'nearBlack',
      usage: 'Page background, nav, footer. Base layer everything builds on.',
    },
    {
      hex: colors.panel,
      name: 'Panel',
      token: 'panel',
      usage: 'Card backgrounds, sidebars, alternating sections. One step up from near-black.',
    },
    {
      hex: colors.offWhite,
      name: 'Off-white',
      token: 'offWhite',
      usage: 'All body copy and headings on dark backgrounds. Never as a background color.',
    },
    {
      hex: colors.mutedLime,
      name: 'Muted lime',
      token: 'mutedLime',
      usage: 'Eyebrow labels, dividers, card borders, Pill outlines, secondary hover states.',
    },
  ];

  const typeSpecimens: TypeSpecimenProps[] = [
    {
      label: 'H1 — Display',
      family: 'Archivo',
      weight: '900',
      size: '64px',
      sample: 'The build layer behind your brand.',
      className: 'font-display font-black text-offWhite text-5xl md:text-6xl tracking-tight',
    },
    {
      label: 'H2 — Section heading',
      family: 'Archivo',
      weight: '900',
      size: '40px',
      sample: 'Invisible execution. Wholesale pricing.',
      className: 'font-display font-black text-offWhite text-4xl tracking-tight',
    },
    {
      label: 'H3 — Sub-section',
      family: 'Archivo',
      weight: '800',
      size: '28px',
      sample: 'Voice agents, chatbots, automations.',
      className: 'font-display font-black text-offWhite text-2xl tracking-tight',
    },
    {
      label: 'Body — Default',
      family: 'Inter',
      weight: '400',
      size: '16px',
      sample: 'Partners sign clients, set their own prices, and take all the credit. We build everything invisibly and invoice wholesale.',
      className: 'font-body text-offWhite text-base leading-relaxed',
    },
    {
      label: 'Body — Small',
      family: 'Inter',
      weight: '400',
      size: '14px',
      sample: 'Every engagement has two numbers: a build fee and a monthly management fee. Both are set before work starts.',
      className: 'font-body text-offWhite text-sm leading-relaxed',
    },
    {
      label: 'Mono — Label / Data',
      family: 'JetBrains Mono',
      weight: '500',
      size: '12px',
      sample: 'INTEGRATION · PARTNER-INTAKE · WHOLESALE PRICING · GHL PIPELINE',
      className: 'font-mono text-mutedLime text-xs uppercase tracking-widest',
    },
  ];

  const voiceExamples: VoiceExampleProps[] = [
    {
      before: 'Backlayr delivers powerful, seamless AI solutions that help your business scale.',
      after: 'Backlayr builds the voice agent, chatbot, or automation your client needs — fully branded under your name, invoiced wholesale.',
      note: 'Names the deliverable. Names the relationship. Removes four adjectives describing the feeling of a thing, not the thing.',
    },
    {
      before: 'Our flexible pricing models can be customized to fit your unique business needs.',
      after: 'Every deal has two numbers: a build fee and a monthly management fee. Both are set before work starts.',
      note: 'Tells the partner what to expect, not how we feel about our pricing structure.',
    },
    {
      before: 'Ready to unlock your agency\'s true potential? Let\'s connect!',
      after: 'Tell us about the deal. We\'ll quote the build and management fee within 24 hours.',
      note: 'Describes what happens next. The partner knows the time expectation and what to do.',
    },
  ];

  return (
    <main
      className="min-h-dvh"
      style={{ backgroundColor: colors.nearBlack }}
    >
      {/* Page header */}
      <header
        className="border-b border-mutedLime"
        style={{ borderColor: colors.mutedLime }}
      >
        <div className="max-w-5xl mx-auto px-6 py-16">
          {/* Inline wordmark using SVG asset */}
          <div className="mb-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/assets/wordmark.svg"
              alt="Backlayr wordmark"
              width={280}
              height={67}
              style={{ height: 'auto' }}
            />
          </div>
          <Eyebrow className="mb-4 block">Brand Guidelines</Eyebrow>
          <h1
            className="font-display font-black text-offWhite text-5xl md:text-6xl tracking-tight leading-tight mb-4"
            style={{ color: colors.offWhite }}
          >
            The build layer<br />
            <span style={{ color: colors.lime }}>behind your brand.</span>
          </h1>
          <p className="font-body text-offWhite opacity-60 text-lg max-w-xl leading-relaxed">
            Color, type, logo, and voice — the complete specification for how Backlayr presents itself.
          </p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-20 flex flex-col gap-24">

        {/* Color */}
        <section aria-labelledby="color-heading">
          <div className="mb-10">
            <Eyebrow className="mb-3 block">01</Eyebrow>
            <h2
              id="color-heading"
              className="font-display font-black text-offWhite text-4xl tracking-tight"
              style={{ color: colors.offWhite }}
            >
              Color
            </h2>
            <p className="font-body text-offWhite opacity-50 mt-3 text-base max-w-lg leading-relaxed">
              Five colors. One accent. Every token is exported from{' '}
              <code className="font-mono text-mutedLime text-sm">@backlayr/tokens</code>.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {swatches.map((s) => (
              <Swatch key={s.hex} {...s} />
            ))}
          </div>

          {/* Usage rule callout */}
          <Card className="mt-6 border-lime border-opacity-30" padding="md">
            <div className="flex items-start gap-3">
              <Pill variant="lime">Rule</Pill>
              <p className="font-body text-sm text-offWhite leading-relaxed">
                Never lime text on white or off-white backgrounds.
                Lime is a dark-background-only accent — it fails WCAG AA contrast on light surfaces.
              </p>
            </div>
          </Card>
        </section>

        {/* Typography */}
        <section aria-labelledby="type-heading">
          <div className="mb-10">
            <Eyebrow className="mb-3 block">02</Eyebrow>
            <h2
              id="type-heading"
              className="font-display font-black text-offWhite text-4xl tracking-tight"
              style={{ color: colors.offWhite }}
            >
              Typography
            </h2>
            <p className="font-body text-offWhite opacity-50 mt-3 text-base max-w-lg leading-relaxed">
              Three faces. Each with a specific job. Archivo owns the hierarchy; Inter carries the content;
              JetBrains Mono marks the metadata.
            </p>
          </div>

          {/* Font family pills */}
          <div className="flex flex-wrap gap-3 mb-10">
            {Object.entries(fonts).map(([key, value]) => (
              <div key={key} className="bg-panel border border-mutedLime rounded-lg px-4 py-3">
                <Eyebrow className="block mb-1">{key}</Eyebrow>
                <span className="font-body text-offWhite text-sm">{value}</span>
              </div>
            ))}
          </div>

          <Card padding="lg">
            <div className="flex flex-col gap-8">
              {typeSpecimens.map((t) => (
                <TypeSpecimen key={t.label} {...t} />
              ))}
            </div>
          </Card>
        </section>

        {/* Logo and assets */}
        <section aria-labelledby="logo-heading">
          <div className="mb-10">
            <Eyebrow className="mb-3 block">03</Eyebrow>
            <h2
              id="logo-heading"
              className="font-display font-black text-offWhite text-4xl tracking-tight"
              style={{ color: colors.offWhite }}
            >
              Logo &amp; Assets
            </h2>
            <p className="font-body text-offWhite opacity-50 mt-3 text-base max-w-lg leading-relaxed">
              All assets live in{' '}
              <code className="font-mono text-mutedLime text-sm">brand/assets/</code>.
              Use the SVG source — never recreate from screenshots.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Wordmark */}
            <Card padding="lg">
              <Eyebrow className="mb-4 block">Wordmark</Eyebrow>
              <div
                className="rounded-lg flex items-center justify-start p-6"
                style={{ backgroundColor: colors.nearBlack }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/assets/wordmark.svg"
                  alt="Backlayr wordmark"
                  width={240}
                  height={57}
                  style={{ height: 'auto', maxWidth: '100%' }}
                />
              </div>
              <p className="font-mono text-xs text-offWhite opacity-40 mt-3">wordmark.svg — 420×100</p>
            </Card>

            {/* Logomark */}
            <Card padding="lg">
              <Eyebrow className="mb-4 block">Logomark</Eyebrow>
              <div
                className="rounded-lg flex items-center justify-start p-6"
                style={{ backgroundColor: colors.nearBlack }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/assets/logomark.svg"
                  alt="Backlayr logomark"
                  width={80}
                  height={80}
                  style={{ height: 'auto' }}
                />
              </div>
              <p className="font-mono text-xs text-offWhite opacity-40 mt-3">logomark.svg — 128×128</p>
            </Card>

            {/* Favicon */}
            <Card padding="lg">
              <Eyebrow className="mb-4 block">Favicon</Eyebrow>
              <div
                className="rounded-lg flex items-center justify-start p-6 gap-4"
                style={{ backgroundColor: colors.nearBlack }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/assets/favicon.svg"
                  alt="Backlayr favicon"
                  width={32}
                  height={32}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/assets/favicon.svg"
                  alt=""
                  aria-hidden="true"
                  width={16}
                  height={16}
                />
              </div>
              <p className="font-mono text-xs text-offWhite opacity-40 mt-3">favicon.svg — 32×32 (shown at 32px and 16px)</p>
            </Card>

            {/* Social avatar */}
            <Card padding="lg">
              <Eyebrow className="mb-4 block">Social Avatar</Eyebrow>
              <div
                className="rounded-lg flex items-center justify-start p-6"
                style={{ backgroundColor: colors.nearBlack }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/assets/social-avatar.svg"
                  alt="Backlayr social avatar"
                  width={80}
                  height={80}
                  style={{ height: 'auto' }}
                />
              </div>
              <p className="font-mono text-xs text-offWhite opacity-40 mt-3">social-avatar.svg — 400×400</p>
            </Card>

            {/* Email signature, full width */}
            <div className="md:col-span-2">
              <Card padding="lg">
                <Eyebrow className="mb-4 block">Email Signature</Eyebrow>
                <div
                  className="rounded-lg overflow-hidden"
                  style={{ backgroundColor: colors.nearBlack }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/brand/assets/email-signature.svg"
                    alt="Backlayr email signature"
                    width={600}
                    height={120}
                    style={{ height: 'auto', maxWidth: '100%', display: 'block' }}
                  />
                </div>
                <p className="font-mono text-xs text-offWhite opacity-40 mt-3">email-signature.svg — 600×120</p>
              </Card>
            </div>
          </div>

          {/* Logo rules */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <Card padding="md">
              <Eyebrow className="mb-4 block text-lime">Do</Eyebrow>
              <ul className="font-body text-sm text-offWhite space-y-2 opacity-80 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-lime mt-0.5 shrink-0" aria-hidden="true">+</span>
                  Use wordmark on near-black or panel backgrounds
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-lime mt-0.5 shrink-0" aria-hidden="true">+</span>
                  Use SVG source files — never rasterized screenshots
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-lime mt-0.5 shrink-0" aria-hidden="true">+</span>
                  Maintain minimum 120px width on screen
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-lime mt-0.5 shrink-0" aria-hidden="true">+</span>
                  Preserve clear space equal to the height of &ldquo;B&rdquo;
                </li>
              </ul>
            </Card>
            <Card padding="md">
              <Eyebrow className="mb-4 block text-offWhite opacity-40">Don&apos;t</Eyebrow>
              <ul className="font-body text-sm text-offWhite space-y-2 opacity-80 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-offWhite opacity-30 mt-0.5 shrink-0" aria-hidden="true">×</span>
                  Place the wordmark on white or off-white backgrounds
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-offWhite opacity-30 mt-0.5 shrink-0" aria-hidden="true">×</span>
                  Recolor the mark — off-white and lime are fixed
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-offWhite opacity-30 mt-0.5 shrink-0" aria-hidden="true">×</span>
                  Add shadows, glows, or outlines
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-offWhite opacity-30 mt-0.5 shrink-0" aria-hidden="true">×</span>
                  Stretch or compress the aspect ratio
                </li>
              </ul>
            </Card>
          </div>
        </section>

        {/* Voice */}
        <section aria-labelledby="voice-heading">
          <div className="mb-10">
            <Eyebrow className="mb-3 block">04</Eyebrow>
            <h2
              id="voice-heading"
              className="font-display font-black text-offWhite text-4xl tracking-tight"
              style={{ color: colors.offWhite }}
            >
              Voice &amp; Tone
            </h2>
            <p className="font-body text-offWhite opacity-50 mt-3 text-base max-w-lg leading-relaxed">
              Sharp, technical, and specific. Before/after rewrites show the standard.
            </p>
          </div>

          {/* Rules */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-10">
            {[
              { rule: 'Specific over adjective', desc: 'Name what it does, not how it feels.' },
              { rule: 'No stacking', desc: 'One adjective per noun, maximum.' },
              { rule: 'Active by default', desc: '"We build it" beats "it gets built."' },
              { rule: 'Name the thing', desc: 'Say "GHL pipeline," not "CRM workflow system."' },
              { rule: 'No motivational filler', desc: 'Cut: seamless, powerful, game-changing.' },
              { rule: 'Partner-side framing', desc: 'Partner benefit first. Our capabilities are evidence.' },
            ].map(({ rule, desc }) => (
              <Card key={rule} padding="md">
                <p className="font-display font-black text-offWhite text-sm tracking-tight mb-1">{rule}</p>
                <p className="font-body text-xs text-offWhite opacity-50 leading-relaxed">{desc}</p>
              </Card>
            ))}
          </div>

          {/* Before / after examples */}
          <div className="flex flex-col gap-8">
            {voiceExamples.map((ex, i) => (
              <VoiceExample key={i} {...ex} />
            ))}
          </div>
        </section>

        {/* Component reference */}
        <section aria-labelledby="components-heading">
          <div className="mb-10">
            <Eyebrow className="mb-3 block">05</Eyebrow>
            <h2
              id="components-heading"
              className="font-display font-black text-offWhite text-4xl tracking-tight"
              style={{ color: colors.offWhite }}
            >
              Components
            </h2>
            <p className="font-body text-offWhite opacity-50 mt-3 text-base max-w-lg leading-relaxed">
              All from{' '}
              <code className="font-mono text-mutedLime text-sm">@backlayr/ui</code>.
              Import by name — no defaults.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            {/* Buttons */}
            <Card padding="lg">
              <Eyebrow className="mb-5 block">Button</Eyebrow>
              <div className="flex flex-wrap gap-4 items-center">
                <a
                  href="#"
                  className="inline-flex items-center justify-center px-6 py-3 text-base rounded-lg bg-lime text-nearBlack font-display font-black tracking-tight transition-all duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-nearBlack"
                  style={{ backgroundColor: colors.lime, color: colors.nearBlack }}
                >
                  Primary
                </a>
                <a
                  href="#"
                  className="inline-flex items-center justify-center px-6 py-3 text-base rounded-lg bg-panel text-offWhite font-display font-black tracking-tight border-2 border-mutedLime hover:border-lime hover:text-lime transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-nearBlack"
                  style={{ backgroundColor: colors.panel, color: colors.offWhite, borderColor: colors.mutedLime }}
                >
                  Secondary
                </a>
                <a
                  href="#"
                  className="inline-flex items-center justify-center px-6 py-3 text-base rounded-lg bg-transparent text-offWhite font-display font-black tracking-tight border-2 border-transparent hover:text-lime hover:border-mutedLime transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-nearBlack"
                  style={{ color: colors.offWhite }}
                >
                  Ghost
                </a>
              </div>
            </Card>

            {/* Pills */}
            <Card padding="lg">
              <Eyebrow className="mb-5 block">Pill</Eyebrow>
              <div className="flex flex-wrap gap-3">
                <Pill>Default</Pill>
                <Pill variant="lime">Lime</Pill>
                <Pill variant="outline">Outline</Pill>
                <Pill>Voice Agent</Pill>
                <Pill variant="lime">Active</Pill>
                <Pill variant="outline">GHL</Pill>
              </div>
            </Card>

            {/* Eyebrow */}
            <Card padding="lg">
              <Eyebrow className="mb-5 block">Eyebrow</Eyebrow>
              <div className="flex flex-col gap-3">
                <div>
                  <Eyebrow>Services</Eyebrow>
                  <p className="font-display font-black text-offWhite text-2xl tracking-tight mt-1">
                    What we build for your clients
                  </p>
                </div>
                <p className="font-mono text-xs text-offWhite opacity-30">
                  Always uppercase, JetBrains Mono 500, tracking-widest, text-mutedLime
                </p>
              </div>
            </Card>
          </div>
        </section>

      </div>

      {/* Footer */}
      <footer
        className="border-t mt-12"
        style={{ borderColor: colors.mutedLime, backgroundColor: colors.nearBlack }}
      >
        <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-mono text-xs text-offWhite opacity-30 tracking-wide">
            &copy; {new Date().getFullYear()} Backlayr. Brand guidelines v1.
          </span>
          <span className="font-mono text-xs text-mutedLime opacity-60 tracking-widest uppercase">
            backlayr.com
          </span>
        </div>
      </footer>
    </main>
  );
}
