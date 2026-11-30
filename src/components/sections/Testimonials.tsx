'use client';

import { Star, MapPin, Users, Package, Headset } from 'lucide-react';
import { Section, Container } from '@/components/ui/container';
import { TestimonialItem, StatsSection, SectionMeta } from '@/lib/cms-store';

interface TestimonialsProps {
  items?: TestimonialItem[];
  stats?: StatsSection;
  sectionMeta?: SectionMeta;
}

export function Testimonials({ items: propsItems, stats, sectionMeta }: TestimonialsProps = {}) {
  const badge = sectionMeta?.testimonialsBadge || 'Traveler Stories';
  const title = sectionMeta?.testimonialsTitle || 'Verified Customer Experiences';
  const subtitle =
    sectionMeta?.testimonialsSubtitle ||
    'Real feedback from individuals, couples, and families whose journeys were coordinated by our team.';

  const TESTIMONIALS: TestimonialItem[] = propsItems?.length
    ? propsItems
    : [
        {
          id: 'test-1',
          name: 'Sarah J.',
          destination: 'New York, USA',
          rating: 5,
          text: 'The best travel experience we have ever had! Everything from the flight connections to the private villa was perfectly organized.',
          status: 'Published',
        },
        {
          id: 'test-2',
          name: 'Rahul Mehta',
          destination: 'New Delhi, India',
          rating: 5,
          text: 'Booked the Kashmir family tour with Musafirnama. The houseboat in Dal Lake and Gulmarg Gondola tickets were handled without a single hiccup.',
          status: 'Published',
        },
        {
          id: 'test-3',
          name: 'Emily & David',
          destination: 'London, UK',
          rating: 5,
          text: 'Our honeymoon in the Maldives was pure paradise. The team arranged complimentary sunset champagne and room upgrades. Highly recommended!',
          status: 'Published',
        },
      ];

  const STATS = [
    { value: stats?.stat1Value || '150+', label: stats?.stat1Label || 'Destinations Explored', icon: MapPin },
    { value: stats?.stat2Value || '10K+', label: stats?.stat2Label || 'Happy Travelers', icon: Users },
    { value: stats?.stat3Value || '500+', label: stats?.stat3Label || 'Custom Tour Packages', icon: Package },
    { value: stats?.stat4Value || '24/7', label: stats?.stat4Label || 'Dedicated Concierge', icon: Headset },
  ];

  return (
    <Section id="testimonials" padding="lg" className="bg-[#FAFBFD] relative">
      <Container>
        {/* Floating Stats Bar */}
        <div className="bg-brand-deep rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 mb-12 sm:mb-16 shadow-[0_20px_50px_-15px_rgba(2,35,64,0.3)] text-white border border-white/10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {STATS.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="flex items-center gap-3.5 sm:gap-4 p-2 sm:p-0">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 text-brand-orange border border-white/15">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <div suppressHydrationWarning className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight">
                      {stat.value}
                    </div>
                    <div suppressHydrationWarning className="text-xs sm:text-sm text-slate-300 font-medium">
                      {stat.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Testimonials Header */}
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

        {/* Testimonials Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id || t.name} className="card-base p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                    Verified Booking
                  </span>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-6 font-normal">
                  &quot;{t.text}&quot;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-brand-deep font-bold text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-brand-deep text-sm">{t.name}</h4>
                  <p className="text-xs text-slate-400 font-medium">Trip to {t.destination}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
