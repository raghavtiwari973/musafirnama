'use client';

import { Plane, Train, Bus, Building2, ArrowRight } from 'lucide-react';
import { Section, Container } from '@/components/ui/container';
import { useEnquiry } from '@/hooks/useEnquiry';
import { ServiceItem } from '@/lib/cms-store';

interface ServicesProps {
  services?: ServiceItem[];
  badge?: string;
  title?: string;
  subtitle?: string;
}

const ICON_MAP: Record<string, any> = {
  Plane,
  Train,
  Bus,
  Building2,
};

export function Services({
  services: propsServices,
  badge = 'Comprehensive Services',
  title = 'Everything You Need For Seamless Travel',
  subtitle = 'Full-service digital agency capabilities spanning commercial airfare, confirmed train reservations, intercity luxury buses, and verified resort accommodations.',
}: ServicesProps = {}) {
  const { openEnquiry } = useEnquiry();

  const SERVICES = propsServices?.length
    ? propsServices
    : [
        {
          id: 'svc-1',
          title: 'Flight Tickets',
          desc: 'Domestic & international air tickets with corporate bulk discounts, seat selection, and free schedule change alerts.',
          icon: 'Plane',
          cta: 'Get Best Flight Fare',
          status: 'Published' as const,
        },
      ];

  const mapKind = (icon: string) => {
    switch (icon) {
      case 'Plane':
        return 'flights';
      case 'Train':
        return 'trains';
      case 'Bus':
        return 'buses';
      case 'Building2':
        return 'hotels';
      default:
        return 'flights';
    }
  };

  return (
    <Section id="services" padding="lg" className="bg-[#FAFBFD] relative">
      <Container>
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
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

        {/* 4 Monoline Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((s) => {
            const Icon = ICON_MAP[s.icon] || Plane;
            const kind = mapKind(s.icon);
            return (
              <div
                key={s.id}
                onClick={() => openEnquiry(kind as any)}
                className="card-base p-7 flex flex-col justify-between group cursor-pointer hover:border-brand-orange/60 hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  {/* Monoline Icon Badge */}
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 text-brand-orange border border-orange-100 flex items-center justify-center mb-6 group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300">
                    <Icon className="w-6 h-6 stroke-[1.75]" />
                  </div>

                  <h3 className="text-lg font-bold text-brand-deep mb-2">{s.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal">{s.desc}</p>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-brand-orange group-hover:text-brand-deep transition-colors">
                    {s.cta}
                  </span>
                  <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-500 group-hover:bg-brand-orange group-hover:text-white flex items-center justify-center transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
