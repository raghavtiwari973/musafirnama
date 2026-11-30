'use client';

import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { Section, Container } from '@/components/ui/container';
import { useEnquiry } from '@/hooks/useEnquiry';
import { TravelTiersSection } from '@/lib/cms-store';

interface TravelTiersProps {
  section?: TravelTiersSection;
}

export function TravelTiers({ section }: TravelTiersProps = {}) {
  const { openCustomTour } = useEnquiry();

  const badge = section?.badge || 'Transparent Travel Standards';
  const title = section?.title || 'Travel Class & Tier Options';
  const subtitle =
    section?.subtitle ||
    'Choose the tier that matches your comfort expectations. We customize every itinerary with transparent rates and guaranteed hotel standards.';

  const TIERS = section?.tiers?.length
    ? section.tiers
    : [
        {
          name: 'Economy',
          tagline: 'Great value for smart and essential travelers',
          price: '₹14,999',
          period: 'per person approx.',
          isPopular: false,
          features: [
            'Economy Flights / 3AC Trains',
            '20kg Baggage Allowance',
            'Verified 3-Star Hotels',
            'Standard Airport / Station Transfers',
            'Group Sightseeing Tours',
            'WhatsApp Travel Support',
          ],
        },
        {
          name: 'Premium',
          tagline: 'Enhanced comfort, convenience and verified 4-star stays',
          price: '₹28,500',
          period: 'per person approx.',
          isPopular: true,
          badge: 'Most Popular',
          features: [
            'Premium Economy / 2AC Trains',
            '25kg Baggage Allowance',
            'Handpicked 4-Star Stays',
            'Dedicated Private Transfers',
            'Curated City & Cultural Tours',
            'Priority WhatsApp & Call Concierge',
          ],
        },
        {
          name: 'Business',
          tagline: 'Luxury flexibility and premier executive hospitality',
          price: '₹55,000',
          period: 'per person approx.',
          isPopular: false,
          features: [
            'Business Class Flights / 1AC Coupé',
            '30kg Baggage Allowance',
            '5-Star Luxury Hotels & Resorts',
            'Private Chauffeur-Driven Sedan',
            'Exclusive Lounge & Priority Access',
            '24/7 Dedicated Trip Manager',
          ],
        },
        {
          name: 'Luxury Villa',
          tagline: 'Bespoke private estates and tailor-made VIP travel',
          price: '₹95,000+',
          period: 'per person approx.',
          isPopular: false,
          features: [
            'First / Business Class Airfare',
            '35kg Baggage Allowance',
            'Private Villas & Heritage Palaces',
            'Private Chauffeur & Yacht Charter',
            'Custom Dining & VIP Experiences',
            'Dedicated 24/7 Personal Butler',
          ],
        },
      ];

  return (
    <Section id="pricing" padding="lg" className="bg-[#FAFBFD] relative">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div
            suppressHydrationWarning
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-brand-orange text-xs font-semibold uppercase tracking-wider mb-4 border border-orange-100"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
            <span>{badge}</span>
          </div>
          <h2 suppressHydrationWarning className="section-title">
            {title}
          </h2>
          <p suppressHydrationWarning className="section-subtitle mx-auto mt-3">
            {subtitle}
          </p>
        </div>

        {/* Responsive 4-Column Tier Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          {TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                tier.isPopular
                  ? 'bg-white border-2 border-brand-orange shadow-[0_20px_50px_-10px_rgba(254,103,4,0.22)] -translate-y-1'
                  : 'bg-white border border-slate-200/90 shadow-sm hover:border-slate-300 hover:shadow-md'
              }`}
            >
              {tier.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-orange text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm uppercase tracking-wider">
                  {tier.badge}
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold text-brand-deep">{tier.name}</h3>
                <p className="text-xs text-slate-500 mt-1 min-h-[32px] leading-relaxed">
                  {tier.tagline}
                </p>

                <div className="my-6 pb-6 border-b border-slate-100">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-extrabold text-brand-deep tracking-tight">
                      {tier.price}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400 font-medium">{tier.period}</span>
                </div>

                {/* Features List */}
                <div className="space-y-3 mb-8">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                    Package Inclusions:
                  </span>
                  {tier.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-600">
                      <div className="w-4 h-4 rounded-full bg-orange-50 text-brand-orange flex items-center justify-center shrink-0 mt-0.5 border border-orange-100">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span className="leading-tight">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  openCustomTour({
                    tier: `${tier.name} Class (${tier.price})`,
                    budget: tier.price,
                    notes: `Selected ${tier.name} Class package tier (${tier.price} ${tier.period})`,
                  })
                }
                className={`w-full py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                  tier.isPopular
                    ? 'btn-sky text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-brand-deep hover:text-white'
                }`}
              >
                <span>Select {tier.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
