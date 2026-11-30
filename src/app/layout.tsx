import type { Metadata } from 'next';
import { Inter, Roboto } from 'next/font/google';
import '../styles/globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const roboto = Roboto({
  weight: ['300', '400', '500', '700', '900'],
  subsets: ['latin'],
  variable: '--font-roboto',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Musafirnama | Har Safar, Aapke Naam.',
  description:
    'Licensed full-service digital travel agency offering domestic & international flights, confirmed IRCTC trains, luxury buses, hotels and personalized tour packages.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://musafirnama.example.com'),
  openGraph: {
    title: 'Musafirnama | Premium Travel Planning',
    description:
      'Flights, trains, buses, hotels and personalized holidays planned around you. Competitive rates, personalized assistance.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Musafirnama | Premium Travel Planning',
    description:
      'Flights, trains, buses, hotels and personalized holidays planned around you.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        {/* GEO & Local Geographic Meta Tags */}
        <meta name="geo.position" content="28.6315;77.2167" />
        <meta name="geo.placename" content="New Delhi, Delhi, India" />
        <meta name="geo.region" content="IN-DL" />
        <meta name="ICBM" content="28.6315, 77.2167" />
        {/* AEO AI Web Bot Directives */}
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />
      </head>
      <body
        className={`${inter.variable} ${roboto.variable} ${inter.className}`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
