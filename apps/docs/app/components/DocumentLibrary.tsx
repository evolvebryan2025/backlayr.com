'use client';

import React, { useState } from 'react';
import { Pill } from '@backlayr/ui';
import { Button } from '@backlayr/ui';
import { Eyebrow } from '@backlayr/ui';

export interface Document {
  id: string;
  title: string;
  category: 'Strategy' | 'Legal' | 'Ops' | 'Sales' | 'Finance';
  description: string;
  filename: string;
  fileType: 'PDF' | 'DOCX';
  dateAdded: string;
}

type Category = 'All' | 'Strategy' | 'Legal' | 'Ops' | 'Sales' | 'Finance';

const CATEGORIES: Category[] = ['All', 'Strategy', 'Legal', 'Ops', 'Sales', 'Finance'];

const CATEGORY_PILL_VARIANT: Record<string, 'default' | 'lime' | 'outline'> = {
  Strategy: 'outline',
  Legal: 'outline',
  Ops: 'outline',
  Sales: 'outline',
  Finance: 'outline',
};

interface DocumentLibraryProps {
  documents: Document[];
}

export function DocumentLibrary({ documents }: DocumentLibraryProps) {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filtered = activeCategory === 'All'
    ? documents
    : documents.filter((d) => d.category === activeCategory);

  return (
    <div className="flex flex-col gap-8">
      {/* Top bar: filter tabs + download all */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Category tabs */}
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter by category"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              className={[
                'font-mono text-xs font-medium uppercase tracking-widest px-4 py-2 rounded-md border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-nearBlack',
                activeCategory === cat
                  ? 'bg-lime text-nearBlack border-lime'
                  : 'bg-transparent text-mutedLime border-mutedLime hover:border-lime hover:text-lime',
              ].join(' ')}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Download all */}
        <a
          href="/api/download-all"
          download="backlayr-documents.zip"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-lime text-nearBlack font-display font-bold text-sm rounded-lg hover:bg-opacity-90 active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-nearBlack whitespace-nowrap"
        >
          <DownloadAllIcon />
          Download All (.zip)
        </a>
      </div>

      {/* Count */}
      <p className="font-mono text-xs text-mutedLime">
        {filtered.length} {filtered.length === 1 ? 'document' : 'documents'}
        {activeCategory !== 'All' ? ` in ${activeCategory}` : ' across all categories'}
      </p>

      {/* Document list */}
      <div className="flex flex-col divide-y divide-mutedLime divide-opacity-30">
        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <p className="font-mono text-sm text-mutedLime">No documents in this category yet.</p>
          </div>
        )}
        {filtered.map((doc) => (
          <DocumentRow key={doc.id} doc={doc} />
        ))}
      </div>
    </div>
  );
}

function DocumentRow({ doc }: { doc: Document }) {
  return (
    <div className="group relative grid grid-cols-1 gap-3 py-5 pl-0 pr-0 sm:grid-cols-[1fr_auto] sm:items-center transition-all duration-150 hover:pl-3">
      {/* Lime left-border indicator on hover */}
      <span
        className="pointer-events-none absolute left-0 top-0 h-full w-0.5 bg-lime opacity-0 group-hover:opacity-100 transition-opacity duration-150"
        aria-hidden="true"
      />

      {/* Left: title + meta */}
      <div className="flex flex-col gap-1.5 min-w-0">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-display font-black text-offWhite text-base tracking-tight leading-tight">
            {doc.title}
          </span>
          <Pill variant={CATEGORY_PILL_VARIANT[doc.category] ?? 'default'}>
            {doc.category}
          </Pill>
          <span className="font-mono text-xs text-mutedLime border border-mutedLime rounded px-1.5 py-0.5">
            {doc.fileType}
          </span>
        </div>
        <p className="font-body text-sm text-offWhite opacity-60 leading-snug">
          {doc.description}
        </p>
        <span className="font-mono text-xs text-mutedLime opacity-50">
          Added {formatDate(doc.dateAdded)}
        </span>
      </div>

      {/* Right: download button */}
      <div className="flex-shrink-0">
        <a
          href={`/documents/${doc.filename}`}
          download={doc.filename}
          className="inline-flex items-center gap-2 px-4 py-2 border border-mutedLime text-offWhite font-mono text-xs font-medium rounded-md hover:border-lime hover:text-lime transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-nearBlack"
          aria-label={`Download ${doc.title}`}
        >
          <DownloadIcon />
          Download
        </a>
      </div>
    </div>
  );
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function DownloadIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 1v8M4 7l3 3 3-3M2 11h10" />
    </svg>
  );
}

function DownloadAllIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 1v9M5 8l3 3 3-3M1 13h14" />
    </svg>
  );
}

export default DocumentLibrary;
