import React from 'react';

interface FooterLink {
  label: string;
  href: string;
}

const columns: { heading: string; links: FooterLink[] }[] = [
  {
    heading: 'Navigate',
    links: [
      { label: 'Services', href: '/#services' },
      { label: 'How it works', href: '/#how-it-works' },
      { label: 'Who builds it', href: '/#team' },
    ],
  },
  {
    heading: 'Work with us',
    links: [
      { label: 'Apply to Partner', href: '/partners' },
      { label: 'Partner Pitch', href: '/pitch' },
      { label: 'Start a conversation', href: '/contact' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Docs', href: 'https://docs.backlayr.com' },
      { label: 'Brand', href: '/brand' },
    ],
  },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-nearBlack border-t border-mutedLime">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 lg:gap-8">
          {/* Brand + contact */}
          <div>
            <a
              href="/"
              className="font-display font-black text-xl text-offWhite tracking-tight hover:text-lime transition-colors duration-150"
            >
              BACKLAYR<span className="text-lime">.</span>
            </a>
            <p className="mt-4 font-body text-sm text-offWhite opacity-60 leading-relaxed max-w-xs">
              The build layer behind your brand. White-label AI systems, built invisibly and
              delivered under your name.
            </p>
            <a
              href="mailto:hello@backlayr.com"
              className="mt-5 inline-block font-mono text-sm text-lime hover:underline underline-offset-4"
            >
              hello@backlayr.com
            </a>
          </div>

          {/* Link columns */}
          {columns.map(({ heading, links }) => (
            <nav key={heading} aria-label={heading}>
              <h2 className="font-mono text-xs uppercase tracking-widest text-mutedLime mb-4">
                {heading}
              </h2>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="font-body text-sm text-offWhite opacity-60 hover:opacity-100 hover:text-lime transition-all duration-150"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-mutedLime flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="font-mono text-xs text-offWhite opacity-40 tracking-wide">
            &copy; {year} Backlayr. All rights reserved.
          </p>
          <p className="font-mono text-xs text-offWhite opacity-40 tracking-wide">
            Founder-built · 100% white-label · No lock-in
          </p>
        </div>
      </div>
    </footer>
  );
}
