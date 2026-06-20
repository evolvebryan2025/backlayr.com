import { Nav } from '@backlayr/ui';
import React from 'react';

const links = [
  { label: 'Services', href: '/#services' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Partner Pitch', href: '/pitch' },
  { label: 'Docs', href: 'https://docs.backlayr.com' },
];

const cta = { label: 'Apply to Partner', href: '/partners' };

const logo = (
  <a href="/" className="font-display font-black text-xl text-offWhite tracking-tight hover:text-lime transition-colors duration-150">
    BACKLAYR
    <span className="text-lime">.</span>
  </a>
);

export function SiteNav() {
  return <Nav logo={logo} links={links} cta={cta} />;
}
