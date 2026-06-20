import { Footer } from '@backlayr/ui';
import React from 'react';

const links = [
  { label: 'Partner Pitch', href: '/pitch' },
  { label: 'Apply to Partner', href: '/partners' },
  { label: 'Contact', href: '/contact' },
  { label: 'Brand', href: '/brand' },
];

export function SiteFooter() {
  return <Footer links={links} companyName="Backlayr" />;
}
