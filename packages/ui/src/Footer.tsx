import React from 'react';

interface FooterLink {
  label: string;
  href: string;
}

interface FooterProps {
  links: FooterLink[];
  companyName: string;
}

export function Footer({ links, companyName }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-nearBlack border-t border-mutedLime">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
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

          {/* Copyright */}
          <p className="font-mono text-xs text-offWhite opacity-40 tracking-wide whitespace-nowrap">
            &copy; {year} {companyName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
