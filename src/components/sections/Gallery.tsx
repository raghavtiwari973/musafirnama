'use client';

import { MapPin, Camera, ArrowUpRight } from 'lucide-react';
import { Section, Container } from '@/components/ui/container';
import { DEV_FIXTURES } from '@/lib/dev-fixtures';
import { useEnquiry } from '@/hooks/useEnquiry';

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image?: string;
}

interface GalleryProps {
  items?: GalleryItem[];
}

export function Gallery({ items: propsItems }: GalleryProps = {}) {
  const { openCustomTour } = useEnquiry();

  const rawGallery = propsItems?.length ? propsItems : DEV_FIXTURES.gallery;
  const GALLERY: GalleryItem[] = rawGallery.map((g: any) => ({
    id: g.id,
    title: g.title,
    category: g.category,
    image: g.image || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
  }));

  return (
    <Section id="gallery" padding="lg" className="bg-white relative">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-14 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-brand-orange text-xs font-semibold uppercase tracking-wider mb-4 border border-orange-100">
              <Camera className="w-3.5 h-3.5" />
              <span>Visual Moments</span>
            </div>
            <h2 className="section-title">Moments Captured Across the Globe</h2>
            <p className="section-subtitle mt-3">
              A glimpse into the diverse landscapes, cultural heritage, and luxury retreats experienced by our travelers.
            </p>
          </div>

          <button
            onClick={openCustomTour}
            className="self-stretch sm:self-auto sm:self-end btn-outline text-xs sm:text-sm flex items-center justify-center gap-2 py-2.5 px-4"
          >
            <span>Design Your Journey</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Photography Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY.map((g) => (
            <div
              key={g.id || g.title}
              onClick={openCustomTour}
              className="group relative h-72 rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <img
                src={g.image}
                alt={g.title}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/20 to-transparent transition-opacity" />

              {/* Bottom Frosted Title Badge */}
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-sky-300 block mb-0.5">
                    {g.category}
                  </span>
                  <h3 className="text-base font-bold text-white group-hover:text-sky-200 transition-colors">
                    {g.title}
                  </h3>
                </div>

                <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-brand-sky transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
