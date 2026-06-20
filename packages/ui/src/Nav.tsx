'use client';

import React, { useState } from 'react';

interface NavLink {
  label: string;
  href: string;
}

interface NavCta {
  label: string;
  href: string;
}

interface NavProps {
  logo: React.ReactNode;
  links: NavLink[];
  cta: NavCta;
}

export function Nav({ logo, links, cta }: NavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-nearBlack border-b border-mutedLime sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">{logo}</div>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-sm font-medium text-offWhite hover:text-lime transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex">
            <a
              href={cta.href}
              className="inline-flex items-center justify-center px-5 py-2 bg-lime text-nearBlack font-display font-bold text-sm rounded-lg hover:bg-opacity-90 active:scale-[0.98] transition-all duration-150"
            >
              {cta.label}
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-offWhite hover:text-lime focus:outline-none focus-visible:ring-2 focus-visible:ring-lime"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              /* X icon */
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                />
              </svg>
            ) : (
              /* Hamburger icon */
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-panel border-t border-mutedLime">
          <div className="px-4 pt-3 pb-4 flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 rounded-md font-body text-sm font-medium text-offWhite hover:text-lime hover:bg-nearBlack transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-mutedLime mt-2">
              <a
                href={cta.href}
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center px-5 py-2.5 bg-lime text-nearBlack font-display font-bold text-sm rounded-lg hover:bg-opacity-90 active:scale-[0.98] transition-all duration-150"
              >
                {cta.label}
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Nav;
