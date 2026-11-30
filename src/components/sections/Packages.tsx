'use client';

import { useState } from 'react';
import { MapPin, Clock, Star, ArrowUpRight, Compass, Sparkles, Check } from 'lucide-react';
import { Section, Container } from '@/components/ui/container';
import { useEnquiry } from '@/hooks/useEnquiry';
import { PackageItem } from '@/lib/cms-store';

interface PackagesProps {
  packages?: PackageItem[];
  badge?: string;
  title?: string;
  subtitle?: string;
}

export function Packages({
  packages: propsPackages,
  badge = 'Curated Packages',
  title = 'Popular Travel Itineraries',
  subtitle = 'Comprehensive holiday packages with verified stays, transfers, sightseeing, and dedicated travel assistance.',
}: PackagesProps = {}) {
  const { openCustomTour } = useEnquiry();
  const [filter, setFilter] = useState<'all' | 'domestic' | 'international'>('all');

  const rawPackages = propsPackages?.length
    ? propsPackages
    : [
        {
          id: 'pkg-1',
          name: 'Golden Triangle Heritage',
          destination: 'Delhi, Agra, Jaipur',
          country: 'India',
          duration: '6 Days / 5 Nights',
          type: 'Domestic' as const,
          priceType: 'starting_price',
          price: '₹22,999',
          rating: 4.9,
          image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
          highlights: ['Taj Mahal Tour', 'Amber Fort', 'Palace Hotel Stays', 'Chauffeur AC Car'],
          status: 'Published' as const,
        },
      ];

  const PACKAGES = rawPackages.map((p) => ({
    ...p,
    normalizedType: p.type?.toLowerCase() || 'domestic',
  }));

  const filtered = PACKAGES.filter((p) => {
    if (filter === 'all') return true;
    return p.normalizedType.includes(filter);
  });

  return (
    <Section id="packages" padding="lg" className="bg-white relative">
      <Container>
        {/* Section Header with Category Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="max-w-2xl">
            <div
              suppressHydrationWarning
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-brand-orange text-xs font-semibold uppercase tracking-wider mb-4 border border-orange-200/60"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
              <span>{badge}</span>
            </div>
            <h2 suppressHydrationWarning className="section-title">
              {title}
            </h2>
            <p suppressHydrationWarning className="section-subtitle mt-3">
              {subtitle}
            </p>
          </div>

          {/* Filter Pills with Horizontal Scroll on Mobile */}
          <div className="flex items-center gap-1.5 sm:gap-2 bg-slate-100 p-1.5 rounded-2xl self-start md:self-end max-w-full overflow-x-auto no-scrollbar scroll-smooth">
            <button
              onClick={() => setFilter('all')}
              className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all ${
                filter === 'all'
                  ? 'bg-brand-deep text-white shadow-sm ring-1 ring-brand-orange/40'
                  : 'text-slate-600 hover:text-brand-orange'
              }`}
            >
              All Packages
            </button>
            <button
              onClick={() => setFilter('domestic')}
              className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all ${
                filter === 'domestic'
                  ? 'bg-brand-deep text-white shadow-sm ring-1 ring-brand-orange/40'
                  : 'text-slate-600 hover:text-brand-orange'
              }`}
            >
              Domestic Tours
            </button>
            <button
              onClick={() => setFilter('international')}
              className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all ${
                filter === 'international'
                  ? 'bg-brand-deep text-white shadow-sm ring-1 ring-brand-orange/40'
                  : 'text-slate-600 hover:text-brand-orange'
              }`}
            >
              International Escapes
            </button>
          </div>
        </div>

        {/* Responsive Package Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {filtered.map((pkg) => (
            <div
              key={pkg.id || pkg.name}
              onClick={() =>
                openCustomTour({
                  destination: pkg.destination,
                  packageName: pkg.name,
                  duration: pkg.duration,
                  tripType: pkg.type,
                  budget: pkg.price,
                  notes: `Inquiry for ${pkg.name} (${pkg.duration}, starting ${pkg.price})`,
                })
              }
              className="card-base group cursor-pointer flex flex-col justify-between hover:border-brand-orange/60 hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                {/* Photo Header */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-black/20" />

                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 bg-white/90 backdrop-blur-md text-brand-deep text-[11px] font-bold rounded-full shadow-sm capitalize">
                      {pkg.type}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 bg-black/40 backdrop-blur-md text-white text-[11px] font-semibold rounded-full border border-white/20 flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      <span>{pkg.rating || 4.9}</span>
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-xs text-slate-200 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-brand-orange shrink-0" />
                      <span className="truncate">{pkg.destination}</span>
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-base font-bold text-brand-deep group-hover:text-brand-orange transition-colors line-clamp-1">
                    {pkg.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 flex items-center gap-1 font-mono">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{pkg.duration}</span>
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                    {pkg.highlights?.slice(0, 3).map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                        <Check className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                        <span className="truncate">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Footer Price & Action */}
              <div className="p-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">
                    Starting From
                  </span>
                  <span className="text-base font-extrabold text-brand-deep">{pkg.price}</span>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-bold text-brand-orange group-hover:text-brand-deep transition-colors">
                  <span>Book Package</span>
                  <div className="w-7 h-7 rounded-lg bg-white shadow-sm border border-slate-200 text-brand-deep flex items-center justify-center group-hover:bg-brand-orange group-hover:text-white group-hover:border-brand-orange transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
