'use client';

import React, { useState } from 'react';
import {
  X,
  MapPin,
  Calendar,
  Users,
  Sparkles,
  Plane,
  Heart,
  Hotel,
  DollarSign,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  Clock,
  Compass,
} from 'lucide-react';
import { BrandingSettings } from '@/lib/cms-store';

interface TripPlannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: Record<string, any>;
  branding?: BrandingSettings;
}

const POPULAR_DESTINATIONS = [
  { name: 'Kashmir', type: 'Domestic', emoji: '🏔️' },
  { name: 'Kerala', type: 'Domestic', emoji: '🌴' },
  { name: 'Goa', type: 'Domestic', emoji: '🏖️' },
  { name: 'Manali', type: 'Domestic', emoji: '❄️' },
  { name: 'Dubai', type: 'International', emoji: '🏙️' },
  { name: 'Bali', type: 'International', emoji: '🌺' },
  { name: 'Maldives', type: 'International', emoji: '🏝️' },
  { name: 'Switzerland', type: 'International', emoji: '⛰️' },
  { name: 'Thailand', type: 'International', emoji: '🛕' },
  { name: 'Rajasthan', type: 'Domestic', emoji: '🏰' },
];

export function TripPlannerModal({ isOpen, onClose, initialData = {}, branding }: TripPlannerModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  // Form State
  const [tripType, setTripType] = useState<'Domestic' | 'International'>('Domestic');
  const [destination, setDestination] = useState('Kashmir');
  const [fromCity, setFromCity] = useState('New Delhi (DEL)');
  const [departureDate, setDepartureDate] = useState('2026-12-25');
  const [duration, setDuration] = useState('5–7 Days');

  const [travelParty, setTravelParty] = useState('Couple / Honeymoon');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [hotelPref, setHotelPref] = useState('4★ Premium Comfort');
  const [budget, setBudget] = useState('Standard Comfort');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');

  // Dynamically populate fields when opened with package, destination, or tier context
  React.useEffect(() => {
    if (isOpen && initialData) {
      if (initialData.destination) setDestination(initialData.destination);
      if (initialData.tripType) setTripType(initialData.tripType);
      if (initialData.fromCity || initialData.from) setFromCity(initialData.fromCity || initialData.from);
      if (initialData.departureDate || initialData.date) setDepartureDate(initialData.departureDate || initialData.date);
      if (initialData.duration) setDuration(initialData.duration);
      if (initialData.tier) setHotelPref(initialData.tier);
      if (initialData.budget) setBudget(initialData.budget);
      if (initialData.notes) setNotes(initialData.notes);
      if (initialData.packageName) {
        setNotes((prev) => (prev ? `${prev} | Package: ${initialData.packageName}` : `Selected Package: ${initialData.packageName}`));
      }
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const agencyPhone = branding?.phone || '+91 11 2345 6789';
  const agencyWhatsapp = branding?.whatsapp || '+91 98765 43210';
  let cleanWhatsapp = agencyWhatsapp.replace(/\D/g, '');
  if (cleanWhatsapp.length === 10) cleanWhatsapp = '91' + cleanWhatsapp;
  const siteName = branding?.siteName || 'Musafirnama';

  const modalTitle = branding?.planTripModalTitle || 'Design Your Custom Holiday';
  const modalSubtitle =
    branding?.planTripModalSubtitle ||
    'Tell us your dream journey. Our travel designers will tailor a bespoke itinerary with confirmed rates in under 30 minutes.';

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep((s) => (s + 1) as 2 | 3);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim() || !name.trim()) return;

    setSubmitting(true);
    const newRefId = `TRIP-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.random()
      .toString(36)
      .slice(2, 6)
      .toUpperCase()}`;

    const leadPayload = {
      id: newRefId,
      reference_id: newRefId,
      name,
      phone,
      email: email || 'not-provided@example.com',
      enquiry_type: 'Custom Tour Request',
      from_city: fromCity,
      to_city: destination,
      departure_date: departureDate,
      passengers: `${adults} Adults${children > 0 ? `, ${children} Kids` : ''} (${travelParty})`,
      notes: `[Custom Planner] Destination: ${destination} (${tripType}) | Duration: ${duration} | Stay: ${hotelPref} | Budget: ${budget} | Notes: ${notes}`,
      status: 'Pending',
      created_at: new Date().toISOString(),
    };

    try {
      // 1. Submit to FastAPI backend
      const apiBase =
        process.env.NEXT_PUBLIC_API_BASE ||
        (typeof window !== 'undefined' &&
        window.location.hostname !== 'localhost' &&
        window.location.hostname !== '127.0.0.1'
          ? 'https://musafirnama-backend.onrender.com'
          : 'http://localhost:8000');
      await fetch(`${apiBase}/api/v1/public/enquiries/custom-tour`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email: email || 'client@example.com',
          domestic_international: tripType,
          destination_region: destination,
          departure_city: fromCity,
          travel_start_date: departureDate,
          travel_end_date: departureDate,
          flexible_dates: 'Yes (±3 days)',
          adults: Number(adults) || 1,
          children: Number(children) || 0,
          number_of_rooms: Math.max(1, Math.ceil(adults / 2)),
          travel_type: travelParty,
          hotel_preference: hotelPref,
          budget,
          transportation_preference: 'Flight / AC Cab',
          food_preference: 'All Cuisines',
          activities: `${tripType} Sightseeing & Experiences`,
          additional_requirements: notes || `Custom Holiday Plan for ${destination}`,
        }),
      });
    } catch (err) {
      console.warn('Backend API submission silent fallback:', err);
    }

    // 2. Local lead broadcast for Admin Panel instant CRM reflection
    try {
      const storedLeads = localStorage.getItem('prachi_recent_leads');
      const leads = storedLeads ? JSON.parse(storedLeads) : [];
      leads.unshift(leadPayload);
      localStorage.setItem('prachi_recent_leads', JSON.stringify(leads));
      window.dispatchEvent(new CustomEvent('prachi-new-lead', { detail: leadPayload }));
    } catch (e) {}

    setReferenceId(newRefId);
    setSubmitted(true);
    setSubmitting(false);
  };

  // Pre-formatted WhatsApp Message for the customer
  const whatsappSummaryMessage = encodeURIComponent(
    `*Custom Trip Itinerary Request*\n` +
      `Ref ID: ${referenceId}\n` +
      `Client: ${name}\n` +
      `Phone: ${phone}\n` +
      `Destination: ${destination} (${tripType})\n` +
      `From: ${fromCity} | Departure: ${departureDate}\n` +
      `Duration: ${duration}\n` +
      `Travelers: ${adults} Adults${children > 0 ? `, ${children} Children` : ''} (${travelParty})\n` +
      `Stay Class: ${hotelPref}\n` +
      `Budget: ${budget}\n` +
      (notes ? `Special Notes: ${notes}\n` : '') +
      `\nPlease share quotation & itinerary options!`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-md overflow-y-auto"
    >
      <div className="bg-white rounded-2xl sm:rounded-3xl max-w-2xl w-full p-4 sm:p-8 shadow-2xl border border-slate-100 my-auto max-h-[92vh] overflow-y-auto relative animate-in">
        {/* Top Accent Gradient Header */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-100">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-brand-orange text-xs font-semibold mb-1 border border-orange-100">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Personalized Holiday Advisory</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-brand-deep">{modalTitle}</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-lg leading-relaxed">{modalSubtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-brand-deep hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!submitted ? (
          <div className="space-y-6 pt-4">
            {/* Step Progress Pills */}
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div
                className={`flex items-center gap-2 text-xs font-bold ${
                  step >= 1 ? 'text-brand-orange' : 'text-slate-400'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    step >= 1 ? 'bg-brand-orange text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  1
                </span>
                <span>Where & When</span>
              </div>
              <div className="h-0.5 flex-1 bg-slate-100" />
              <div
                className={`flex items-center gap-2 text-xs font-bold ${
                  step >= 2 ? 'text-brand-orange' : 'text-slate-400'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    step >= 2 ? 'bg-brand-orange text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  2
                </span>
                <span>Vibe & Class</span>
              </div>
              <div className="h-0.5 flex-1 bg-slate-100" />
              <div
                className={`flex items-center gap-2 text-xs font-bold ${
                  step === 3 ? 'text-brand-orange' : 'text-slate-400'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    step === 3 ? 'bg-brand-orange text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  3
                </span>
                <span>Instant Quote</span>
              </div>
            </div>

            {/* STEP 1: DESTINATION & DATES */}
            {step === 1 && (
              <form onSubmit={handleNextStep} className="space-y-5">
                {/* Domestic vs International Toggle */}
                <div className="flex items-center gap-2 p-1.5 bg-slate-100 rounded-2xl">
                  <button
                    type="button"
                    onClick={() => setTripType('Domestic')}
                    className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                      tripType === 'Domestic'
                        ? 'bg-white text-brand-deep shadow-sm'
                        : 'text-slate-500 hover:text-brand-deep'
                    }`}
                  >
                    🇮🇳 Domestic Holiday (India)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTripType('International')}
                    className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                      tripType === 'International'
                        ? 'bg-white text-brand-deep shadow-sm'
                        : 'text-slate-500 hover:text-brand-deep'
                    }`}
                  >
                    ✈️ International Escapes
                  </button>
                </div>

                {/* Quick Destination Chips */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Popular Horizons (1-Tap Selection)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {POPULAR_DESTINATIONS.filter((d) => d.type === tripType).map((d) => (
                      <button
                        key={d.name}
                        type="button"
                        onClick={() => setDestination(d.name)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-all ${
                          destination === d.name
                            ? 'bg-brand-deep text-white border-brand-deep shadow-sm'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <span>{d.emoji}</span>
                        <span>{d.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Specific Destination & Departure Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Chosen Destination or Itinerary *
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-brand-orange absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        placeholder="e.g. Kashmir, Dubai, Bali, Swiss Alps"
                        className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-brand-deep focus:outline-none focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Departure City *
                    </label>
                    <div className="relative">
                      <Plane className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={fromCity}
                        onChange={(e) => setFromCity(e.target.value)}
                        placeholder="e.g. New Delhi, Mumbai, Bengaluru"
                        className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white"
                      />
                    </div>
                  </div>
                </div>

                {/* Dates & Duration */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Expected Departure Date
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="date"
                        value={departureDate}
                        onChange={(e) => setDepartureDate(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Trip Duration
                    </label>
                    <select
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none"
                    >
                      <option value="3–4 Days (Quick Getaway)">3–4 Days (Quick Getaway)</option>
                      <option value="5–7 Days (Standard Holiday)">5–7 Days (Standard Holiday)</option>
                      <option value="8–10 Days (Grand Tour)">8–10 Days (Grand Tour)</option>
                      <option value="12+ Days (Extended Vacation)">12+ Days (Extended)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end">
                  <button
                    type="submit"
                    className="btn-primary py-2.5 px-6 text-xs font-semibold flex items-center gap-2"
                  >
                    <span>Next: Travel Style & Budget</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            {/* STEP 2: TRAVEL STYLE & CLASS */}
            {step === 2 && (
              <form onSubmit={handleNextStep} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Who Is Traveling?
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { label: 'Couple / Honeymoon', icon: '💍' },
                      { label: 'Family with Kids', icon: '👨‍👩‍👧‍👦' },
                      { label: 'Friends Group', icon: '🎒' },
                      { label: 'Solo Explorer', icon: '🧭' },
                    ].map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => setTravelParty(item.label)}
                        className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                          travelParty === item.label
                            ? 'bg-orange-50/70 border-brand-orange text-brand-deep shadow-sm'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <span className="text-xl mb-1">{item.icon}</span>
                        <span className="text-xs font-bold">{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Adults</label>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={adults}
                      onChange={(e) => setAdults(parseInt(e.target.value) || 1)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Children (Below 12 yrs)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      value={children}
                      onChange={(e) => setChildren(parseInt(e.target.value) || 0)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Hotel & Stay Category
                    </label>
                    <select
                      value={hotelPref}
                      onChange={(e) => setHotelPref(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none"
                    >
                      <option value="3★ Verified Essential">3★ Verified Essential</option>
                      <option value="4★ Premium Comfort (Recommended)">
                        4★ Premium Comfort (Recommended)
                      </option>
                      <option value="5★ Luxury Resort & Suites">5★ Luxury Resort & Suites</option>
                      <option value="Heritage Boutique Villa / Houseboat">
                        Heritage Boutique Villa / Houseboat
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Budget Expectation
                    </label>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none"
                    >
                      <option value="Economy & Value-Oriented">Economy & Value-Oriented</option>
                      <option value="Standard Comfort">Standard Comfort</option>
                      <option value="Luxury & Exclusive">Luxury & Exclusive</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="btn-secondary py-2 px-4 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>

                  <button
                    type="submit"
                    className="btn-primary py-2.5 px-6 text-xs font-semibold flex items-center gap-2"
                  >
                    <span>Next: Contact Information</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            {/* STEP 3: CONTACT INFORMATION */}
            {step === 3 && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    You are planning a <strong>{duration}</strong> trip to{' '}
                    <strong>{destination}</strong> for {adults} Adults.
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      WhatsApp / Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-emerald-600 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold focus:outline-none focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Special Requests or Activities (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Need candle light dinner, vegetarian meals, airport cab pickup, gondola tickets..."
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white"
                  />
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="btn-secondary py-2 px-4 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary py-2.5 px-6 text-xs font-bold flex items-center gap-2 shadow-lg shadow-orange-500/20"
                  >
                    {submitting ? (
                      <span>Sending Enquiry...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit & Get Instant Quote</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : (
          /* CELEBRATION / CONFIRMATION SCREEN */
          <div className="text-center py-6 space-y-5 animate-in">
            <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <span className="font-mono text-xs font-bold text-brand-orange uppercase tracking-wider">
                Booking Reference: {referenceId}
              </span>
              <h4 className="text-2xl font-bold text-brand-deep">Itinerary Request Received!</h4>
              <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                Thank you, <strong>{name}</strong>! Your customized trip to{' '}
                <strong>{destination}</strong> has been logged. Our travel advisor is preparing
                your quote right now.
              </p>
            </div>

            {/* Direct WhatsApp CTA */}
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80 max-w-md mx-auto space-y-3">
              <p className="text-xs font-semibold text-slate-700">
                Want an instant reply? Send your pre-filled itinerary directly to WhatsApp:
              </p>
              <a
                href={`https://wa.me/${cleanWhatsapp}?text=${whatsappSummaryMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Details to WhatsApp Now</span>
              </a>
            </div>

            <div className="pt-2 flex justify-center">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary py-2 px-6 text-xs font-semibold"
              >
                Close & Explore Site
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
