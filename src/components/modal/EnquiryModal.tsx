'use client';

import { useState } from 'react';
import { X, Phone, CheckCircle2, MessageCircle, Send, ArrowRight } from 'lucide-react';
import { cmsStore } from '@/lib/cms-store';

type FormKind = 'flights' | 'trains' | 'buses' | 'hotels' | 'custom-tour' | 'contact';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  kind: FormKind;
  initialData?: Record<string, any>;
}

interface FieldDef {
  name: string;
  label: string;
  type: string;
  placeholder?: string;
  options?: string[];
  defaultValue?: string | number;
  required?: boolean;
}

const FIELDS: Record<FormKind, FieldDef[]> = {
  flights: [
    { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Your Name', required: true },
    { name: 'phone', label: 'WhatsApp Phone Number', type: 'tel', placeholder: '+91 98765 43210', required: true },
    { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com', required: false },
    {
      name: 'trip_type',
      label: 'Trip Type',
      type: 'select',
      options: ['One Way', 'Round Trip', 'Multi-city'],
      defaultValue: 'One Way',
      required: true,
    },
    { name: 'from', label: 'From (Departure City/Airport)', type: 'text', placeholder: 'e.g. New Delhi (DEL)', required: true },
    { name: 'to', label: 'To (Destination City/Airport)', type: 'text', placeholder: 'e.g. Mumbai (BOM) or Dubai (DXB)', required: true },
    { name: 'departure_date', label: 'Departure Date', type: 'date', defaultValue: '2026-12-15', required: true },
    { name: 'return_date', label: 'Return Date (Optional for Round Trip)', type: 'date', required: false },
    { name: 'adults', label: 'Adults (12+ yrs)', type: 'number', defaultValue: 1, required: true },
    { name: 'children', label: 'Children (2-11 yrs)', type: 'number', defaultValue: 0, required: false },
    {
      name: 'travel_class',
      label: 'Travel Class',
      type: 'select',
      options: ['Economy', 'Premium Economy', 'Business', 'First Class'],
      defaultValue: 'Economy',
      required: true,
    },
    { name: 'passenger_requirements', label: 'Special Requests / Baggage', type: 'text', placeholder: 'e.g. Window seat, meal preference', required: false },
  ],
  trains: [
    { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Your Name', required: true },
    { name: 'phone', label: 'WhatsApp Phone Number', type: 'tel', placeholder: '+91 98765 43210', required: true },
    { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com', required: false },
    { name: 'from_station', label: 'Departure Railway Station (From)', type: 'text', placeholder: 'e.g. New Delhi (NDLS)', required: true },
    { name: 'to_station', label: 'Destination Railway Station (To)', type: 'text', placeholder: 'e.g. Howrah (HWH) or Mumbai CSMT', required: true },
    { name: 'journey_date', label: 'Journey Date', type: 'date', defaultValue: '2026-12-20', required: true },
    {
      name: 'class_preference',
      label: 'Class Preference',
      type: 'select',
      options: ['3AC - AC 3 Tier', '2AC - AC 2 Tier', '1AC - First AC', 'SL - Sleeper', 'CC - AC Chair Car', 'EC - Executive Chair Car'],
      defaultValue: '3AC - AC 3 Tier',
      required: true,
    },
    { name: 'number_of_passengers', label: 'Number of Passengers', type: 'number', defaultValue: 1, required: true },
    { name: 'passenger_requirements', label: 'Berth Preference / Tatkal Request', type: 'text', placeholder: 'e.g. Lower berth, Tatkal booking needed', required: false },
  ],
  buses: [
    { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Your Name', required: true },
    { name: 'phone', label: 'WhatsApp Phone Number', type: 'tel', placeholder: '+91 98765 43210', required: true },
    { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com', required: false },
    { name: 'from_city', label: 'Boarding City (From)', type: 'text', placeholder: 'e.g. Delhi (Kashmere Gate)', required: true },
    { name: 'to_city', label: 'Destination City (To)', type: 'text', placeholder: 'e.g. Manali, Shimla or Jaipur', required: true },
    { name: 'journey_date', label: 'Journey Date', type: 'date', defaultValue: '2026-12-22', required: true },
    {
      name: 'bus_preference',
      label: 'Bus Type Preference',
      type: 'select',
      options: ['Volvo AC Multi-Axle Sleeper', 'Volvo AC Semi-Sleeper', 'BharatBenz AC Sleeper', 'Luxury Non-AC Sleeper'],
      defaultValue: 'Volvo AC Multi-Axle Sleeper',
      required: false,
    },
    { name: 'number_of_passengers', label: 'Number of Passengers', type: 'number', defaultValue: 1, required: true },
  ],
  hotels: [
    { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Your Name', required: true },
    { name: 'phone', label: 'WhatsApp Phone Number', type: 'tel', placeholder: '+91 98765 43210', required: true },
    { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com', required: false },
    { name: 'destination', label: 'City or Hotel Name', type: 'text', placeholder: 'e.g. Goa, Udaipur, Dubai', required: true },
    { name: 'check_in', label: 'Check-In Date', type: 'date', defaultValue: '2026-12-25', required: true },
    { name: 'check_out', label: 'Check-Out Date', type: 'date', defaultValue: '2026-12-29', required: true },
    { name: 'rooms', label: 'Rooms Required', type: 'number', defaultValue: 1, required: true },
    { name: 'adults', label: 'Adults (12+ yrs)', type: 'number', defaultValue: 2, required: true },
    { name: 'children', label: 'Children', type: 'number', defaultValue: 0, required: false },
    {
      name: 'hotel_category',
      label: 'Hotel Star Rating',
      type: 'select',
      options: ['5★ Luxury Resort / Heritage Palace', '4★ Premium Comfort', '3★ Standard Stays', 'Boutique Villa / Homestay'],
      defaultValue: '4★ Premium Comfort',
      required: false,
    },
    { name: 'budget_range', label: 'Expected Budget per Night', type: 'text', placeholder: 'e.g. ₹4,000 – ₹7,000 / night', required: false },
    { name: 'special_requirements', label: 'Special Requests', type: 'text', placeholder: 'e.g. Sea view, breakfast included, early check-in', required: false },
  ],
  'custom-tour': [
    { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Your Name', required: true },
    { name: 'phone', label: 'WhatsApp Phone', type: 'tel', placeholder: '+91 ...', required: true },
    { name: 'departure_city', label: 'Departure City', type: 'text', placeholder: 'e.g. New Delhi', required: true },
    { name: 'destination_region', label: 'Destination', type: 'text', placeholder: 'e.g. Kashmir / Bali', required: true },
  ],
  contact: [
    { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Your Name', required: true },
    { name: 'phone', label: 'WhatsApp Phone Number', type: 'tel', placeholder: '+91 98765 43210', required: true },
    { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com', required: false },
    { name: 'message', label: 'How can our travel designers assist you?', type: 'textarea', placeholder: 'Tell us about your travel dates, passenger count, or questions...', required: true },
  ],
};

const KIND_LABEL: Record<FormKind, string> = {
  flights: 'Flight Booking & Quotation Request',
  trains: 'Railway Ticket & PNR Enquiry',
  buses: 'Intercity Luxury Bus Booking',
  hotels: 'Verified Hotel & Resort Reservation',
  'custom-tour': 'Custom Tour Holiday Request',
  contact: 'Direct Agency Consultation Desk',
};

export function EnquiryModal({ isOpen, onClose, kind, initialData = {} }: EnquiryModalProps) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [submittedDetails, setSubmittedDetails] = useState<Record<string, any>>({});

  const branding = cmsStore.getData().branding;
  const siteName = branding.siteName || 'Musafirnama';
  const agencyPhone = branding.phone || '+91 11 2345 6789';
  const agencyWhatsapp = branding.whatsapp || '+91 98765 43210';
  let cleanWhatsapp = agencyWhatsapp.replace(/\D/g, '');
  if (cleanWhatsapp.length === 10) cleanWhatsapp = '91' + cleanWhatsapp;

  const fields = FIELDS[kind] || FIELDS.contact;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const form = e.currentTarget as HTMLFormElement;
    const rawData = new FormData(form);
    const numericKeys = ['adults', 'children', 'infants', 'rooms', 'number_of_passengers'];

    const payload: Record<string, any> = {};
    rawData.forEach((val, key) => {
      const strVal = String(val).trim();
      if (numericKeys.includes(key)) {
        payload[key] = parseInt(strVal, 10) || 0;
      } else {
        payload[key] = strVal;
      }
    });

    // Provide default email if blank
    if (!payload.email) {
      payload.email = 'client@example.com';
    }

    setSubmittedDetails(payload);

    const fallbackRefId = `ENQ-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.random()
      .toString(36)
      .slice(2, 6)
      .toUpperCase()}`;

    let refId = fallbackRefId;

    try {
      const apiBase =
        process.env.NEXT_PUBLIC_API_BASE ||
        (typeof window !== 'undefined' &&
        window.location.hostname !== 'localhost' &&
        window.location.hostname !== '127.0.0.1'
          ? 'https://musafirnama-backend.onrender.com'
          : 'http://localhost:8000');
      const endpoint = `${apiBase}/api/v1/public/enquiries/${kind}`;

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const data = await res.json();
        refId = data.data?.reference_id || data.reference_id || fallbackRefId;
      }
    } catch (err) {
      console.warn('Backend submission fallback to CRM storage:', err);
    }

    // Always log lead in client CRM storage
    try {
      const storedLeads = JSON.parse(localStorage.getItem('prachi_recent_leads') || '[]');
      const leadItem = {
        id: refId,
        reference_id: refId,
        enquiry_type: `${kind} request`,
        name: payload.name || 'Client',
        phone: payload.phone || '',
        email: payload.email || '',
        from_city: payload.from || payload.from_station || payload.from_city || '',
        to_city: payload.to || payload.to_station || payload.to_city || payload.destination || '',
        departure_date: payload.departure_date || payload.journey_date || payload.check_in || '',
        passengers: payload.number_of_passengers || payload.adults || 1,
        notes: `[Booking Request] Type: ${kind} | Phone: ${payload.phone}`,
        status: 'Pending',
        created_at: new Date().toISOString(),
      };
      storedLeads.unshift(leadItem);
      localStorage.setItem('prachi_recent_leads', JSON.stringify(storedLeads));
      window.dispatchEvent(new CustomEvent('prachi-new-lead', { detail: leadItem }));
    } catch (e) {
      // safe fallback
    }

    setReferenceId(refId);
    setSubmitted(true);
    setSubmitting(false);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-auto max-h-[90vh] flex flex-col z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 sm:px-8 pt-6 sm:pt-7 pb-4 border-b border-slate-100 flex items-center justify-between shrink-0 bg-slate-50/50">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-orange block">
              Official Quotation Desk · {siteName}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-brand-deep tracking-tight mt-0.5">
              {KIND_LABEL[kind]}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-brand-deep hover:bg-slate-100 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6 sm:p-8">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {fields.map((f) => (
                  <div
                    key={f.name}
                    className={
                      f.type === 'textarea' || f.name === 'name' || f.name === 'passenger_requirements'
                        ? 'sm:col-span-2'
                        : ''
                    }
                  >
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {f.label} {f.required && <span className="text-rose-500">*</span>}
                    </label>

                    {f.type === 'select' ? (
                      <select
                        name={f.name}
                        defaultValue={initialData[f.name] ?? f.defaultValue}
                        required={f.required}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:bg-white focus:border-brand-orange"
                      >
                        {f.options?.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : f.type === 'textarea' ? (
                      <textarea
                        rows={3}
                        name={f.name}
                        defaultValue={initialData[f.name]}
                        placeholder={f.placeholder}
                        required={f.required}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:bg-white focus:border-brand-orange"
                      />
                    ) : (
                      <input
                        type={f.type}
                        name={f.name}
                        defaultValue={initialData[f.name] ?? f.defaultValue}
                        placeholder={f.placeholder}
                        required={f.required}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:bg-white focus:border-brand-orange"
                      />
                    )}
                  </div>
                ))}
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-6 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-brand-orange via-[#FF7518] to-brand-deep shadow-[0_4px_16px_rgba(254,103,4,0.3)] hover:shadow-[0_6px_22px_rgba(254,103,4,0.45)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {submitting ? (
                    <span>Verifying Rates & Submitting...</span>
                  ) : (
                    <>
                      <span>Submit Request for Instant Quote</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
                <p className="text-[11px] text-slate-400 text-center mt-2.5">
                  100% Free Consultation · Zero Hidden Charges · Verified Agent Confirmation
                </p>
              </div>
            </form>
          ) : (
            <div className="text-center py-4 space-y-5">
              <div className="w-16 h-16 rounded-3xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-brand-deep">Enquiry Received!</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 leading-relaxed">
                  Thank you, <strong className="text-slate-800">{submittedDetails.name}</strong>. Our booking desk is checking live partner inventory and will share confirmed rates shortly.
                </p>
              </div>

              {referenceId && (
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 inline-block text-center">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">
                    Your Booking Reference ID
                  </span>
                  <span className="font-mono text-sm font-bold text-brand-deep select-all">
                    {referenceId}
                  </span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
                <a
                  href={`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
                    `Hi ${siteName}! I just submitted enquiry (${referenceId}) for ${KIND_LABEL[kind]}. Please confirm availability and rates for ${submittedDetails.name || 'me'}.`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp Instantly</span>
                </a>

                <button
                  onClick={onClose}
                  className="px-5 py-3 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold transition-colors"
                >
                  Done / Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
