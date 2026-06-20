import documentsData from '../public/documents/documents.json';
import { DocumentLibrary } from './components/DocumentLibrary';
import type { Document } from './components/DocumentLibrary';
import { Eyebrow } from '@backlayr/ui';

export const metadata = {
  title: 'Document Library',
  description: 'Internal document library for Backlayr partners — agreements, SOPs, pricing, and playbooks.',
};

export default function DocsHome() {
  const documents = documentsData as Document[];

  return (
    <main className="min-h-dvh bg-nearBlack">
      {/* Header */}
      <header className="border-b border-mutedLime border-opacity-30 bg-panel">
        <div className="mx-auto max-w-6xl px-6 py-10 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <Eyebrow>Internal Access</Eyebrow>
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-lime" aria-hidden="true" />
                <span className="font-mono text-xs text-mutedLime">docs.backlayr.com</span>
              </div>
              <h1 className="font-display font-black text-offWhite text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
                Document Library
              </h1>
              <p className="font-body text-sm text-offWhite opacity-50 max-w-lg">
                Agreements, operating procedures, pricing tools, and playbooks for Backlayr partners.
                Download individually or grab everything as a ZIP.
              </p>
            </div>

            {/* Logo wordmark */}
            <div className="flex-shrink-0">
              <span className="font-display font-black text-xl tracking-tight text-offWhite opacity-40 select-none">
                BACKLAYR
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Body */}
      <section className="mx-auto max-w-6xl px-6 py-10 sm:px-8 lg:px-12">
        <DocumentLibrary documents={documents} />
      </section>

      {/* Footer rule */}
      <footer className="mx-auto max-w-6xl px-6 pb-10 sm:px-8 lg:px-12">
        <div className="border-t border-mutedLime border-opacity-20 pt-6 flex items-center justify-between">
          <span className="font-mono text-xs text-mutedLime opacity-50">
            The build layer behind your brand.
          </span>
          <a
            href="https://backlayr.com"
            className="font-mono text-xs text-mutedLime opacity-50 hover:opacity-100 hover:text-lime transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime rounded"
          >
            backlayr.com
          </a>
        </div>
      </footer>
    </main>
  );
}
