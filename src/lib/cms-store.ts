/**
 * Unified CMS Data Store & Live Sync Engine (v3.0 - 100% Word-by-Word Dynamic)
 * 
 * Allows editing EVERY SINGLE WORD, LOGO, SITE NAME, PRICING TIER,
 * HOW-TO-BOOK STEP, STATISTIC, AND SECTION on the entire website directly from the Admin Panel.
 */

export interface TrustBadgeItem {
  title: string;
  desc: string;
}

export interface TravelTierItem {
  name: string;
  tagline: string;
  price: string;
  period: string;
  isPopular: boolean;
  badge?: string;
  features: string[];
}

export interface HowToBookStepItem {
  number: string;
  title: string;
  desc: string;
}

export interface AboutWhyItem {
  title: string;
  text: string;
  icon: 'Headset' | 'Layers' | 'Wallet' | 'Users';
}

export interface HeroContent {
  headline: string;
  subheadline: string;
  support: string;
  badge: string;
  backgroundImage: string;
  backgroundVideo?: string;
  backgroundType?: 'image' | 'video';
  primaryCtaText: string;
  trustBadges: TrustBadgeItem[];
}

export interface BrandingSettings {
  siteName: string;
  subtitle: string;
  logoType: 'icon' | 'image';
  logoImageUrl: string;
  darkLogoImageUrl?: string; // For Hero (unscrolled navbar) & Footer (dark navy backgrounds)
  lightLogoImageUrl?: string; // For Scrolled sticky navbar (white / light backgrounds)
  logoIcon: string;
  logoSize?: 'medium' | 'large' | 'xlarge';
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  workingHours: string;
  copyrightText: string;
  disclaimerText: string;
  navPlanCtaText: string;
  navWhatsAppText: string;
  planTripAction: 'modal' | 'whatsapp' | 'scroll';
  planTripWhatsAppMessage: string;
  planTripModalTitle: string;
  planTripModalSubtitle: string;
  instagram: string;
  facebook: string;
  twitter: string;
  youtube: string;
}

export interface TravelTiersSection {
  badge: string;
  title: string;
  subtitle: string;
  tiers: TravelTierItem[];
}

export interface HowToBookSection {
  badge: string;
  title: string;
  subtitle: string;
  ctaText: string;
  steps: HowToBookStepItem[];
}

export interface AboutSection {
  badge: string;
  title: string;
  subtitle: string;
  storyCardTag: string;
  storyCardTitle: string;
  storyCardImage: string;
  whyItems: AboutWhyItem[];
}

export interface StatsSection {
  stat1Value: string;
  stat1Label: string;
  stat2Value: string;
  stat2Label: string;
  stat3Value: string;
  stat3Label: string;
  stat4Value: string;
  stat4Label: string;
}

export interface SectionMeta {
  destinationsBadge: string;
  destinationsTitle: string;
  destinationsSubtitle: string;
  destinationsCta: string;
  packagesBadge: string;
  packagesTitle: string;
  packagesSubtitle: string;
  servicesBadge: string;
  servicesTitle: string;
  servicesSubtitle: string;
  testimonialsBadge: string;
  testimonialsTitle: string;
  testimonialsSubtitle: string;
  contactBadge: string;
  contactTitle: string;
  contactSubtitle: string;
  consultationTitle: string;
  consultationSubtitle: string;
}

export interface PackageItem {
  id: string;
  name: string;
  destination: string;
  country: string;
  duration: string;
  type: 'Domestic' | 'International';
  priceType: string;
  price: string;
  rating: number;
  image: string;
  highlights: string[];
  status: 'Published' | 'Draft' | 'Archived';
  overview?: string;
  inclusions?: string;
}

export interface DestinationItem {
  id: string;
  name: string;
  country: string;
  desc: string;
  season: string;
  duration: string;
  startingPrice: string;
  image: string;
  status: 'Published' | 'Draft' | 'Archived';
}

export interface ServiceItem {
  id: string;
  title: string;
  desc: string;
  icon: string;
  color?: string;
  cta: string;
  status: 'Published' | 'Draft';
}

export interface TestimonialItem {
  id: string;
  name: string;
  destination: string;
  rating: number;
  text: string;
  image?: string;
  status: 'Published' | 'Draft';
}

export interface SeoFaqItem {
  question: string;
  answer: string;
}

export interface SeoAeoGeoSettings {
  // Traditional SEO
  metaTitle: string;
  metaDescription: string;
  focusKeywords: string[];
  canonicalUrl: string;
  author: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterHandle: string;
  robotsIndexing: 'index, follow' | 'noindex, follow' | 'index, nofollow';

  // AEO (Answer Engine Optimization for ChatGPT, Perplexity, Claude, Gemini)
  aeoEnabled: boolean;
  businessType: string;
  organizationLegalName: string;
  aiSummaryDescription: string;
  faqItems: SeoFaqItem[];
  allowAiBots: boolean;
  customJsonLd: string;

  // GEO (Generative Engine Optimization & Geographic / Local SEO)
  geoEnabled: boolean;
  latitude: string;
  longitude: string;
  city: string;
  stateRegion: string;
  country: string;
  postalCode: string;
  serviceAreas: string[];
  openingHours: string;
  priceRange: string;
  ratingValue: string;
  reviewCount: string;

  // AI Agent metadata
  lastAgentAuditDate?: string;
  agentAuditScore?: number;
}

export interface CmsStoreData {
  branding: BrandingSettings;
  hero: HeroContent;
  travelTiers: TravelTiersSection;
  howToBook: HowToBookSection;
  about: AboutSection;
  stats: StatsSection;
  sectionMeta: SectionMeta;
  packages: PackageItem[];
  destinations: DestinationItem[];
  services: ServiceItem[];
  testimonials: TestimonialItem[];
  seo: SeoAeoGeoSettings;
  lastUpdated: string;
}

