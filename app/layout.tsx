import type { Metadata, Viewport } from 'next';
import { Caveat, Jost, Open_Sans, Poppins } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { site } from '@/lib/site';
import './globals.css';

const jost = Jost({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-jost', display: 'swap' });
const poppins = Poppins({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--font-poppins', display: 'swap' });
const openSans = Open_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-open-sans', display: 'swap' });
const caveat = Caveat({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-caveat', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://excelconstruction.in'),
  title: {
    default: 'Excel Constructions, Pune | Interior Design Since 1976',
    template: '%s | Excel Constructions & Interior Designers',
  },
  description:
    'Excel Constructions & Interior Designers, Pune. Turnkey construction, renovation, furniture, false ceiling and Vastu Shastra since 1976.',
  keywords: [
    'interior designers in Pune',
    'Excel Constructions',
    'turnkey construction Pune',
    'flat renovation Pune',
    'modular kitchen Pune',
    'false ceiling Pune',
    'Vastu Shastra Pune',
    'Sadashiv Peth interior designer',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: site.fullName,
    title: 'Excel Constructions, Pune | Interior Design Since 1976',
    description:
      'Turnkey construction, renovation and interior design in Pune since 1976. 500+ interiors and 21 redevelopment projects completed.',
    url: '/',
    images: [{ url: '/images/hero.webp', width: 1620, height: 1080, alt: 'Living room interior by Excel Constructions, Pune' }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#231E20',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': 'https://excelconstruction.in/#business',
  name: site.fullName,
  url: site.websiteUrl,
  telephone: '+91-80879-92308',
  email: site.email,
  image: 'https://excelconstruction.in/images/hero.webp',
  logo: 'https://excelconstruction.in/images/excel-logo.png',
  description: site.description,
  foundingDate: '1976',
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1995, Madiwale Colony, Sadashiv Peth, Near Acharya Atre Sabhagruh',
    addressLocality: 'Pune',
    addressRegion: 'Maharashtra',
    postalCode: '411030',
    addressCountry: 'IN',
  },
  areaServed: { '@type': 'City', name: 'Pune' },
  sameAs: [site.instagram, site.youtube],
  knowsAbout: [
    'Turnkey construction and interior design',
    'Bungalow and flat renovation',
    'Civil works',
    'Furniture works',
    'False ceiling',
    'Modular kitchen trolleys',
    'Vastu Shastra',
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${jost.variable} ${poppins.variable} ${openSans.variable} ${caveat.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
