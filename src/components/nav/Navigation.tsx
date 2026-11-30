'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, MessageCircle, Send, Plane, Compass, Globe, Sparkles } from 'lucide-react';
import { cn } from '@/components/ui/cn';
import { useEnquiry } from '@/hooks/useEnquiry';
import { BrandingSettings } from '@/lib/cms-store';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Packages', href: '#packages' },
  { label: 'Class Tiers', href: '#pricing' },
  { label: 'How to Book', href: '#how-to-book' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

interface NavigationProps {
  branding?: BrandingSettings;
  onOpenPlanner?: () => void;
}

export function Navigation({ branding, onOpenPlanner }: NavigationProps = {}) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>('home');
  const { openEnquiry } = useEnquiry();

  const siteName = branding?.siteName || 'Musafirnama';
  const subtitle = branding?.subtitle ?? '';
  const phone = branding?.phone || '+91 11 2345 6789';
  const whatsapp = branding?.whatsapp || '+91 98765 43210';
  const rawWhatsapp = whatsapp.replace(/\D/g, '');
  const whatsappClean = rawWhatsapp.length === 10 ? `91${rawWhatsapp}` : rawWhatsapp;
  const navPlanCta = branding?.navPlanCtaText || 'Plan My Trip';
  const navWhatsApp = branding?.navWhatsAppText || 'WhatsApp';

  // Dual-Logo System:
  // 1. Dark Backdrop Logo (for Hero unscrolled transparent navbar & Footer)
  // 2. Light Backdrop Logo (for scrolled sticky white navbar)
  const darkLogoSrc =
    branding?.darkLogoImageUrl ||
    (branding?.logoImageUrl && !branding.logoImageUrl.includes('musafirnama-logo')
      ? branding.logoImageUrl
      : '/images/musafirnama-logo-white.png');

  const lightLogoSrc =
    branding?.lightLogoImageUrl ||
    branding?.logoImageUrl ||
    '/images/musafirnama-logo.png';

  const currentLogoSrc = scrolled ? lightLogoSrc : darkLogoSrc;

  // Smart Plan My Trip dispatcher based on dynamic admin configuration
  const handlePlanMyTrip = () => {
    const action = branding?.planTripAction || 'modal';
    if (action === 'whatsapp') {
      const defaultMsg =
        branding?.planTripWhatsAppMessage ||
        `Hi ${siteName}! I want to plan my dream trip. Please share available packages and best quotes.`;
      window.open(
        `https://wa.me/${whatsappClean}?text=${encodeURIComponent(defaultMsg)}`,
        '_blank',
      );
    } else if (action === 'scroll') {
      const el = document.getElementById('home') || document.getElementById('packages');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Modal mode: use dedicated trip planner wizard
      if (onOpenPlanner) {
        onOpenPlanner();
      } else {
        openEnquiry('custom-tour');
      }
    }
  };

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0% -60% 0%', threshold: 0 },
    );

    document.querySelectorAll('section[id]').forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, [handleScroll]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsOpen(false);
  };

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-white/90 backdrop-blur-2xl border-b border-slate-200/80 shadow-[0_4px_24px_-4px_rgba(2,35,64,0.08)]'
            : 'bg-[#022340]/70 backdrop-blur-2xl border-b border-white/15 shadow-[0_8px_32px_0_rgba(2,35,64,0.35)] text-white',
        )}
      >
        <div className="container-premium max-w-[1440px] px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 sm:h-20 lg:h-[84px] gap-2 sm:gap-4">
            {/* Dynamic Brand Logo with Transparent Background & High Visibility */}
            <Link
              href="#home"
              className="flex items-center group cursor-pointer py-1 shrink-0"
              onClick={() => setIsOpen(false)}
            >
              {branding?.logoType === 'image' && (currentLogoSrc || branding.logoImageUrl) ? (
                <div
                  className={cn(
                    'w-auto flex items-center justify-start transition-all duration-300 group-hover:scale-[1.02] shrink-0',
                    branding?.logoSize === 'xlarge'
                      ? 'h-11 sm:h-13 md:h-15 lg:h-[60px] max-w-[200px] sm:max-w-[240px] md:max-w-[280px] lg:max-w-[300px]'
                      : branding?.logoSize === 'medium'
                        ? 'h-8 sm:h-9 md:h-10 lg:h-12 max-w-[140px] sm:max-w-[170px] md:max-w-[200px]'
                        : 'h-9 sm:h-11 md:h-13 lg:h-[54px] max-w-[170px] sm:max-w-[210px] md:max-w-[250px] lg:max-w-[270px]',
                  )}
                >
                  <img
                    src={currentLogoSrc}
                    alt={siteName}
                    className="h-full w-auto max-h-full object-contain transition-transform duration-300"
                  />
                </div>
              ) : (
                <>
                  <div
                    className={cn(
                      'w-9 h-9 rounded-xl flex items-center justify-center transition-all shrink-0',
                      scrolled
                        ? 'bg-brand-deep text-white shadow-sm'
                        : 'bg-white/20 backdrop-blur-md text-white border border-white/30',
                    )}
                  >
                    {branding?.logoIcon === 'Plane' ? (
                      <Plane className="w-4 h-4" />
                    ) : branding?.logoIcon === 'Compass' ? (
                      <Compass className="w-4 h-4" />
                    ) : branding?.logoIcon === 'Globe' ? (
                      <Globe className="w-4 h-4" />
                    ) : (
                      <Send className="w-4 h-4 -rotate-45" />
                    )}
                  </div>
                  <div>
                    <span
                      suppressHydrationWarning
                      className={cn(
                        'block text-lg font-bold tracking-tight leading-none',
                        scrolled ? 'text-brand-deep' : 'text-white',
                      )}
                    >
                      {siteName}
                    </span>
                    {subtitle ? (
                      <span
                        suppressHydrationWarning
                        className={cn(
                          'text-[10px] uppercase tracking-widest font-semibold block mt-0.5',
                          scrolled ? 'text-slate-400' : 'text-slate-300',
                        )}
                      >
                        {subtitle}
                      </span>
                    ) : null}
                  </div>
                </>
              )}
            </Link>

            {/* Desktop Navigation Links with Strict Single-Line Spacing & Active Pill Indicators */}
            <div className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 2xl:gap-2 shrink-0">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => scrollTo(item.href.replace('#', ''))}
                    className={cn(
                      'text-xs xl:text-[13px] 2xl:text-sm font-medium transition-all duration-200 px-2 xl:px-2.5 2xl:px-3 py-1.5 rounded-xl whitespace-nowrap shrink-0 relative select-none',
                      scrolled
                        ? isActive
                          ? 'bg-orange-50 text-brand-orange font-semibold border border-orange-200/60 shadow-xs'
                          : 'text-slate-600 hover:text-brand-deep hover:bg-slate-100/70'
                        : isActive
                          ? 'bg-white/20 text-white font-semibold backdrop-blur-md border border-white/25 shadow-xs'
                          : 'text-white/85 hover:text-white hover:bg-white/10 backdrop-blur-sm',
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-orange ml-1.5 inline-block align-middle" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Right CTAs Desktop */}
            <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">
              <a
                href={`https://wa.me/${whatsappClean}?text=Hi%20${encodeURIComponent(siteName)},%20I%20want%20to%20plan%20my%20trip`}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 xl:px-3.5 py-2 rounded-xl text-xs font-semibold transition-all backdrop-blur-md whitespace-nowrap shrink-0',
                  scrolled
                    ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200/60 shadow-sm'
                    : 'bg-white/15 text-white hover:bg-white/25 border border-white/25 shadow-sm',
                )}
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span suppressHydrationWarning className="hidden xl:inline">{navWhatsApp}</span>
              </a>

              <button
                type="button"
                onClick={handlePlanMyTrip}
                className="inline-flex items-center justify-center px-3.5 xl:px-4 py-2 rounded-xl font-semibold text-xs text-white bg-brand-orange hover:bg-brand-orange-hover shadow-sm transition-colors duration-200 active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span suppressHydrationWarning>{navPlanCta}</span>
              </button>
            </div>

            {/* Mobile Header Controls (< lg) */}
            <div className="flex lg:hidden items-center gap-2 shrink-0">
              {/* Quick WhatsApp on Mobile */}
              <a
                href={`https://wa.me/${whatsappClean}?text=Hi%20${encodeURIComponent(siteName)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'p-2 rounded-xl flex items-center justify-center transition-colors',
                  scrolled
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60'
                    : 'bg-white/15 text-emerald-300 border border-white/20',
                )}
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              {/* Mobile Quick Plan Trip */}
              <button
                type="button"
                onClick={handlePlanMyTrip}
                className="hidden sm:inline-flex items-center justify-center px-3 py-1.5 rounded-xl font-semibold text-xs text-white bg-brand-orange hover:bg-brand-orange-hover shadow-sm cursor-pointer whitespace-nowrap"
              >
                <span>{navPlanCta}</span>
              </button>

              {/* Mobile Hamburger Menu Toggle */}
              <button
                className={cn(
                  'p-2 rounded-xl transition-colors',
                  scrolled ? 'text-slate-700 hover:text-brand-deep hover:bg-slate-100' : 'text-white hover:bg-white/10',
                )}
                onClick={() => setIsOpen((o) => !o)}
                aria-label="Toggle navigation"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden bg-slate-950/60 backdrop-blur-md">
          <div className="fixed top-20 left-4 right-4 bg-white/95 backdrop-blur-2xl rounded-3xl p-6 shadow-2xl border border-white/80 space-y-4">
            <div className="flex flex-col space-y-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollTo(item.href.replace('#', ''))}
                  className="text-left py-2.5 px-3 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-brand-deep transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
              <a
                href={`https://wa.me/${whatsappClean}?text=Hi%20${encodeURIComponent(siteName)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn-outline py-2.5 text-xs text-center flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>Chat on WhatsApp</span>
              </a>

              <button
                onClick={() => {
                  setIsOpen(false);
                  handlePlanMyTrip();
                }}
                className="w-full flex items-center justify-center py-2.5 px-4 rounded-xl text-xs font-semibold text-white bg-brand-orange hover:bg-brand-orange-hover transition-colors shadow-sm cursor-pointer"
              >
                <span>{navPlanCta}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