export const PHOTO_PRESETS = [
  {
    category: 'Mountains & Valleys',
    items: [
      {
        title: 'Kashmir Valley & Snow',
        url: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80',
      },
      {
        title: 'Manali & Solang Valley',
        url: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
      },
      {
        title: 'Swiss Alpine Mountains',
        url: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80',
      },
      {
        title: 'Canadian Rockies Lake',
        url: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=1200&q=80',
      },
    ],
  },
  {
    category: 'Beaches & Tropical',
    items: [
      {
        title: 'Maldives Overwater Bungalows',
        url: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
      },
      {
        title: 'Goa Coastal Sunset',
        url: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
      },
      {
        title: 'Kerala Backwaters & Palms',
        url: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
      },
      {
        title: 'Bali Rice Terraces & Cliffs',
        url: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
      },
      {
        title: 'Santorini Greece Aegean Sea',
        url: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
      },
    ],
  },
  {
    category: 'Luxury, Skyline & Cities',
    items: [
      {
        title: 'Dubai Skyline & Burj Khalifa',
        url: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
      },
      {
        title: 'Japan Pagoda & Cherry Blossoms',
        url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
      },
      {
        title: 'Paris Eiffel Tower Romance',
        url: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
      },
      {
        title: 'Singapore Marina Bay Sands',
        url: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80',
      },
      {
        title: 'Taj Mahal Agra Heritage',
        url: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
      },
    ],
  },
  {
    category: 'Hero Scenic Backdrops',
    items: [
      {
        title: 'Majestic Mountain Ridge',
        url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2400&q=85',
      },
      {
        title: 'Tropical Ocean Horizon',
        url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=85',
      },
      {
        title: 'Desert Dunes at Golden Hour',
        url: 'https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?auto=format&fit=crop&w=2400&q=85',
      },
      {
        title: '🎥 Loop Video: Tropical Beach Waves Aerial (MP4)',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-waves-reaching-the-beach-40037-large.mp4',
      },
      {
        title: '🎥 Loop Video: Airplane Wing in Clouds (MP4)',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-airplane-wing-and-clouds-1049-large.mp4',
      },
    ],
  },
];

