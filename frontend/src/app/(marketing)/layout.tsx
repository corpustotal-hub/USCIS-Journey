'use client';

import React from 'react';
import { Navigation, Footer } from '@uscis-journey/ui';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Features', href: '/features' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Resources', href: '/resources' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const Logo = () => (
  <div className="flex items-center space-x-2">
    <div className="w-8 h-8 rounded-lg bg-indigo-600 dark:bg-indigo-500 flex items-center justify-center text-white font-black text-lg">
      U
    </div>
    <span className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">USCIS-Journey</span>
  </div>
);

const footerCategories = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '/features' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Resources', href: '/resources' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const handleCta = () => {
    window.location.href = '/contact';
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation 
        links={navLinks} 
        logo={<Logo />} 
        ctaText="Get Started" 
        onCtaClick={handleCta}
      />
      <main className="flex-1 bg-slate-50 dark:bg-slate-900 transition-colors duration-200">{children}</main>
      <Footer 
        logo={
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-slate-950 font-black text-lg">
              U
            </div>
            <span className="text-lg font-bold text-white tracking-tight">USCIS-Journey</span>
          </div>
        }
        brandText="USCIS-Journey is an AI-powered, high-security SaaS platform guiding applicants through their U.S. citizenship and immigration journey."
        categories={footerCategories}
      />
    </div>
  );
}
