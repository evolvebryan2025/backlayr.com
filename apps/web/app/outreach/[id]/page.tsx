import fs from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';

type ManifestEntry = {
  id: string;
  title: string;
  file: string;
  type: string;
  description: string;
};

const CONTENT_DIR = path.join(process.cwd(), '..', '..', 'content', 'outreach');

function readManifest(): ManifestEntry[] {
  const manifestPath = path.join(CONTENT_DIR, 'index.json');
  const raw = fs.readFileSync(manifestPath, 'utf-8');
  return JSON.parse(raw) as ManifestEntry[];
}

export function generateStaticParams() {
  const manifest = readManifest();
  return manifest.map((entry) => ({ id: entry.id }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const manifest = readManifest();
  const entry = manifest.find((e) => e.id === params.id);
  if (!entry) return { title: 'Not Found' };
  return {
    title: entry.title,
    description: entry.description,
  };
}

const TYPE_LABELS: Record<string, string> = {
  DM: 'Direct Message',
  Email: 'Email Template',
  Sequence: 'Follow-Up Sequence',
  Script: 'Call Script',
};

export default function OutreachTemplatePage({
  params,
}: {
  params: { id: string };
}) {
  const manifest = readManifest();
  const entry = manifest.find((e) => e.id === params.id);

  if (!entry) {
    notFound();
  }

  const filePath = path.join(CONTENT_DIR, entry.file);
  const content = fs.readFileSync(filePath, 'utf-8');

  const typeLabel = TYPE_LABELS[entry.type] ?? entry.type;

  // Determine adjacent entries for prev/next navigation
  const currentIndex = manifest.findIndex((e) => e.id === params.id);
  const prev = currentIndex > 0 ? manifest[currentIndex - 1] : null;
  const next = currentIndex < manifest.length - 1 ? manifest[currentIndex + 1] : null;

  return (
    <main className="min-h-dvh bg-[#0A0C0A] pb-24">
      {/* Header nav */}
      <header className="border-b border-[#9BBF2E] px-6 py-5 flex items-center gap-4">
        <a
          href="/"
          className="font-mono text-xs text-[#9BBF2E] hover:text-[#C6FB3A] transition-colors duration-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C6FB3A] rounded"
        >
          backlayr.com
        </a>
        <span className="text-[#9BBF2E] text-xs" aria-hidden="true">/</span>
        <a
          href="/outreach"
          className="font-mono text-xs text-[#9BBF2E] hover:text-[#C6FB3A] transition-colors duration-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C6FB3A] rounded"
        >
          outreach
        </a>
        <span className="text-[#9BBF2E] text-xs" aria-hidden="true">/</span>
        <span className="font-mono text-xs text-[#EEF1E8] truncate max-w-[200px]">
          {entry.id}
        </span>

        <div className="ml-auto flex items-center gap-3">
          <span className="inline-flex items-center rounded-full px-3 py-0.5 font-mono text-xs font-medium tracking-wide bg-[#C6FB3A] text-[#0A0C0A] border border-[#C6FB3A]">
            INTERNAL
          </span>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 pt-14">
        {/* Meta */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-flex items-center rounded-full px-3 py-0.5 font-mono text-xs font-medium tracking-wide bg-[#1a1f14] text-[#9BBF2E] border border-[#9BBF2E]">
              {typeLabel}
            </span>
            <span className="font-mono text-xs text-[#9BBF2E]">{entry.file}</span>
          </div>

          <h1 className="font-display font-black text-[#EEF1E8] text-4xl md:text-5xl leading-tight mb-4">
            {entry.title}
          </h1>

          <p className="font-body text-[#9BBF2E] text-base leading-relaxed">
            {entry.description}
          </p>
        </div>

        {/* Content block */}
        <div className="bg-[#12150F] border border-[#9BBF2E] rounded-xl overflow-hidden">
          {/* File label bar */}
          <div className="flex items-center justify-between px-6 py-3 border-b border-[#9BBF2E] bg-[#0A0C0A]">
            <span className="font-mono text-xs text-[#9BBF2E] uppercase tracking-widest">
              {entry.file}
            </span>
            {/* Copy button — client-side only, progressive enhancement via inline script */}
            <button
              type="button"
              id="copy-btn"
              className="font-mono text-xs text-[#9BBF2E] hover:text-[#C6FB3A] transition-colors duration-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C6FB3A] rounded"
              onClick={undefined}
            >
              Copy
            </button>
          </div>

          {/* Markdown rendered as pre-formatted text */}
          <div className="px-6 py-8 overflow-x-auto">
            <pre
              id="template-content"
              className="font-mono text-sm text-[#EEF1E8] whitespace-pre-wrap leading-relaxed"
            >
              {content}
            </pre>
          </div>
        </div>

        {/* Inline copy script — no external deps, works without JS framework */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
(function() {
  var btn = document.getElementById('copy-btn');
  var content = document.getElementById('template-content');
  if (btn && content) {
    btn.addEventListener('click', function() {
      navigator.clipboard.writeText(content.textContent || '').then(function() {
        btn.textContent = 'Copied';
        setTimeout(function() { btn.textContent = 'Copy'; }, 2000);
      });
    });
  }
})();
            `.trim(),
          }}
        />

        {/* Prev / Next navigation */}
        <nav
          className="mt-12 grid grid-cols-2 gap-4"
          aria-label="Template navigation"
        >
          {prev ? (
            <a
              href={`/outreach/${prev.id}`}
              className="group flex flex-col gap-1 bg-[#12150F] border border-[#9BBF2E] rounded-xl px-5 py-4 hover:border-[#C6FB3A] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FB3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0C0A]"
            >
              <span className="font-mono text-xs text-[#9BBF2E] group-hover:text-[#C6FB3A] transition-colors">
                &larr; Previous
              </span>
              <span className="font-display font-black text-[#EEF1E8] text-sm leading-snug">
                {prev.title}
              </span>
            </a>
          ) : (
            <div aria-hidden="true" />
          )}

          {next ? (
            <a
              href={`/outreach/${next.id}`}
              className="group flex flex-col gap-1 bg-[#12150F] border border-[#9BBF2E] rounded-xl px-5 py-4 hover:border-[#C6FB3A] transition-colors duration-150 text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FB3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0C0A]"
            >
              <span className="font-mono text-xs text-[#9BBF2E] group-hover:text-[#C6FB3A] transition-colors">
                Next &rarr;
              </span>
              <span className="font-display font-black text-[#EEF1E8] text-sm leading-snug">
                {next.title}
              </span>
            </a>
          ) : (
            <div aria-hidden="true" />
          )}
        </nav>

        {/* Back link */}
        <div className="mt-8 text-center">
          <a
            href="/outreach"
            className="font-mono text-xs text-[#9BBF2E] hover:text-[#C6FB3A] transition-colors duration-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C6FB3A] rounded"
          >
            &larr; All templates
          </a>
        </div>
      </div>
    </main>
  );
}