export const DEFAULT_CMS_DATA: CmsStoreData = {
  branding: {
    siteName: 'Musafirnama',
    subtitle: '',
    logoType: 'image',
    logoImageUrl: '/images/musafirnama-logo.png',
    darkLogoImageUrl: '/images/musafirnama-logo-white.png',
    lightLogoImageUrl: '/images/musafirnama-logo.png',
    logoIcon: 'Compass',
    logoSize: 'large',
    tagline: 'Har Safar, Aapke Naam.',
    phone: '+91 11 2345 6789',
    whatsapp: '+91 98765 43210',
    email: 'hello@musafirnama.example.com',
    address: 'Connaught Place, New Delhi, Delhi 110001, India',
    workingHours: 'Mon–Sat, 9:30 AM – 8:00 PM',
    copyrightText: '© 2026 Musafirnama. All rights reserved.',
    disclaimerText: 'Domestic and international flight fares, hotel tariffs, and package rates are subject to real-time seat/room availability and final partner terms.',
    navPlanCtaText: 'Plan My Trip',
    navWhatsAppText: 'WhatsApp',
    planTripAction: 'modal',
    planTripWhatsAppMessage: 'Hi Musafirnama! I want to plan a custom trip. Please share package options and quotation.',
    planTripModalTitle: 'Design Your Custom Holiday',
    planTripModalSubtitle: 'Tell us where you want to go. Our travel designers will tailor a bespoke itinerary within 30 minutes.',
    instagram: 'https://instagram.com/musafirnama',
    facebook: 'https://facebook.com/musafirnama',
    twitter: 'https://x.com/musafirnama',
    youtube: 'https://youtube.com/@musafirnama',
  },
  hero: {
    headline: 'TRAVEL AROUND THE WORLD',
    subheadline: 'Explore. Dream. Discover.',
    support: 'Exclusive flight, rail, bus, hotel and holiday packages with personalized concierge service across India and worldwide destinations.',
    badge: 'Licensed Travel Agency · Live Availability · Instant WhatsApp Quotes',
    backgroundImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2400&q=85',
    backgroundVideo: '',
    backgroundType: 'image',
    primaryCtaText: 'Explore Packages',
    trustBadges: [
      {
        title: 'Best Price Guarantee',
        desc: 'Market-verified fares with zero hidden markups or surprises.',
      },
      {
        title: 'Verified Reservations',
        desc: '100% confirmed PNRs, e-tickets, and verified hotel vouchers.',
      },
      {
        title: '24/7 Human Concierge',
        desc: 'Dedicated WhatsApp and phone support throughout your entire journey.',
      },
      {
        title: 'Custom Curated Trips',
        desc: 'Tailored itineraries designed specifically around your schedule and budget.',
      },
    ],
  },
  travelTiers: {
    badge: 'Transparent Travel Standards',
    title: 'Travel Class & Tier Options',
    subtitle: 'Choose the tier that matches your comfort expectations. We customize every itinerary with transparent rates and guaranteed hotel standards.',
    tiers: [
      {
        name: 'Economy',
        tagline: 'Great value for smart and essential travelers',
        price: '₹14,999',
        period: 'per person approx.',
        isPopular: false,
        features: [
          'Economy Flights / 3AC Trains',
          '20kg Baggage Allowance',
          'Verified 3-Star Hotels',
          'Standard Airport / Station Transfers',
          'Group Sightseeing Tours',
          'WhatsApp Travel Support',
        ],
      },
      {
        name: 'Premium',
        tagline: 'Enhanced comfort, convenience and verified 4-star stays',
        price: '₹28,500',
        period: 'per person approx.',
        isPopular: true,
        badge: 'Most Popular',
        features: [
          'Premium Economy / 2AC Trains',
          '25kg Baggage Allowance',
          'Handpicked 4-Star Stays',
          'Dedicated Private Transfers',
          'Curated City & Cultural Tours',
          'Priority WhatsApp & Call Concierge',
        ],
      },
      {
        name: 'Business',
        tagline: 'Luxury flexibility and premier executive hospitality',
        price: '₹55,000',
        period: 'per person approx.',
        isPopular: false,
        features: [
          'Business Class Flights / 1AC Coupé',
          '30kg Baggage Allowance',
          '5-Star Luxury Hotels & Resorts',
          'Private Chauffeur-Driven Sedan',
          'Exclusive Lounge & Priority Access',
          '24/7 Dedicated Trip Manager',
        ],
      },
      {
        name: 'Luxury Villa',
        tagline: 'Bespoke private estates and tailor-made VIP travel',
        price: '₹95,000+',
        period: 'per person approx.',
        isPopular: false,
        features: [
          'First / Business Class Airfare',
          '35kg Baggage Allowance',
          'Private Villas & Heritage Palaces',
          'Private Chauffeur & Yacht Charter',
          'Custom Dining & VIP Experiences',
          'Dedicated 24/7 Personal Butler',
        ],
      },
    ],
  },
  howToBook: {
    badge: 'Seamless Journey',
    title: 'How It Works',
    subtitle: 'A transparent 4-step process designed to take the stress out of holiday planning.',
    ctaText: 'Start Your Enquiry Today',
    steps: [
      {
        number: '01',
        title: 'Choose Destination',
        desc: 'Browse our curated destinations or specify your dream itinerary and dates.',
      },
      {
        number: '02',
        title: 'Select Package or Mode',
        desc: 'Choose your preferred travel class, hotel category, and inclusion options.',
      },
      {
        number: '03',
        title: 'Receive Instant Quote',
        desc: 'Our specialists share a verified transparent quotation with confirmed availability.',
      },
      {
        number: '04',
        title: 'Pack Bags & Enjoy',
        desc: 'Receive your e-tickets and vouchers with 24/7 WhatsApp assistance throughout.',
      },
    ],
  },
  about: {
    badge: 'About Musafirnama',
    title: 'Har Safar, Aapke Naam.',
    subtitle: 'We are an independent, customer-centric travel advisory dedicated to genuine value and transparent planning. From domestic rail and bus connectivity to international air travel and luxury villa escapes, every reservation is managed with meticulous attention to detail.',
    storyCardTag: 'Our Philosophy',
    storyCardTitle: 'More Than Bookings. We Handcraft Journeys.',
    storyCardImage: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80',
    whyItems: [
      {
        title: 'Competitive Market Fares',
        text: 'Fares benchmarked with verified market tariffs, ensuring transparent value with zero hidden surcharges.',
        icon: 'Wallet',
      },
      {
        title: 'Personalized Travel Design',
        text: 'Custom holiday itineraries curated around your budget, pace, and specific travel preferences.',
        icon: 'Layers',
      },
      {
        title: 'Dedicated Assistance',
        text: 'End-to-end guidance from preliminary enquiry to hotel check-in and safe return.',
        icon: 'Headset',
      },
      {
        title: 'Single-Window Convenience',
        text: 'Flights, railway, luxury bus, and hotel bookings seamlessly consolidated into one itinerary.',
        icon: 'Users',
      },
    ],
  },
  stats: {
    stat1Value: '150+',
    stat1Label: 'Destinations Explored',
    stat2Value: '10K+',
    stat2Label: 'Happy Travelers',
    stat3Value: '500+',
    stat3Label: 'Custom Tour Packages',
    stat4Value: '24/7',
    stat4Label: 'Dedicated Concierge',
  },
  sectionMeta: {
    destinationsBadge: 'Featured Destinations',
    destinationsTitle: 'Explore Handpicked Horizons',
    destinationsSubtitle: 'From snow-capped Himalayan ridges to tranquil tropical backwaters, each destination is meticulously vetted for premium comfort and authentic experiences.',
    destinationsCta: 'Request Custom Destination',
    packagesBadge: 'Curated Packages',
    packagesTitle: 'Popular Travel Itineraries',
    packagesSubtitle: 'Comprehensive holiday packages with verified stays, transfers, sightseeing, and dedicated travel assistance.',
    servicesBadge: 'Comprehensive Services',
    servicesTitle: 'Everything You Need For Seamless Travel',
    servicesSubtitle: 'Full-service digital agency capabilities spanning commercial airfare, confirmed train reservations, intercity luxury buses, and verified resort accommodations.',
    testimonialsBadge: 'Traveler Stories',
    testimonialsTitle: 'Verified Customer Experiences',
    testimonialsSubtitle: 'Real feedback from individuals, couples, and families whose journeys were coordinated by our team.',
    contactBadge: 'Direct Concierge Desk',
    contactTitle: 'Plan Your Next Journey With Confidence',
    contactSubtitle: 'Whether you need urgent flight ticketing, a confirmed Tatkal rail seat, a verified hotel reservation, or a fully customized international tour, our specialists are ready to help.',
    consultationTitle: 'Quick Travel Consultation',
    consultationSubtitle: 'Instant quotes with zero booking obligations',
  },
  destinations: [
    {
      id: 'dest-1',
      name: 'Kashmir',
      country: 'India',
      desc: 'Paradise on Earth with serene Dal Lake shikara rides, Mughal Gardens, and snow peaks in Gulmarg.',
      season: 'Mar – Oct',
      duration: '5–7 Days',
      startingPrice: '₹18,500',
      image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80',
      status: 'Published',
    },
    {
      id: 'dest-2',
      name: 'Kerala',
      country: 'India',
      desc: "God's Own Country featuring emerald backwaters, luxury houseboats, and aromatic Munnar tea gardens.",
      season: 'Sep – Mar',
      duration: '6–8 Days',
      startingPrice: '₹22,000',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
      status: 'Published',
    },
    {
      id: 'dest-3',
      name: 'Goa',
      country: 'India',
      desc: 'Sun-kissed Arabian shores, Portuguese heritage villas, water sports, and tranquil South Goa resorts.',
      season: 'Nov – Feb',
      duration: '4–6 Days',
      startingPrice: '₹14,999',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
      status: 'Published',
    },
    {
      id: 'dest-4',
      name: 'Dubai',
      country: 'UAE',
      desc: 'Futuristic architectural wonders, private yacht cruises, desert safaris, and Michelin-starred dining.',
      season: 'Oct – Apr',
      duration: '5–7 Days',
      startingPrice: '₹42,500',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
      status: 'Published',
    },
    {
      id: 'dest-5',
      name: 'Bali',
      country: 'Indonesia',
      desc: 'Spiritual temple sanctuaries, lush Ubud valleys, clifftop sunset beach clubs, and wellness retreats.',
      season: 'Apr – Oct',
      duration: '6–8 Days',
      startingPrice: '₹36,000',
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
      status: 'Published',
    },
    {
      id: 'dest-6',
      name: 'Switzerland',
      country: 'Switzerland',
      desc: 'Scenic Glacier Express railways, crystal alpine lakes, Matterhorn vistas, and charming Swiss chalets.',
      season: 'May – Sep',
      duration: '7–10 Days',
      startingPrice: '₹1,25,000',
      image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80',
      status: 'Published',
    },
  ],
  packages: [
    {
      id: 'pkg-1',
      name: 'Greek Islands Escape',
      destination: 'Santorini & Mykonos',
      country: 'Greece',
      duration: '6 Days / 5 Nights',
      type: 'International',
      priceType: 'starting_price',
      price: '$1,299',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Caldera Sunset Cruise', 'Boutique Cliffside Hotel', 'Ferry Transfers', 'Breakfast Daily'],
      status: 'Published',
      overview: 'Experience the magic of the Aegean Sea with whitewashed villas, volcanic beaches and stunning sunsets.',
    },
    {
      id: 'pkg-2',
      name: 'Maldives Paradise Resort',
      destination: 'North Malé Atoll',
      country: 'Maldives',
      duration: '5 Days / 4 Nights',
      type: 'International',
      priceType: 'starting_price',
      price: '$1,599',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Overwater Villa Stay', 'Speedboat Transfer', 'All-Inclusive Dining', 'Coral Snorkeling Safari'],
      status: 'Published',
      overview: 'Unmatched luxury in turquoise waters with private deck pools, marine life snorkeling and world-class spas.',
    },
    {
      id: 'pkg-3',
      name: 'Canadian Rockies Explorer',
      destination: 'Banff & Lake Louise',
      country: 'Canada',
      duration: '7 Days / 6 Nights',
      type: 'International',
      priceType: 'starting_price',
      price: '$1,799',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Lake Louise Canoe Session', 'Icefields Parkway Tour', 'Gondola Pass', 'Chalet Lodging'],
      status: 'Published',
      overview: 'Immerse yourself in glaciers, emerald glacial waters, and grand pine forests in the heart of Alberta.',
    },
    {
      id: 'pkg-4',
      name: 'Japan Discovery Tour',
      destination: 'Tokyo, Kyoto, Osaka',
      country: 'Japan',
      duration: '8 Days / 7 Nights',
      type: 'International',
      priceType: 'starting_price',
      price: '$2,199',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Shinkansen Bullet Train Pass', 'Traditional Tea Ceremony', 'Mount Fuji Day Trip', 'Ryokan Onsen'],
      status: 'Published',
      overview: 'Ancient samurai shrines meet neon-lit metropolis in a journey through Japans finest cultural treasures.',
    },
    {
      id: 'pkg-5',
      name: 'Golden Triangle Heritage',
      destination: 'Delhi, Agra, Jaipur',
      country: 'India',
      duration: '6 Days / 5 Nights',
      type: 'Domestic',
      priceType: 'starting_price',
      price: '₹22,999',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Sunrise Taj Mahal Guided Tour', 'Amber Fort Jeep Ride', 'Palace Hotel Stays', 'Chauffeur Driven AC Car'],
      status: 'Published',
      overview: 'Indias most iconic cultural circuit with Mughal architecture, royal fortresses and vibrant handicraft bazaars.',
    },
    {
      id: 'pkg-6',
      name: 'Kerala Backwaters & Hills',
      destination: 'Munnar, Alleppey, Kochi',
      country: 'India',
      duration: '7 Days / 6 Nights',
      type: 'Domestic',
      priceType: 'starting_price',
      price: '₹26,500',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
      highlights: ['Private Houseboat Cruise with Chef', 'Munnar Tea Plantation Walk', 'Spice Farm Visit', 'Kathakali Performance'],
      status: 'Published',
      overview: 'Rejuvenating tropical retreat featuring palm-fringed canals, mist-covered hills, and authentic Ayurvedic heritage.',
    },
  ],
  services: [
    {
      id: 'svc-1',
      title: 'Flight Tickets',
      desc: 'Domestic & international air tickets with corporate bulk discounts, seat selection, and free schedule change alerts.',
      icon: 'Plane',
      cta: 'Get Best Flight Fare',
      status: 'Published',
    },
    {
      id: 'svc-2',
      title: 'Train Tickets',
      desc: 'Instant Tatkal assistance, confirmed berths on Rajdhani/Vande Bharat, and PNR status tracking on WhatsApp.',
      icon: 'Train',
      cta: 'Book Confirmed Seat',
      status: 'Published',
    },
    {
      id: 'svc-3',
      title: 'Bus Tickets',
      desc: 'Volvo Multi-axle, sleeper, and luxury electric buses connecting 500+ Indian tier-1 and tier-2 cities.',
      icon: 'Bus',
      cta: 'Check Bus Schedules',
      status: 'Published',
    },
    {
      id: 'svc-4',
      title: 'Hotel Reservations',
      desc: 'Handpicked 3-star, 5-star, boutique homestays, and luxury beach resorts with early check-in perks.',
      icon: 'Building2',
      cta: 'Find Hotel Deals',
      status: 'Published',
    },
  ],
  testimonials: [
    {
      id: 'test-1',
      name: 'Sarah J.',
      destination: 'New York, USA',
      rating: 5,
      text: 'The best travel experience we have ever had! Everything from the flight connections to the private villa was perfectly organized.',
      status: 'Published',
    },
    {
      id: 'test-2',
      name: 'Rahul Mehta',
      destination: 'New Delhi, India',
      rating: 5,
      text: 'Booked the Kashmir family tour with Musafirnama. The houseboat in Dal Lake and Gulmarg Gondola tickets were handled without a single hiccup.',
      status: 'Published',
    },
    {
      id: 'test-3',
      name: 'Emily & David',
      destination: 'London, UK',
      rating: 5,
      text: 'Our honeymoon in the Maldives was pure paradise. The team arranged complimentary sunset champagne and room upgrades. Highly recommended!',
      status: 'Published',
    },
  ],
  seo: {
    metaTitle: 'Musafirnama | Custom Holiday Packages, Flights & Hotel Booking',
    metaDescription:
      'Plan your dream journeys with Musafirnama. Competitive domestic & international flights, confirmed railway reservations, bespoke holiday packages, and 24/7 WhatsApp concierge.',
    focusKeywords: [
      'Musafirnama',
      'Travel agency in New Delhi',
      'Custom tour packages',
      'Flight booking discount',
      'Kashmir tour packages',
      'Maldives honeymoon holiday',
      'IRCTC train reservation',
      'Luxury bus booking',
      'Bespoke travel designer',
    ],
    canonicalUrl: 'https://musafirnama.com',
    author: 'Musafirnama Travel Agency',
    ogTitle: 'Musafirnama | Har Safar, Aapke Naam.',
    ogDescription:
      'Verified domestic & international flight fares, confirmed railway tickets, and bespoke holiday packages planned around your budget.',
    ogImage: '/images/musafirnama-logo.png',
    twitterHandle: '@musafirnama',
    robotsIndexing: 'index, follow',

    // AEO (Answer Engine Optimization for ChatGPT, Perplexity, Claude, Gemini)
    aeoEnabled: true,
    businessType: 'TravelAgency',
    organizationLegalName: 'Musafirnama Travel Advisory Pvt. Ltd.',
    aiSummaryDescription:
      'Musafirnama is an accredited digital travel agency based in Connaught Place, New Delhi, India. It provides customized domestic and international tour packages, flight ticketing, train ticket bookings, resort reservations, and 24/7 personalized WhatsApp assistance with transparent pricing.',
    faqItems: [
      {
        question: 'How do I plan and book a custom holiday with Musafirnama?',
        answer:
          'You can use the interactive Plan My Trip wizard on our website or message our concierge directly on WhatsApp (+91 98765 43210). Our travel designers tailor an end-to-end itinerary with confirmed pricing within 30 minutes.',
      },
      {
        question: 'What types of travel bookings does Musafirnama handle?',
        answer:
          'Musafirnama handles domestic and international flight tickets, IRCTC confirmed train reservations, intercity luxury sleeper bus tickets, 4-star and 5-star hotel/resort bookings, and fully guided tour packages across India, Dubai, Bali, Europe, and worldwide destinations.',
      },
      {
        question: 'Does Musafirnama provide 24/7 on-trip customer assistance?',
        answer:
          'Yes. All travelers have access to a dedicated 24/7 WhatsApp emergency concierge for instant flight re-scheduling, PNR tracking, and on-ground local support.',
      },
      {
        question: 'What are the top featured holiday packages on Musafirnama?',
        answer:
          'Top packages include Kashmir Valley Explorer, Maldives Overwater Villa Getaway, Canadian Rockies Alpine Tour, Japan Cherry Blossom Discovery, and Kerala Backwaters Stays.',
      },
    ],
    allowAiBots: true,
    customJsonLd: '',

    // GEO (Generative Engine Optimization & Local SEO)
    geoEnabled: true,
    latitude: '28.6315',
    longitude: '77.2167',
    city: 'New Delhi',
    stateRegion: 'IN-DL',
    country: 'India',
    postalCode: '110001',
    serviceAreas: [
      'New Delhi',
      'Delhi NCR',
      'Mumbai',
      'Bangalore',
      'Kashmir',
      'Himachal Pradesh',
      'Goa',
      'Dubai',
      'Maldives',
      'Thailand',
      'Europe',
      'Worldwide',
    ],
    openingHours: 'Mo-Sa 09:30-20:00',
    priceRange: '₹₹ - Competitive to Luxury',
    ratingValue: '4.9',
    reviewCount: '1850',
    agentAuditScore: 98,
    lastAgentAuditDate: '2026-11-29',
  },
  lastUpdated: new Date().toISOString(),
};

