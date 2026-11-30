'use client';

import Link from 'next/link';
import { Section, Container } from '@/components/ui/container';
import { Mail, Phone, MapPin, Send, Plane, Compass, Globe, Instagram, Facebook, Twitter, ShieldCheck } from 'lucide-react';
import { BrandingSettings } from '@/lib/cms-store';

interface FooterProps {
  branding?: BrandingSettings;
}

const NAV_GROUPS = [
  {
    title: 'Explore',
    items: [
      { label: 'Featured Destinations', href: '#destinations' },
      { label: 'Popular Packages', href: '#packages' },
      { label: 'Class Tiers & Rates', href: '#pricing' },
      { label: 'How It Works', href: '#how-to-book' },
      { label: 'Traveler Reviews', href: '#testimonials' },
    ],
  },
  {
    title: 'Services',
    items: [
      { label: 'Flight Tickets', href: '#services' },
      { label: 'Train Reservations', href: '#services' },
      { label: 'Intercity Bus Bookings', href: '#services' },
      { label: 'Hotel & Resort Stays', href: '#services' },
      { label: 'Custom Tour Planning', href: '#pricing' },
    ],
  },
  {
    title: 'Assurance',
    items: [
      { label: 'Transparent Quotations', href: '#how-to-book' },
      { label: 'Verified Partner PNRs', href: '#how-to-book' },
      { label: '24/7 WhatsApp Concierge', href: '#contact' },
      { label: 'Secure Payment Channels', href: '#how-to-book' },
      { label: 'Privacy & Terms', href: '#contact' },
    ],
  },
];

export function Footer({ branding }: FooterProps = {}) {
  const siteName = branding?.siteName || 'Musafirnama';
  const subtitle = branding?.subtitle ?? '';
  const tagline = branding?.tagline || 'Har Safar, Aapke Naam.';
  const phone = branding?.phone || '+91 11 2345 6789';
  const email = branding?.email || 'hello@musafirnama.example.com';
  const address = branding?.address || 'Connaught Place, New Delhi, Delhi 110001, India';
  const copyright =
    branding?.copyrightText || `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`;
  const disclaimer =
    branding?.disclaimerText ||
    'Domestic and international flight fares, hotel tariffs, and package rates are subject to real-time seat/room availability and final partner terms.';

  // Hero & Footer Dark Theme Logo
  const footerLogoSrc =
    branding?.darkLogoImageUrl ||
    (branding?.logoImageUrl && !branding.logoImageUrl.includes('musafirnama-logo')
      ? branding.logoImageUrl
      : '/images/musafirnama-logo-white.png');

  return (
    <footer className="bg-brand-deep text-white border-t border-brand-orange/40">
      <Section padding="lg" className="pt-16 pb-12">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-12 pb-12 border-b border-white/10">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <div className="flex items-center gap-2.5">
                {branding?.logoType === 'image' && (footerLogoSrc || branding.logoImageUrl) ? (
                  <div className="h-14 sm:h-16 md:h-20 w-auto max-w-[260px] sm:max-w-[340px] flex items-center justify-start">
                    <img
                      src={footerLogoSrc}
                      alt={siteName}
                      className="h-full w-auto max-h-14 sm:max-h-16 md:max-h-20 object-contain"
                    />
                  </div>
                ) : (
                  <>
                    <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-brand-orange">
                      {branding?.logoIcon === 'Plane' ? (
                        <Plane className="w-4 h-4" />
                      ) : branding?.logoIcon === 'Compass' ? (
                        <Compass className="w-4 h-4" />
                      ) : branding?.logoIcon === 'Globe' ? (
                        <Globe className="w-4 h-4" />
                      ) : (
                        <Send className="w-4 h-4 -rotate-45" />
                      )}
                    </div>
                    <div>
                      <span
                        suppressHydrationWarning
                        className="block text-lg font-bold tracking-tight text-white leading-none"
                      >
                        {siteName}
                      </span>
                      {subtitle ? (
                        <span
                          suppressHydrationWarning
                          className="text-[10px] uppercase tracking-widest text-slate-400 font-medium block mt-0.5"
                        >
                          {subtitle}
                        </span>
                      ) : null}
                    </div>
                  </>
                )}
              </div>

              <p suppressHydrationWarning className="text-slate-300 text-sm leading-relaxed max-w-sm font-normal">
                {tagline}. Licensed full-service digital travel agency providing domestic & international air tickets, confirmed railway bookings, luxury bus reservations, and bespoke holiday packages.
              </p>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href={branding?.instagram || 'https://instagram.com'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={branding?.facebook || 'https://facebook.com'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={branding?.twitter || 'https://x.com'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Link Columns */}
            <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-6">
              {NAV_GROUPS.map((group) => (
                <div key={group.title} className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {group.title}
                  </h4>
                  <ul className="space-y-2 text-xs">
                    {group.items.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className="text-slate-300 hover:text-brand-orange transition-colors font-medium"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Contact Column */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Direct Contact
              </h4>
              <div className="space-y-2.5 text-xs text-slate-300">
                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                  <span>{phone}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                  <span className="break-all">{email}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                  <span>{address}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Legal Sub-Footer */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
            <p suppressHydrationWarning>{copyright}</p>
            <p suppressHydrationWarning className="text-[11px] text-slate-500 max-w-lg text-center sm:text-right">
              {disclaimer}
            </p>
          </div>
        </Container>
      </Section>
    </footer>
  );
}
