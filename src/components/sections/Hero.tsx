'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Plane,
  Train,
  Bus,
  Building2,
  Compass,
  ArrowRightLeft,
  Calendar,
  Users,
  Search,
  ShieldCheck,
  Headset,
  Tag,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { Section, Container } from '@/components/ui/container';
import { useEnquiry } from '@/hooks/useEnquiry';

import { TrustBadgeItem } from '@/lib/cms-store';

type TabMode = 'flights' | 'hotels' | 'trains' | 'buses' | 'custom-tour';

interface HeroProps {
  headline?: string;
  subheadline?: string;
  support?: string;
  badge?: string;
  backgroundImage?: string;
  backgroundVideo?: string;
  backgroundType?: 'image' | 'video';
  primaryCta?: string;
  secondaryCta?: string;
  trustBadges?: TrustBadgeItem[];
}

export function Hero({
  headline,
  subheadline,
  support,
  badge,
  backgroundImage,
  backgroundVideo,
  trustBadges: propsTrustBadges,
}: HeroProps = {}) {
  const { openEnquiry } = useEnquiry();
  const [activeTab, setActiveTab] = useState<TabMode>('flights');
  const videoRef = useRef<HTMLVideoElement>(null);

  // Smart detector to check if a URL is a video source format
  const isVideoSource = (url?: string): boolean => {
    if (!url) return false;
    const clean = url.trim().toLowerCase().split('?')[0];
    return (
      clean.endsWith('.mp4') ||
      clean.endsWith('.webm') ||
      clean.endsWith('.ogg') ||
      clean.endsWith('.mov') ||
      clean.endsWith('.m4v') ||
      clean.includes('/video/') ||
      url.includes('video/mp4') ||
      url.includes('blob:')
    );
  };

  const activeVideoUrl =
    backgroundVideo || (isVideoSource(backgroundImage) ? backgroundImage : null);

  // Ensure mobile Safari and Android autoplay works reliably without stutter
  useEffect(() => {
    if (videoRef.current && activeVideoUrl) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {});
    }
  }, [activeVideoUrl]);

  // Interactive search state across all modes
  const [fromLocation, setFromLocation] = useState('New Delhi (DEL)');
  const [toLocation, setToLocation] = useState('Dubai (DXB)');
  const [departureDate, setDepartureDate] = useState('2026-12-15');
  const [returnDate, setReturnDate] = useState('2026-12-22');
  const [travelers, setTravelers] = useState('2 Adults, Economy');

  // Hotels state
  const [hotelDest, setHotelDest] = useState('Goa');
  const [hotelCheckIn, setHotelCheckIn] = useState('2026-12-15');
  const [hotelCheckOut, setHotelCheckOut] = useState('2026-12-20');
  const [hotelCategory, setHotelCategory] = useState('4-Star / Luxury');

  // Trains state
  const [trainFrom, setTrainFrom] = useState('New Delhi (NDLS)');
  const [trainTo, setTrainTo] = useState('Varanasi (BSB)');
  const [trainDate, setTrainDate] = useState('2026-12-20');
  const [trainClass, setTrainClass] = useState('3AC - AC 3 Tier');

  // Buses state
  const [busFrom, setBusFrom] = useState('Delhi (Kashmere Gate)');
  const [busTo, setBusTo] = useState('Manali');
  const [busType, setBusType] = useState('Volvo AC Multi-Axle Sleeper');

  // Custom tour state
  const [customDest, setCustomDest] = useState('Kashmir');
  const [customDuration, setCustomDuration] = useState('5–7 Days');
  const [customStyle, setCustomStyle] = useState('Family Leisure & Sightseeing');

  const handleSwap = () => {
    const temp = fromLocation;
    setFromLocation(toLocation);
    setToLocation(temp);
  };

  const handleSearchClick = () => {
    if (activeTab === 'flights') {
      openEnquiry('flights', {
        from: fromLocation,
        to: toLocation,
        departure_date: departureDate,
        return_date: returnDate,
        adults: 2,
        travel_class: travelers.includes('Business') ? 'Business' : 'Economy',
      });
    } else if (activeTab === 'hotels') {
      openEnquiry('hotels', {
        destination: hotelDest,
        check_in: hotelCheckIn,
        check_out: hotelCheckOut,
        hotel_category: hotelCategory,
      });
    } else if (activeTab === 'trains') {
      openEnquiry('trains', {
        from_station: trainFrom,
        to_station: trainTo,
        journey_date: trainDate,
        class_preference: trainClass,
      });
    } else if (activeTab === 'buses') {
      openEnquiry('buses', {
        from_city: busFrom,
        to_city: busTo,
        bus_preference: busType,
      });
    } else if (activeTab === 'custom-tour') {
      openEnquiry('custom-tour', {
        destination: customDest,
        duration: customDuration,
        tripType:
          customDest.toLowerCase().includes('dubai') ||
          customDest.toLowerCase().includes('bali') ||
          customDest.toLowerCase().includes('maldives')
            ? 'International'
            : 'Domestic',
        notes: `Selected style: ${customStyle}`,
      });
    }
  };

  const TABS = [
    { id: 'flights' as TabMode, label: 'Flights', icon: Plane },
    { id: 'hotels' as TabMode, label: 'Hotels', icon: Building2 },
    { id: 'trains' as TabMode, label: 'Trains', icon: Train },
    { id: 'buses' as TabMode, label: 'Buses', icon: Bus },
    { id: 'custom-tour' as TabMode, label: 'Custom Tours', icon: Compass },
  ];

  const ICONS = [Tag, ShieldCheck, Headset, Sparkles];

  const TRUST_BADGES = (propsTrustBadges && propsTrustBadges.length === 4
    ? propsTrustBadges.map((b, idx) => ({
        icon: ICONS[idx] || Sparkles,
        title: b.title,
        desc: b.desc,
      }))
    : [
        {
          icon: Tag,
          title: 'Best Price Guarantee',
          desc: 'Market-verified fares with zero hidden markups or surprises.',
        },
        {
          icon: ShieldCheck,
          title: 'Verified Reservations',
          desc: '100% confirmed PNRs, e-tickets, and verified hotel vouchers.',
        },
        {
          icon: Headset,
          title: '24/7 Human Concierge',
          desc: 'Dedicated WhatsApp and phone support throughout your entire journey.',
        },
        {
          icon: Sparkles,
          title: 'Custom Curated Trips',
          desc: 'Tailored itineraries designed specifically around your schedule and budget.',
        },
      ]);

  return (
    <Section id="home" padding="sm" className="relative pt-24 sm:pt-28 md:pt-36 pb-12 sm:pb-16 md:pb-24 overflow-hidden">
      {/* Editorial Scenic Hero Backdrop (Seamless Video or High-Priority Image) */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        {activeVideoUrl ? (
          <video
            ref={videoRef}
            key={activeVideoUrl}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            poster={!isVideoSource(backgroundImage) ? backgroundImage : undefined}
            className="absolute inset-0 w-full h-full min-w-full min-h-full object-cover transition-opacity duration-1000 pointer-events-none select-none"
            onCanPlay={(e) => {
              const v = e.currentTarget;
              v.defaultMuted = true;
              v.muted = true;
              v.play().catch(() => {});
            }}
            onEnded={(e) => {
              const v = e.currentTarget;
              v.currentTime = 0;
              v.play().catch(() => {});
            }}
            onPause={(e) => {
              const v = e.currentTarget;
              v.play().catch(() => {});
            }}
          >
            <source src={activeVideoUrl} type="video/mp4" />
            <source src={activeVideoUrl} type="video/webm" />
            <source src={activeVideoUrl} type="video/ogg" />
            {/* Fallback image */}
            <img
              src={
                !isVideoSource(backgroundImage)
                  ? backgroundImage
                  : 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2400&q=85'
              }
              alt="Scenic Destination Travel"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </video>
        ) : (
          <img
            src={
              backgroundImage ||
              'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2400&q=85'
            }
            alt="Scenic Destination Travel"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 scale-105 pointer-events-none select-none"
          />
        )}
        {/* Crisp Atmospheric Gradient Overlay for Text Legibility & Depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#022340]/80 via-[#022340]/55 to-[#FAFBFD]" />
      </div>

      <Container>
        <div className="max-w-4xl mx-auto text-center mb-8 sm:mb-12 md:mb-14 px-2 sm:px-0">
          {/* Subtle Verified Pill */}
          <div
            suppressHydrationWarning
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[11px] sm:text-xs font-medium text-white shadow-sm mb-4 sm:mb-6 max-w-full"
          >
            <span className="w-2 h-2 rounded-full bg-[#FE6704] animate-pulse shrink-0" />
            <span className="truncate">{badge || 'Licensed Travel Agency · Live Availability · Instant WhatsApp Quotes'}</span>
          </div>

          <h1
            suppressHydrationWarning
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.12] mb-3 sm:mb-5"
          >
            {headline || 'TRAVEL AROUND THE WORLD'}
          </h1>
          <p
            suppressHydrationWarning
            className="font-playfair italic text-xl sm:text-2xl md:text-3xl text-orange-200 font-light mb-3 sm:mb-4 tracking-wide"
          >
            {subheadline || 'Explore. Dream. Discover.'}
          </p>
          <p
            suppressHydrationWarning
            className="text-sm sm:text-base md:text-lg text-slate-200 max-w-2xl mx-auto font-normal leading-relaxed px-2 sm:px-0"
          >
            {support ||
              'Exclusive flight, rail, bus, hotel and holiday packages with personalized concierge service across India and worldwide destinations.'}
          </p>
        </div>

        {/* Spatial Booking Hub / Multi-Mode Console */}
        <div className="max-w-5xl mx-auto px-1 sm:px-0">
          <div className="bg-white/95 backdrop-blur-2xl rounded-2xl sm:rounded-3xl p-3.5 sm:p-6 md:p-8 shadow-[0_20px_50px_-15px_rgba(2,35,64,0.25)] border border-white/80">
            {/* Segmented Mode Tabs */}
            <div className="flex items-center gap-1.5 sm:gap-2 pb-3 sm:pb-4 mb-4 sm:mb-6 border-b border-slate-100 overflow-x-auto no-scrollbar scroll-smooth">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 ${
                      isActive
                        ? 'bg-brand-deep text-white shadow-md ring-1 ring-brand-orange/40'
                        : 'text-slate-600 hover:text-brand-deep hover:bg-orange-50/40'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isActive ? 'text-brand-orange' : 'text-slate-400'}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Console Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 sm:gap-3 items-center">
              {activeTab === 'flights' && (
                <>
                  <div className="lg:col-span-3 bg-slate-50/80 rounded-2xl p-3 border border-slate-200/80 hover:border-slate-300 transition-colors">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      From
                    </label>
                    <input
                      type="text"
                      value={fromLocation}
                      onChange={(e) => setFromLocation(e.target.value)}
                      className="w-full bg-transparent font-medium text-slate-900 text-sm focus:outline-none"
                    />
                  </div>

                  <div className="hidden lg:flex lg:col-span-1 justify-center">
                    <button
                      type="button"
                      onClick={handleSwap}
                      className="p-2.5 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-brand-deep shadow-sm transition-all hover:rotate-180"
                      title="Swap cities"
                    >
                      <ArrowRightLeft className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="lg:col-span-3 bg-slate-50/80 rounded-2xl p-3 border border-slate-200/80 hover:border-slate-300 transition-colors">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      To Destination
                    </label>
                    <input
                      type="text"
                      value={toLocation}
                      onChange={(e) => setToLocation(e.target.value)}
                      className="w-full bg-transparent font-medium text-slate-900 text-sm focus:outline-none"
                    />
                  </div>

                  <div className="lg:col-span-2 bg-slate-50/80 rounded-2xl p-3 border border-slate-200/80 hover:border-slate-300 transition-colors">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> Departure
                    </label>
                    <input
                      type="date"
                      value={departureDate}
                      onChange={(e) => setDepartureDate(e.target.value)}
                      className="w-full bg-transparent font-medium text-slate-900 text-sm focus:outline-none"
                    />
                  </div>

                  <div className="lg:col-span-3 bg-slate-50/80 rounded-2xl p-3 border border-slate-200/80 hover:border-slate-300 transition-colors">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1">
                      <Users className="w-3 h-3" /> Travelers & Class
                    </label>
                    <input
                      type="text"
                      value={travelers}
                      onChange={(e) => setTravelers(e.target.value)}
                      className="w-full bg-transparent font-medium text-slate-900 text-sm focus:outline-none"
                    />
                  </div>
                </>
              )}

              {activeTab === 'hotels' && (
                <>
                  <div className="lg:col-span-4 bg-slate-50/80 rounded-2xl p-3 border border-slate-200/80">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Destination City or Hotel
                    </label>
                    <input
                      type="text"
                      value={hotelDest}
                      onChange={(e) => setHotelDest(e.target.value)}
                      placeholder="e.g. Goa / Dubai / Manali"
                      className="w-full bg-transparent font-medium text-slate-900 text-sm focus:outline-none"
                    />
                  </div>
                  <div className="lg:col-span-3 bg-slate-50/80 rounded-2xl p-3 border border-slate-200/80">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Check-In Date
                    </label>
                    <input
                      type="date"
                      value={hotelCheckIn}
                      onChange={(e) => setHotelCheckIn(e.target.value)}
                      className="w-full bg-transparent font-medium text-slate-900 text-sm focus:outline-none"
                    />
                  </div>
                  <div className="lg:col-span-3 bg-slate-50/80 rounded-2xl p-3 border border-slate-200/80">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Check-Out Date
                    </label>
                    <input
                      type="date"
                      value={hotelCheckOut}
                      onChange={(e) => setHotelCheckOut(e.target.value)}
                      className="w-full bg-transparent font-medium text-slate-900 text-sm focus:outline-none"
                    />
                  </div>
                  <div className="lg:col-span-2 bg-slate-50/80 rounded-2xl p-3 border border-slate-200/80">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Category
                    </label>
                    <select
                      value={hotelCategory}
                      onChange={(e) => setHotelCategory(e.target.value)}
                      className="w-full bg-transparent font-medium text-slate-900 text-sm focus:outline-none"
                    >
                      <option value="4-Star / Luxury">4-Star / Luxury</option>
                      <option value="5-Star Resort">5-Star Resort</option>
                      <option value="Boutique Stay">Boutique Stay</option>
                      <option value="Budget Friendly">Budget Friendly</option>
                    </select>
                  </div>
                </>
              )}

              {activeTab === 'trains' && (
                <>
                  <div className="lg:col-span-4 bg-slate-50/80 rounded-2xl p-3 border border-slate-200/80">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      From Station
                    </label>
                    <input
                      type="text"
                      value={trainFrom}
                      onChange={(e) => setTrainFrom(e.target.value)}
                      placeholder="e.g. New Delhi (NDLS)"
                      className="w-full bg-transparent font-medium text-slate-900 text-sm focus:outline-none"
                    />
                  </div>
                  <div className="lg:col-span-4 bg-slate-50/80 rounded-2xl p-3 border border-slate-200/80">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      To Station
                    </label>
                    <input
                      type="text"
                      value={trainTo}
                      onChange={(e) => setTrainTo(e.target.value)}
                      placeholder="e.g. Varanasi / Mumbai CSMT"
                      className="w-full bg-transparent font-medium text-slate-900 text-sm focus:outline-none"
                    />
                  </div>
                  <div className="lg:col-span-4 bg-slate-50/80 rounded-2xl p-3 border border-slate-200/80">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Journey Date & Class
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="date"
                        value={trainDate}
                        onChange={(e) => setTrainDate(e.target.value)}
                        className="w-1/2 bg-transparent font-medium text-slate-900 text-xs focus:outline-none"
                      />
                      <select
                        value={trainClass}
                        onChange={(e) => setTrainClass(e.target.value)}
                        className="w-1/2 bg-transparent font-medium text-slate-900 text-xs focus:outline-none"
                      >
                        <option value="3AC - AC 3 Tier">3AC - AC 3 Tier</option>
                        <option value="2AC - AC 2 Tier">2AC - AC 2 Tier</option>
                        <option value="1AC - First AC">1AC - First AC</option>
                        <option value="CC - AC Chair Car">CC - AC Chair Car</option>
                      </select>
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'buses' && (
                <>
                  <div className="lg:col-span-4 bg-slate-50/80 rounded-2xl p-3 border border-slate-200/80">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Departure City
                    </label>
                    <input
                      type="text"
                      value={busFrom}
                      onChange={(e) => setBusFrom(e.target.value)}
                      placeholder="e.g. Delhi (Kashmere Gate)"
                      className="w-full bg-transparent font-medium text-slate-900 text-sm focus:outline-none"
                    />
                  </div>
                  <div className="lg:col-span-4 bg-slate-50/80 rounded-2xl p-3 border border-slate-200/80">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Arrival Destination
                    </label>
                    <input
                      type="text"
                      value={busTo}
                      onChange={(e) => setBusTo(e.target.value)}
                      placeholder="e.g. Manali / Shimla / Jaipur"
                      className="w-full bg-transparent font-medium text-slate-900 text-sm focus:outline-none"
                    />
                  </div>
                  <div className="lg:col-span-4 bg-slate-50/80 rounded-2xl p-3 border border-slate-200/80">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Bus Type
                    </label>
                    <select
                      value={busType}
                      onChange={(e) => setBusType(e.target.value)}
                      className="w-full bg-transparent font-medium text-slate-900 text-sm focus:outline-none"
                    >
                      <option value="Volvo AC Multi-Axle Sleeper">Volvo AC Multi-Axle Sleeper</option>
                      <option value="BharatBenz AC Semi-Sleeper">BharatBenz AC Semi-Sleeper</option>
                      <option value="Standard Express AC">Standard Express AC</option>
                    </select>
                  </div>
                </>
              )}

              {activeTab === 'custom-tour' && (
                <>
                  <div className="lg:col-span-4 bg-slate-50/80 rounded-2xl p-3 border border-slate-200/80">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Dream Destination
                    </label>
                    <input
                      type="text"
                      value={customDest}
                      onChange={(e) => setCustomDest(e.target.value)}
                      placeholder="e.g. Kashmir / Kerala / Dubai / Bali"
                      className="w-full bg-transparent font-medium text-slate-900 text-sm focus:outline-none"
                    />
                  </div>
                  <div className="lg:col-span-4 bg-slate-50/80 rounded-2xl p-3 border border-slate-200/80">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Travel Duration
                    </label>
                    <select
                      value={customDuration}
                      onChange={(e) => setCustomDuration(e.target.value)}
                      className="w-full bg-transparent font-medium text-slate-900 text-sm focus:outline-none"
                    >
                      <option value="3–4 Days (Quick Getaway)">3–4 Days (Quick Getaway)</option>
                      <option value="5–7 Days (Standard Holiday)">5–7 Days (Standard Holiday)</option>
                      <option value="8–10 Days (Grand Tour)">8–10 Days (Grand Tour)</option>
                      <option value="12+ Days (Extended Vacation)">12+ Days (Extended)</option>
                    </select>
                  </div>
                  <div className="lg:col-span-4 bg-slate-50/80 rounded-2xl p-3 border border-slate-200/80">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Travel Style
                    </label>
                    <select
                      value={customStyle}
                      onChange={(e) => setCustomStyle(e.target.value)}
                      className="w-full bg-transparent font-medium text-slate-900 text-sm focus:outline-none"
                    >
                      <option value="Family Leisure & Sightseeing">Family Leisure & Sightseeing</option>
                      <option value="Romantic Honeymoon Escape">Romantic Honeymoon Escape</option>
                      <option value="Adventure & Hill Expedition">Adventure & Hill Expedition</option>
                      <option value="Bespoke Luxury Private Tour">Bespoke Luxury Private Tour</option>
                    </select>
                  </div>
                </>
              )}
            </div>

            {/* Action Bar */}
            <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="text-xs text-slate-500 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse"></span>
                <span>Fast quotations processed via official booking partners. Zero cancellation fee support.</span>
              </div>

              <button
                type="button"
                onClick={handleSearchClick}
                className="w-full sm:w-auto btn-sky px-8 py-3.5 flex items-center justify-center gap-2 text-sm shadow-[0_4px_16px_rgba(254,103,4,0.3)] hover:shadow-[0_6px_24px_rgba(254,103,4,0.45)]"
              >
                <Search className="w-4 h-4" />
                <span>Get Quotation & Availability</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        </div>

        {/* 4 Trust / Value Badges (Image 1 reference) */}
        <div className="mt-8 md:mt-12 max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TRUST_BADGES.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.title}
                className="bg-white/90 backdrop-blur-md rounded-2xl p-5 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(2,35,64,0.06)] hover:border-brand-orange/40 hover:shadow-lg transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-brand-orange flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-brand-deep mb-1 group-hover:text-brand-orange transition-colors">{badge.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-normal">{badge.desc}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
