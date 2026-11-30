'use client';

import { MapPin, CheckCircle2, CreditCard, Send, ArrowRight } from 'lucide-react';
import { Section, Container } from '@/components/ui/container';
import { useEnquiry } from '@/hooks/useEnquiry';
import { HowToBookSection } from '@/lib/cms-store';

interface HowToBookProps {
  section?: HowToBookSection;
}

export function HowToBook({ section }: HowToBookProps = {}) {
  const { openCustomTour } = useEnquiry();

  const badge = section?.badge || 'Seamless Journey';
  const title = section?.title || 'How It Works';
  const subtitle =
    section?.subtitle ||
    'A transparent 4-step process designed to take the stress out of holiday planning.';
  const ctaText = section?.ctaText || 'Start Your Enquiry Today';

  const ICONS = [MapPin, CheckCircle2, CreditCard, Send];

  const STEPS = section?.steps?.length
    ? section.steps
    : [
        {
          number: '01',
          title: 'Choose Destination',
          desc: 'Browse our curated destinations or specify your dream itinerary and dates.',
        },
        {
          number: '02',
          title: 'Select Package or Mode',
          desc: 'Choose your preferred travel class, hotel category, and inclusion options.',
        },
        {
          number: '03',
          title: 'Receive Instant Quote',
          desc: 'Our specialists share a verified transparent quotation with confirmed availability.',
        },
        {
          number: '04',
          title: 'Pack Bags & Enjoy',
          desc: 'Receive your e-tickets and vouchers with 24/7 WhatsApp assistance throughout.',
        },
      ];

  return (
    <Section id="how-to-book" padding="lg" className="bg-white relative border-y border-slate-100">
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span
            suppressHydrationWarning
            className="text-xs font-semibold uppercase tracking-wider text-brand-orange"
          >
            {badge}
          </span>
          <h2 suppressHydrationWarning className="section-title mt-2">
            {title}
          </h2>
          <p suppressHydrationWarning className="section-subtitle mx-auto mt-3">
            {subtitle}
          </p>
        </div>

        {/* 4-Step Visual Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {STEPS.map((step, idx) => {
            const Icon = ICONS[idx] || Send;
            return (
              <div
                key={step.number || idx}
                className="relative bg-slate-50/80 rounded-2xl p-6 border border-slate-200/70 hover:border-slate-300 hover:bg-white hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-slate-300 tracking-tight">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-orange-50 shadow-sm border border-orange-100 text-brand-orange flex items-center justify-center">
                      <Icon className="w-5 h-5 text-brand-orange" />
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-brand-deep mb-2">{step.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{step.desc}</p>
                </div>

                {idx < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-slate-300">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={openCustomTour}
            className="btn-sky px-8 py-3.5 text-sm"
          >
            {ctaText}
          </button>
        </div>
      </Container>
    </Section>
  );
}
