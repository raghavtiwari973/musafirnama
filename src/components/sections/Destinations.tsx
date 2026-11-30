'use client';

import { MapPin, Calendar, Clock, ArrowUpRight } from 'lucide-react';
import { Section, Container } from '@/components/ui/container';
import { useEnquiry } from '@/hooks/useEnquiry';
import { DestinationItem } from '@/lib/cms-store';

interface DestinationsProps {
  destinations?: DestinationItem[];
  badge?: string;
  title?: string;
  subtitle?: string;
  customCta?: string;
}

export function Destinations({
  destinations: propsDestinations,
  badge = 'Featured Destinations',
  title = 'Explore Handpicked Horizons',
  subtitle = 'From snow-capped Himalayan ridges to tranquil tropical backwaters, each destination is meticulously vetted for premium comfort and authentic experiences.',
  customCta = 'Request Custom Destination',
}: DestinationsProps = {}) {
  const { openEnquiry } = useEnquiry();

  const DESTINATIONS: DestinationItem[] = propsDestinations?.length
    ? propsDestinations
    : [
        {
          id: 'dest-1',
          name: 'Kashmir',
          country: 'India',
          desc: 'Paradise on Earth with serene Dal Lake shikara rides, Mughal Gardens, and snow peaks.',
          season: 'Mar – Oct',
          duration: '5–7 Days',
          startingPrice: '₹18,500',
          image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80',
          status: 'Published',
        },
      ];

  return (
    <Section id="destinations" padding="lg" className="bg-[#FAFBFD] relative">
      <Container>
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="max-w-2xl">
            <div
              suppressHydrationWarning
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-brand-orange text-xs font-semibold uppercase tracking-wider mb-4 border border-orange-100"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{badge}</span>
            </div>
            <h2 suppressHydrationWarning className="section-title">
              {title}
            </h2>
            <p suppressHydrationWarning className="section-subtitle mt-3">
              {subtitle}
            </p>
          </div>

          <button
            onClick={() => openEnquiry('custom-tour')}
            className="self-stretch sm:self-auto sm:self-end btn-outline text-xs sm:text-sm flex items-center justify-center gap-2 whitespace-nowrap py-2.5 px-4"
          >
            <span suppressHydrationWarning>{customCta}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Responsive Destination Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {DESTINATIONS.map((dest) => (
            <div
              key={dest.id || dest.name}
              onClick={() =>
                openEnquiry('custom-tour', {
                  destination: dest.name,
                  duration: dest.duration,
                  budget: dest.startingPrice,
                  tripType:
                    dest.country?.toLowerCase() === 'india' || !dest.country
                      ? 'Domestic'
                      : 'International',
                  notes: `Inquiry for ${dest.name}, ${dest.country} (${dest.duration}, starting ${dest.startingPrice})`,
                })
              }
              className="card-base group cursor-pointer flex flex-col justify-between hover:border-brand-orange/60 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Photo Container */}
              <div className="relative h-60 w-full overflow-hidden bg-slate-100">
                <img
                  src={
                    dest.image ||
                    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
                  }
                  alt={dest.name}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-black/20" />

                {/* Country Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-brand-deep text-xs font-bold rounded-full shadow-sm">
                    {dest.country}
                  </span>
                </div>

                {/* Best Season Badge */}
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-black/40 backdrop-blur-md text-white text-[11px] font-medium rounded-full border border-white/20 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-brand-orange" />
                    <span>{dest.season}</span>
                  </span>
                </div>

                {/* Bottom Overlay Title & Duration */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-white">{dest.name}</h3>
                    <p className="text-xs text-slate-200 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3.5 h-3.5 text-brand-orange" />
                      <span>{dest.duration}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed mb-6 font-normal">
                  {dest.desc}
                </p>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-slate-400 uppercase tracking-wider block font-semibold">
                      Starting From
                    </span>
                    <span className="text-lg font-extrabold text-brand-deep">
                      {dest.startingPrice || 'On Request'}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-orange group-hover:text-brand-deep transition-colors">
                    <span>Plan Trip</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
