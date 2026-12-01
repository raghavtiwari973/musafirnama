'use client';

import { useEffect, useState } from 'react';
import { Navigation } from '@/components/nav/Navigation';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Services } from '@/components/sections/Services';
import { Destinations } from '@/components/sections/Destinations';
import { Packages } from '@/components/sections/Packages';
import { TravelTiers } from '@/components/sections/TravelTiers';
import { HowToBook } from '@/components/sections/HowToBook';
import { Gallery } from '@/components/sections/Gallery';
import { Testimonials } from '@/components/sections/Testimonials';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';
import { EnquiryModal } from '@/components/modal/EnquiryModal';
import { TripPlannerModal } from '@/components/modal/TripPlannerModal';
import { useEnquiry } from '@/hooks/useEnquiry';
import { cmsStore, CmsStoreData, DEFAULT_CMS_DATA } from '@/lib/cms-store';

export default function Page() {
  // Always initialize with DEFAULT_CMS_DATA to guarantee 100% server/client hydration match
  const [cmsData, setCmsData] = useState<CmsStoreData>(DEFAULT_CMS_DATA);
  const [isClient, setIsClient] = useState(false);
  const { activeEnquiry, enquiryData, isOpen, closeEnquiry } = useEnquiry();
  const [isPlannerOpen, setIsPlannerOpen] = useState(false);
  const [plannerData, setPlannerData] = useState<Record<string, any>>({});

  // Automatically divert custom-tour inquiries to our dedicated interactive TripPlannerModal with prefilled parameters
  useEffect(() => {
    if (isOpen && activeEnquiry === 'custom-tour') {
      setPlannerData(enquiryData || {});
      closeEnquiry();
      setIsPlannerOpen(true);
    }
  }, [isOpen, activeEnquiry, enquiryData, closeEnquiry]);

  useEffect(() => {
    setIsClient(true);
    // Immediately synchronize with any client-side localStorage edits
    setCmsData(cmsStore.getData());

    // 1. Initial background sync
    cmsStore.syncWithBackend().then(() => {
      setCmsData({ ...cmsStore.getData() });
    });

    // 2. Re-sync when user returns to live website tab after editing in Admin
    const handleFocusSync = () => {
      if (document.visibilityState === 'visible') {
        cmsStore.syncWithBackend().then(() => {
          setCmsData({ ...cmsStore.getData() });
        });
      }
    };

    // 3. Real-time reactivity across tabs and within page
    const handleCmsUpdate = (e: any) => {
      const updated = e.detail || cmsStore.getData();
      setCmsData({ ...updated });
    };

    window.addEventListener('prachi-cms-updated', handleCmsUpdate);
    window.addEventListener('focus', handleFocusSync);
    document.addEventListener('visibilitychange', handleFocusSync);
    return () => {
      window.removeEventListener('prachi-cms-updated', handleCmsUpdate);
      window.removeEventListener('focus', handleFocusSync);
      document.removeEventListener('visibilitychange', handleFocusSync);
    };
  }, []);

  // Filter published items
  const publicPackages = cmsData.packages.filter((p) => p.status === 'Published');
  const publicDestinations = cmsData.destinations.filter((d) => d.status === 'Published');
  const publicServices = cmsData.services.filter((s) => s.status === 'Published');
  const publicTestimonials = cmsData.testimonials.filter((t) => t.status === 'Published');

  const seo = cmsData.seo || DEFAULT_CMS_DATA.seo;
  const branding = cmsData.branding || DEFAULT_CMS_DATA.branding;

  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TravelAgency',
        '@id': `${seo.canonicalUrl || 'https://musafirnama.com'}#organization`,
        name: seo.organizationLegalName || branding.siteName,
        url: seo.canonicalUrl || 'https://musafirnama.com',
        logo: branding.logoImageUrl,
        image: branding.logoImageUrl,
        description: seo.aiSummaryDescription || seo.metaDescription,
        telephone: branding.phone,
        email: branding.email,
        priceRange: seo.priceRange || '₹₹',
        address: {
          '@type': 'PostalAddress',
          streetAddress: branding.address,
          addressLocality: seo.city || 'New Delhi',
          addressRegion: seo.stateRegion || 'IN-DL',
          postalCode: seo.postalCode || '110001',
          addressCountry: seo.country || 'India',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: seo.latitude || '28.6315',
          longitude: seo.longitude || '77.2167',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: seo.ratingValue || '4.9',
          reviewCount: seo.reviewCount || '1850',
          bestRating: '5',
          worstRating: '1',
        },
        areaServed: (seo.serviceAreas || []).map((area) => ({
          '@type': 'AdministrativeArea',
          name: area,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${seo.canonicalUrl || 'https://musafirnama.com'}#faq`,
        mainEntity: (seo.faqItems || []).map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen relative selection:bg-brand-sky/30 selection:text-brand-deep">
      {/* Schema.org JSON-LD Structured Graph for AEO (ChatGPT, Perplexity, Gemini) & SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />
      {/* 100% Dynamic Brand Header & Nav with Interactive Trip Planner */}
      <Navigation
        branding={cmsData.branding}
        onOpenPlanner={() => setIsPlannerOpen(true)}
      />

      <main>
        {/* 100% Dynamic Hero Section & Trust Badges */}
        <Hero
          headline={cmsData.hero.headline}
          subheadline={cmsData.hero.subheadline}
          support={cmsData.hero.support}
          badge={cmsData.hero.badge}
          backgroundImage={cmsData.hero.backgroundImage}
          backgroundVideo={cmsData.hero.backgroundVideo}
          backgroundType={cmsData.hero.backgroundType}
          trustBadges={cmsData.hero.trustBadges}
        />

        {/* 100% Dynamic Destinations Grid & Headings */}
        <Destinations
          destinations={publicDestinations}
          badge={cmsData.sectionMeta.destinationsBadge}
          title={cmsData.sectionMeta.destinationsTitle}
          subtitle={cmsData.sectionMeta.destinationsSubtitle}
          customCta={cmsData.sectionMeta.destinationsCta}
        />

        {/* 100% Dynamic Tour Packages Grid & Headings */}
        <Packages
          packages={publicPackages}
          badge={cmsData.sectionMeta.packagesBadge}
          title={cmsData.sectionMeta.packagesTitle}
          subtitle={cmsData.sectionMeta.packagesSubtitle}
        />

        {/* 100% Dynamic Travel Class Tiers & Pricing */}
        <TravelTiers section={cmsData.travelTiers} />

        {/* 100% Dynamic 4-Step How-To-Book Flow */}
        <HowToBook section={cmsData.howToBook} />

        {/* 100% Dynamic Services Booking Cards */}
        <Services
          services={publicServices}
          badge={cmsData.sectionMeta.servicesBadge}
          title={cmsData.sectionMeta.servicesTitle}
          subtitle={cmsData.sectionMeta.servicesSubtitle}
        />

        {/* 100% Dynamic About Story & Philosophy */}
        <About about={cmsData.about} branding={cmsData.branding} />

        {/* Visual Travel Moments */}
        <Gallery />

        {/* 100% Dynamic Testimonials & Live Stats Bar */}
        <Testimonials
          items={publicTestimonials}
          stats={cmsData.stats}
          sectionMeta={cmsData.sectionMeta}
        />

        {/* 100% Dynamic Contact Coordinates & Consultation Card */}
        <Contact branding={cmsData.branding} sectionMeta={cmsData.sectionMeta} />
      </main>

      {/* 100% Dynamic Footer & Disclaimers */}
      <Footer branding={cmsData.branding} />

      {isOpen && activeEnquiry && (
        <EnquiryModal
          isOpen={isOpen}
          onClose={closeEnquiry}
          kind={activeEnquiry}
          initialData={enquiryData}
        />
      )}

      {/* Modern Multi-Step Trip Planner Wizard */}
      <TripPlannerModal
        isOpen={isPlannerOpen}
        onClose={() => {
          setIsPlannerOpen(false);
          setPlannerData({});
        }}
        initialData={plannerData}
        branding={cmsData.branding}
      />
    </div>
  );
}
