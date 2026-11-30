'use client';

import { Section, Container } from '@/components/ui/container';
import { Headset, Users, Wallet, Layers, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { AboutSection, BrandingSettings } from '@/lib/cms-store';

interface AboutProps {
  about?: AboutSection;
  branding?: BrandingSettings;
}

const ICON_MAP: Record<string, any> = {
  Headset,
  Layers,
  Wallet,
  Users,
};

export function About({ about, branding }: AboutProps = {}) {
  const badge = about?.badge || 'About Musafirnama';
  const title = about?.title || branding?.tagline || 'Har Safar, Aapke Naam.';
  const subtitle =
    about?.subtitle ||
    'We are an independent, customer-centric travel advisory dedicated to genuine value and transparent planning. From domestic rail and bus connectivity to international air travel and luxury villa escapes, every reservation is managed with meticulous attention to detail.';

  const storyCardTag = about?.storyCardTag || 'Our Philosophy';
  const storyCardTitle = about?.storyCardTitle || 'More Than Bookings. We Handcraft Journeys.';
  const storyCardImage =
    about?.storyCardImage ||
    'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80';

  const WHY_ITEMS = about?.whyItems?.length
    ? about.whyItems
    : [
        {
          title: 'Competitive Market Fares',
          text: 'Fares benchmarked with verified market tariffs, ensuring transparent value with zero hidden surcharges.',
          icon: 'Wallet' as const,
        },
        {
          title: 'Personalized Travel Design',
          text: 'Custom holiday itineraries curated around your budget, pace, and specific travel preferences.',
          icon: 'Layers' as const,
        },
        {
          title: 'Dedicated Assistance',
          text: 'End-to-end guidance from preliminary enquiry to hotel check-in and safe return.',
          icon: 'Headset' as const,
        },
        {
          title: 'Single-Window Convenience',
          text: 'Flights, railway, luxury bus, and hotel bookings seamlessly consolidated into one itinerary.',
          icon: 'Users' as const,
        },
      ];

  return (
    <Section id="about" padding="lg" className="bg-[#FAFBFD] relative">
      <Container>
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Visual Side */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_50px_-15px_rgba(11,31,63,0.15)] border border-slate-200/80 aspect-[4/5] bg-slate-900">
              <img
                src={storyCardImage}
                alt="Traveler journey"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#022340]/90 via-[#022340]/30 to-transparent" />

              {/* Floating Verified Trust Pill */}
              <div className="absolute top-5 left-5 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full flex items-center gap-2 shadow-sm">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span className="text-xs font-bold text-brand-deep">Authorized Travel Agency</span>
              </div>

              {/* Bottom Card Copy */}
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span suppressHydrationWarning className="text-xs font-semibold uppercase tracking-wider text-brand-orange">
                  {storyCardTag}
                </span>
                <h3 suppressHydrationWarning className="text-2xl font-bold mt-1 text-white leading-snug">
                  {storyCardTitle}
                </h3>
              </div>
            </div>
          </div>

          {/* Editorial Content Side */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <div
                suppressHydrationWarning
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-brand-orange text-xs font-semibold uppercase tracking-wider mb-4 border border-orange-100"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{badge}</span>
              </div>
              <h2 suppressHydrationWarning className="section-title">
                {title}
              </h2>
              <p suppressHydrationWarning className="section-subtitle mt-4 text-slate-600">
                {subtitle}
              </p>
            </div>

            {/* 4 Pillars Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {WHY_ITEMS.map((item, idx) => {
                const IconComponent = ICON_MAP[item.icon] || Headset;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-brand-orange/40 transition-colors shadow-sm"
                  >
                    <div className="w-9 h-9 rounded-xl bg-orange-50 text-brand-orange flex items-center justify-center mb-3">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <h4 className="font-bold text-brand-deep text-sm mb-1">{item.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
