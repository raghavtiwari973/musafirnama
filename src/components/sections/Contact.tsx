'use client';

import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { Section, Container } from '@/components/ui/container';
import { useEnquiry } from '@/hooks/useEnquiry';
import { BrandingSettings, SectionMeta } from '@/lib/cms-store';

interface ContactProps {
  branding?: BrandingSettings;
  sectionMeta?: SectionMeta;
}

export function Contact({ branding, sectionMeta }: ContactProps = {}) {
  const { openEnquiry } = useEnquiry();

  const phone = branding?.phone || '+91 11 2345 6789';
  const email = branding?.email || 'hello@musafirnama.example.com';
  const address = branding?.address || 'Connaught Place, New Delhi, Delhi 110001, India';
  const workingHours = branding?.workingHours || 'Mon–Sat, 9:30 AM – 8:00 PM';
  const whatsapp = branding?.whatsapp || '+91 98765 43210';
  const rawWhatsapp = whatsapp.replace(/\D/g, '');
  const whatsappNumber = rawWhatsapp.length === 10 ? `91${rawWhatsapp}` : rawWhatsapp;

  const badge = sectionMeta?.contactBadge || 'Direct Concierge Desk';
  const title = sectionMeta?.contactTitle || 'Plan Your Next Journey With Confidence';
  const subtitle =
    sectionMeta?.contactSubtitle ||
    'Whether you need urgent flight ticketing, a confirmed Tatkal rail seat, a verified hotel reservation, or a fully customized international tour, our specialists are ready to help.';

  const consultationTitle = sectionMeta?.consultationTitle || 'Quick Travel Consultation';
  const consultationSubtitle =
    sectionMeta?.consultationSubtitle || 'Instant quotes with zero booking obligations';

  return (
    <Section id="contact" padding="lg" className="bg-[#FAFBFD] relative">
      <Container>
        <div className="bg-brand-deep rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-16 text-white shadow-2xl relative overflow-hidden border border-white/10">
          <div className="grid lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
            {/* Contact Info Column */}
            <div className="lg:col-span-6 space-y-5 sm:space-y-6">
              <div
                suppressHydrationWarning
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-brand-orange text-xs font-semibold uppercase tracking-wider border border-white/15"
              >
                <Send className="w-3.5 h-3.5 -rotate-45" />
                <span>{badge}</span>
              </div>

              <h2
                suppressHydrationWarning
                className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight"
              >
                {title}
              </h2>

              <p
                suppressHydrationWarning
                className="text-slate-300 text-xs sm:text-base leading-relaxed font-normal"
              >
                {subtitle}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-2">
                <div className="flex items-start gap-3 p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/10">
                  <Phone className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] text-slate-400 font-medium">Direct Phone</span>
                    <span suppressHydrationWarning className="text-xs sm:text-sm font-semibold text-white">
                      {phone}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/10">
                  <Mail className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] text-slate-400 font-medium">Email Desk</span>
                    <span suppressHydrationWarning className="text-xs sm:text-sm font-semibold text-white break-all">
                      {email}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/10">
                  <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] text-slate-400 font-medium">Office Location</span>
                    <span className="text-xs sm:text-sm font-semibold text-white">{address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/10">
                  <Clock className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] text-slate-400 font-medium">Working Hours</span>
                    <span className="text-xs sm:text-sm font-semibold text-white">{workingHours}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action Card Column */}
            <div className="lg:col-span-6 bg-white text-slate-900 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-xl border border-slate-100 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100">
                  <div>
                    <h3 className="text-xl font-bold text-brand-deep">{consultationTitle}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{consultationSubtitle}</p>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3 text-xs text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Average quote turnaround time: under 30 minutes</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Official PNR & voucher verification before payment</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Dedicated trip coordinator assigned to your booking</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => openEnquiry('flights')}
                    className="w-full btn-sky py-3 text-xs font-semibold"
                  >
                    Request Booking Quote Now
                  </button>

                  <a
                    href={`https://wa.me/${whatsappNumber}?text=Hi%20Musafirnama,%20I%20have%20an%20urgent%20travel%20requirement.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full btn-outline py-3 text-xs text-center flex items-center justify-center gap-2"
                  >
                    <span>Instant WhatsApp Inquiry</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