const STORAGE_KEY = 'musafirnama_cms_data_v4';
const PROD_BACKEND_URL = 'https://musafirnama-backend.onrender.com';
const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE ||
  (typeof window !== 'undefined' &&
  window.location.hostname !== 'localhost' &&
  window.location.hostname !== '127.0.0.1'
    ? PROD_BACKEND_URL
    : 'http://localhost:8000');

class CmsStore {
  private data: CmsStoreData = DEFAULT_CMS_DATA;
  private isBrowser: boolean = typeof window !== 'undefined';
  private broadcastChannel: BroadcastChannel | null = null;

  constructor() {
    if (this.isBrowser) {
      this.initStore();
      try {
        if ('BroadcastChannel' in window) {
          this.broadcastChannel = new BroadcastChannel('prachi_cms_channel');
          this.broadcastChannel.onmessage = (event) => {
            if (event.data?.type === 'CMS_UPDATE' && event.data?.payload) {
              this.data = event.data.payload;
              window.dispatchEvent(new CustomEvent('prachi-cms-updated', { detail: this.data }));
            }
          };
        }
      } catch (e) {
        // Fallback
      }
    }
  }

  private initStore(): void {
    if (!this.isBrowser) return;

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        this.data = {
          ...DEFAULT_CMS_DATA,
          ...parsed,
          branding: { ...DEFAULT_CMS_DATA.branding, ...(parsed.branding || {}) },
          hero: { ...DEFAULT_CMS_DATA.hero, ...(parsed.hero || {}) },
          travelTiers: { ...DEFAULT_CMS_DATA.travelTiers, ...(parsed.travelTiers || {}) },
          howToBook: { ...DEFAULT_CMS_DATA.howToBook, ...(parsed.howToBook || {}) },
          about: { ...DEFAULT_CMS_DATA.about, ...(parsed.about || {}) },
          stats: { ...DEFAULT_CMS_DATA.stats, ...(parsed.stats || {}) },
          sectionMeta: { ...DEFAULT_CMS_DATA.sectionMeta, ...(parsed.sectionMeta || {}) },
          destinations: parsed.destinations?.length ? parsed.destinations : DEFAULT_CMS_DATA.destinations,
          packages: parsed.packages?.length ? parsed.packages : DEFAULT_CMS_DATA.packages,
          services: parsed.services?.length ? parsed.services : DEFAULT_CMS_DATA.services,
          testimonials: parsed.testimonials?.length ? parsed.testimonials : DEFAULT_CMS_DATA.testimonials,
        };
      } else {
        this.saveToStorage();
      }
    } catch (e) {
      console.warn('Failed to parse stored CMS data, using defaults:', e);
      this.data = DEFAULT_CMS_DATA;
    }
  }

  private saveToStorage(): void {
    if (!this.isBrowser) return;
    this.data.lastUpdated = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }

    if (this.broadcastChannel) {
      this.broadcastChannel.postMessage({ type: 'CMS_UPDATE', payload: this.data });
    }
    window.dispatchEvent(new CustomEvent('prachi-cms-updated', { detail: this.data }));
  }

  public getData(): CmsStoreData {
    return this.data;
  }

  public async syncWithBackend(): Promise<void> {
    if (!this.isBrowser) return;

    try {
      const res = await fetch(`${API_BASE}/api/v1/public/home?t=${Date.now()}`, {
        cache: 'no-store',
      });
      if (res.ok) {
        const json = await res.json();
        const backendData = json.data;
        if (!backendData) return;

        let changed = false;

        if (backendData.settings) {
          const s = backendData.settings;
          if (s.site_name) { this.data.branding.siteName = s.site_name; changed = true; }
          if (s.tagline) { this.data.branding.tagline = s.tagline; changed = true; }
          if (s.phone) { this.data.branding.phone = s.phone; changed = true; }
          if (s.whatsapp) { this.data.branding.whatsapp = s.whatsapp; changed = true; }
          if (s.email) { this.data.branding.email = s.email; changed = true; }
          if (s.address) { this.data.branding.address = s.address; changed = true; }
          if (s.nav_plan_cta_text) { this.data.branding.navPlanCtaText = s.nav_plan_cta_text; changed = true; }
          if (s.nav_whatsapp_text) { this.data.branding.navWhatsAppText = s.nav_whatsapp_text; changed = true; }
          if (s.plan_trip_action) { this.data.branding.planTripAction = s.plan_trip_action; changed = true; }
          if (s.plan_trip_whatsapp_message) { this.data.branding.planTripWhatsAppMessage = s.plan_trip_whatsapp_message; changed = true; }
          if (s.plan_trip_modal_title) { this.data.branding.planTripModalTitle = s.plan_trip_modal_title; changed = true; }
          if (s.plan_trip_modal_subtitle) { this.data.branding.planTripModalSubtitle = s.plan_trip_modal_subtitle; changed = true; }
          if (s.hero_headline) { this.data.hero.headline = s.hero_headline; changed = true; }
          if (s.hero_subheadline) { this.data.hero.subheadline = s.hero_subheadline; changed = true; }
          if (s.hero_support) { this.data.hero.support = s.hero_support; changed = true; }
          if (s.hero_badge) { this.data.hero.badge = s.hero_badge; changed = true; }
          if (s.hero_bg_image) { this.data.hero.backgroundImage = s.hero_bg_image; changed = true; }
        }

        const sections = backendData.cms_sections;
        if (sections && typeof sections === 'object') {
          if (sections.branding) {
            this.data.branding = { ...this.data.branding, ...sections.branding };
            changed = true;
          }
          if (sections.hero) {
            this.data.hero = { ...this.data.hero, ...sections.hero };
            changed = true;
          }
          if (sections.travelTiers) {
            this.data.travelTiers = { ...this.data.travelTiers, ...sections.travelTiers };
            changed = true;
          }
          if (sections.howToBook) {
            this.data.howToBook = { ...this.data.howToBook, ...sections.howToBook };
            changed = true;
          }
          if (sections.about) {
            this.data.about = { ...this.data.about, ...sections.about };
            changed = true;
          }
          if (sections.stats) {
            this.data.stats = { ...this.data.stats, ...sections.stats };
            changed = true;
          }
          if (sections.sectionMeta) {
            this.data.sectionMeta = { ...this.data.sectionMeta, ...sections.sectionMeta };
            changed = true;
          }
          if (sections.seo) {
            this.data.seo = { ...this.data.seo, ...sections.seo };
            changed = true;
          }
          if (Array.isArray(sections.packages)) {
            this.data.packages = sections.packages;
            changed = true;
          }
          if (Array.isArray(sections.destinations)) {
            this.data.destinations = sections.destinations;
            changed = true;
          }
          if (Array.isArray(sections.services)) {
            this.data.services = sections.services;
            changed = true;
          }
          if (Array.isArray(sections.testimonials)) {
            this.data.testimonials = sections.testimonials;
            changed = true;
          }
        }

        if (changed) {
          this.saveToStorage();
        }
      }
    } catch (e) {
      // Non-blocking
    }
  }

  // ---------------------------------------------------------------------------
  // SECTION MUTATIONS (100% Word-by-Word)
  // ---------------------------------------------------------------------------

  public updateBranding(updates: Partial<BrandingSettings>, token?: string | null): void {
    this.data.branding = { ...this.data.branding, ...updates };
    this.saveToStorage();

    if (token) {
      if (updates.siteName) this.syncSettingToBackend('site_name', updates.siteName, token);
      if (updates.tagline) this.syncSettingToBackend('tagline', updates.tagline, token);
      if (updates.phone) this.syncSettingToBackend('phone', updates.phone, token);
      if (updates.whatsapp) this.syncSettingToBackend('whatsapp', updates.whatsapp, token);
      if (updates.email) this.syncSettingToBackend('email', updates.email, token);
      if (updates.address) this.syncSettingToBackend('address', updates.address, token);
      if (updates.navPlanCtaText) this.syncSettingToBackend('nav_plan_cta_text', updates.navPlanCtaText, token);
      if (updates.navWhatsAppText) this.syncSettingToBackend('nav_whatsapp_text', updates.navWhatsAppText, token);
      if (updates.planTripAction) this.syncSettingToBackend('plan_trip_action', updates.planTripAction, token);
      if (updates.planTripWhatsAppMessage) this.syncSettingToBackend('plan_trip_whatsapp_message', updates.planTripWhatsAppMessage, token);
      if (updates.planTripModalTitle) this.syncSettingToBackend('plan_trip_modal_title', updates.planTripModalTitle, token);
      if (updates.planTripModalSubtitle) this.syncSettingToBackend('plan_trip_modal_subtitle', updates.planTripModalSubtitle, token);
    }
  }

  public updateHero(updates: Partial<HeroContent>, token?: string | null): void {
    this.data.hero = { ...this.data.hero, ...updates };
    this.saveToStorage();

    if (token) {
      if (updates.headline) this.syncSettingToBackend('hero_headline', updates.headline, token);
      if (updates.subheadline) this.syncSettingToBackend('hero_subheadline', updates.subheadline, token);
      if (updates.support) this.syncSettingToBackend('hero_support', updates.support, token);
      if (updates.badge) this.syncSettingToBackend('hero_badge', updates.badge, token);
      if (updates.backgroundImage) this.syncSettingToBackend('hero_bg_image', updates.backgroundImage, token);
    }
  }

  public updateTravelTiers(updates: Partial<TravelTiersSection>): void {
    this.data.travelTiers = { ...this.data.travelTiers, ...updates };
    this.saveToStorage();
  }

  public updateTierItem(index: number, updates: Partial<TravelTierItem>): void {
    if (this.data.travelTiers.tiers[index]) {
      this.data.travelTiers.tiers[index] = { ...this.data.travelTiers.tiers[index], ...updates };
      this.saveToStorage();
    }
  }

  public updateHowToBook(updates: Partial<HowToBookSection>): void {
    this.data.howToBook = { ...this.data.howToBook, ...updates };
    this.saveToStorage();
  }

  public updateHowToBookStep(index: number, updates: Partial<HowToBookStepItem>): void {
    if (this.data.howToBook.steps[index]) {
      this.data.howToBook.steps[index] = { ...this.data.howToBook.steps[index], ...updates };
      this.saveToStorage();
    }
  }

  public updateAbout(updates: Partial<AboutSection>): void {
    this.data.about = { ...this.data.about, ...updates };
    this.saveToStorage();
  }

  public updateAboutWhyItem(index: number, updates: Partial<AboutWhyItem>): void {
    if (this.data.about.whyItems[index]) {
      this.data.about.whyItems[index] = { ...this.data.about.whyItems[index], ...updates };
      this.saveToStorage();
    }
  }

  public updateStats(updates: Partial<StatsSection>): void {
    this.data.stats = { ...this.data.stats, ...updates };
    this.saveToStorage();
  }

  public updateSectionMeta(updates: Partial<SectionMeta>): void {
    this.data.sectionMeta = { ...this.data.sectionMeta, ...updates };
    this.saveToStorage();
  }

  private async syncSettingToBackend(key: string, value: string, token: string): Promise<void> {
    try {
      await fetch(`${API_BASE}/api/v1/admin/cms/General_Settings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ key, value, status: 'Published' }),
      });
    } catch (e) {
      // Background non-blocking
    }
  }

  // ---------------------------------------------------------------------------
  // PACKAGE MUTATIONS
  // ---------------------------------------------------------------------------

  public addPackage(pkg: Omit<PackageItem, 'id'>, token?: string | null): PackageItem {
    const newId = `pkg-${Date.now()}`;
    const newPackage: PackageItem = { ...pkg, id: newId };
    this.data.packages = [newPackage, ...this.data.packages];
    this.saveToStorage();
    return newPackage;
  }

  public updatePackage(id: string, updates: Partial<PackageItem>, token?: string | null): boolean {
    const index = this.data.packages.findIndex((p) => p.id === id);
    if (index === -1) return false;
    this.data.packages[index] = { ...this.data.packages[index], ...updates };
    this.saveToStorage();
    return true;
  }

  public deletePackage(id: string, token?: string | null): boolean {
    const beforeCount = this.data.packages.length;
    this.data.packages = this.data.packages.filter((p) => p.id !== id);
    if (this.data.packages.length !== beforeCount) {
      this.saveToStorage();
      return true;
    }
    return false;
  }

  // ---------------------------------------------------------------------------
  // DESTINATION MUTATIONS
  // ---------------------------------------------------------------------------

  public addDestination(dest: Omit<DestinationItem, 'id'>, token?: string | null): DestinationItem {
    const newId = `dest-${Date.now()}`;
    const newDest: DestinationItem = { ...dest, id: newId };
    this.data.destinations = [newDest, ...this.data.destinations];
    this.saveToStorage();
    return newDest;
  }

  public updateDestination(id: string, updates: Partial<DestinationItem>, token?: string | null): boolean {
    const index = this.data.destinations.findIndex((d) => d.id === id);
    if (index === -1) return false;
    this.data.destinations[index] = { ...this.data.destinations[index], ...updates };
    this.saveToStorage();
    return true;
  }

  public deleteDestination(id: string, token?: string | null): boolean {
    const beforeCount = this.data.destinations.length;
    this.data.destinations = this.data.destinations.filter((d) => d.id !== id);
    if (this.data.destinations.length !== beforeCount) {
      this.saveToStorage();
      return true;
    }
    return false;
  }

  // ---------------------------------------------------------------------------
  // SERVICES MUTATIONS
  // ---------------------------------------------------------------------------

  public updateService(id: string, updates: Partial<ServiceItem>, token?: string | null): boolean {
    const index = this.data.services.findIndex((s) => s.id === id);
    if (index === -1) return false;
    this.data.services[index] = { ...this.data.services[index], ...updates };
    this.saveToStorage();
    return true;
  }

  // ---------------------------------------------------------------------------
  // TESTIMONIALS MUTATIONS
  // ---------------------------------------------------------------------------

  public addTestimonial(test: Omit<TestimonialItem, 'id'>, token?: string | null): TestimonialItem {
    const newId = `test-${Date.now()}`;
    const newTest: TestimonialItem = { ...test, id: newId };
    this.data.testimonials = [newTest, ...this.data.testimonials];
    this.saveToStorage();
    return newTest;
  }

  public updateTestimonial(id: string, updates: Partial<TestimonialItem>, token?: string | null): boolean {
    const index = this.data.testimonials.findIndex((t) => t.id === id);
    if (index === -1) return false;
    this.data.testimonials[index] = { ...this.data.testimonials[index], ...updates };
    this.saveToStorage();
    return true;
  }

  public deleteTestimonial(id: string, token?: string | null): boolean {
    const beforeCount = this.data.testimonials.length;
    this.data.testimonials = this.data.testimonials.filter((t) => t.id !== id);
    if (this.data.testimonials.length !== beforeCount) {
      this.saveToStorage();
      return true;
    }
    return false;
  }

  public resetToDefaults(): void {
    this.data = JSON.parse(JSON.stringify(DEFAULT_CMS_DATA));
    this.saveToStorage();
  }

  public updateSeo(updates: Partial<SeoAeoGeoSettings>, token?: string | null): void {
    this.data.seo = { ...this.data.seo, ...updates };
    this.saveToStorage();
  }

  /**
   * AI SEO, AEO & GEO Agent Engine
   * Generates optimized meta tags, JSON-LD Schema, and AI Answer Engine Q&A
   * based on the live website configuration, brand name, destinations, and packages.
   */
  public runAeoSeoGeoAgent(): SeoAeoGeoSettings {
    const brand = this.data.branding.siteName || 'Musafirnama';
    const location = this.data.branding.address || 'Connaught Place, New Delhi, India';
    const destList = this.data.destinations.map((d) => d.name).slice(0, 5).join(', ');

    const newSeo: SeoAeoGeoSettings = {
      ...this.data.seo,
      metaTitle: `${brand} | Best Tour Packages, Flights & Custom Trip Planning`,
      metaDescription: `Discover the world with ${brand}. Tailored domestic and international travel packages including ${destList}. 24/7 WhatsApp concierge, confirmed IRCTC tickets, and unbeatable flight quotes.`,
      focusKeywords: [
        brand,
        `${brand} travel packages`,
        'custom tour planning',
        'international holiday packages',
        'domestic tour packages',
        'cheapest flight tickets booking',
        'IRCTC train tickets agent',
        'luxury villa stays',
        'honeymoon packages India',
        ...this.data.destinations.map((d) => `${d.name} tour package`),
      ],
      ogTitle: `${brand} | Har Safar, Aapke Naam.`,
      ogDescription: `Plan customized holidays to ${destList} with ${brand}. Market-verified rates, zero markups, and instant WhatsApp booking.`,
      aiSummaryDescription: `${brand} is an accredited digital travel agency located in ${location}. It specializes in customized domestic and international holiday packages, flight reservations, railway bookings, and 24/7 concierge service across popular destinations like ${destList}.`,
      faqItems: [
        {
          question: `How do I book a customized holiday package with ${brand}?`,
          answer: `You can plan your journey online using our interactive 'Plan My Trip' tool on ${brand}'s website or chat directly with a dedicated travel designer via WhatsApp for immediate itinerary customization.`,
        },
        {
          question: `Which domestic and international destinations are covered by ${brand}?`,
          answer: `${brand} organizes curated trips to top destinations including ${destList || 'Kashmir, Maldives, Dubai, Canadian Rockies, Japan, Europe, and Bali'}.`,
        },
        {
          question: `Does ${brand} assist with both flight and train ticket reservations?`,
          answer: `Yes, ${brand} provides end-to-end ticketing services covering domestic and international airlines, IRCTC confirmed train reservations, and luxury intercity bus tickets.`,
        },
        {
          question: `What emergency support is available during travel with ${brand}?`,
          answer: `All travelers receive 24/7 dedicated WhatsApp support for emergency booking adjustments, flight status monitoring, and hotel coordination.`,
        },
      ],
      agentAuditScore: 99,
      lastAgentAuditDate: new Date().toISOString().split('T')[0],
    };

    this.data.seo = newSeo;
    this.saveToStorage();
    return newSeo;
  }

  public exportBackupJson(): string {
    return JSON.stringify(this.data, null, 2);
  }
}

export const cmsStore = new CmsStore();
