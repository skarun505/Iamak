import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FloatingAvailabilityDock from '@/components/ui/FloatingAvailabilityDock'
import AnalyticsScripts from '@/components/analytics/AnalyticsScripts'
import { Analytics } from '@vercel/analytics/next'

export const metadata: Metadata = {
  metadataBase: new URL('https://arunkumars.in'),
  title: {
    default: 'Arunkumar Sathishkumar | Senior Paid Media Executive & Performance Marketing Specialist',
    template: '%s | Arunkumar Sathishkumar',
  },
  description:
    'Senior Paid Media Executive Arunkumar Sathishkumar with 5+ years experience managing ₹10.4Cr+ ($1.25M+) across 56+ brands in 22+ industries across Bengaluru, Hyderabad, Delhi NCR, Gurugram, Chennai, Mumbai, and UAE.',
  keywords: [
    'Arunkumar Sathishkumar',
    'Arunkumar S',
    'Arunkumar',
    'Arun',
    'Arun Kumar',
    'performance marketer',
    'digital marketer',
    'performance marketing',
    'digital marketing',
    'performance marketing specialist',
    'digital marketing consultant',
    'paid media executive',
    'growth marketer',
    'freelance performance marketer',
    'freelance digital marketer',
    'Google Ads consultant',
    'Meta Ads specialist',
    'Google Ads expert',
    'Facebook Ads expert',
    'Google Ads consultant Bangalore',
    'Google Ads consultant Hyderabad',
    'Meta Ads specialist Delhi NCR',
    'performance marketing consultant Gurugram',
    'performance marketing expert Chennai Tamil Nadu',
    'paid media specialist Mumbai',
    'senior paid media executive portfolio',
    'hire performance marketer India',
    'lead generation expert India',
    'e-commerce growth consultant India',
    'stop wasting ad spend audit',
    'UAE Dubai paid media consultant',
  ],
  authors: [{ name: 'Arunkumar Sathishkumar', url: 'https://arunkumars.in' }],
  creator: 'Arunkumar Sathishkumar',
  publisher: 'Arunkumar Sathishkumar',
  alternates: {
    canonical: 'https://arunkumars.in',
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://arunkumars.in',
    siteName: 'Arunkumar Sathishkumar — Performance Marketing Expert',
    title: 'Arunkumar Sathishkumar | Senior Paid Media & Performance Marketing Specialist',
    description: '5+ years experience · ₹10.4Cr+ managed · 56+ brands · 22+ industries · Google Ads, Meta Ads & Server-Side CRO across Bengaluru, Hyderabad, Delhi NCR, Gurugram, Chennai & Mumbai.',
    images: [
      {
        url: '/og-image.png',
        width: 1145,
        height: 1374,
        alt: 'Arunkumar Sathishkumar — Performance Marketing Case Studies',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arunkumar Sathishkumar | Senior Paid Media Executive',
    description: '5+ years experience · ₹10.4Cr+ ad spend · 56+ brands · 22+ industries · Bengaluru, Hyderabad, Delhi NCR, Gurugram, Chennai, Mumbai & UAE.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico' },
    ],
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Geographic & Regional Meta Tags for GEO Ranking */}
        <meta name="geo.region" content="IN-KA; IN-TS; IN-DL; IN-HR; IN-TN; IN-MH" />
        <meta name="geo.placename" content="Bengaluru, Hyderabad, New Delhi, Gurugram, Chennai, Mumbai" />
        <meta name="geo.position" content="12.9716;77.5946" />
        <meta name="ICBM" content="12.9716, 77.5946" />

        {/* Emerging LLM Standards Link */}
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="LLM Knowledge Profile" />

        {/* Schema.org Interconnected Entity Graph (AEO & SEO) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Person',
                  '@id': 'https://arunkumars.in/#person',
                  name: 'Arunkumar Sathishkumar',
                  alternateName: [
                    'Arunkumar S',
                    'Arunkumar',
                    'Arun',
                    'Arun Kumar',
                    'Performance Marketer',
                    'Digital Marketer',
                    'Arunkumar Performance Marketing',
                    'Arunkumar Google Ads',
                  ],
                  givenName: 'Arunkumar',
                  jobTitle: 'Assistant Manager – Marketing & Senior Paid Media Specialist',
                  worksFor: {
                    '@type': 'Organization',
                    name: 'UNext Learning Pvt Ltd (Manipal Group)',
                  },
                  description:
                    'Assistant Manager – Marketing at UNext Learning (Manipal Group) with 5+ years experience managing ₹5 CR+ monthly ad budgets across Google Ads, Meta Ads, and full-funnel CRO.',
                  url: 'https://arunkumars.in',
                  image: 'https://arunkumars.in/images/arun.jpg',
                  email: 'skarunkumar460@gmail.com',
                  telephone: '+916380640087',
                  sameAs: [
                    'https://www.linkedin.com/in/arunkumar-s-performance-marketing',
                    'https://github.com/skarun505',
                  ],
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Bengaluru',
                    addressRegion: 'Karnataka',
                    addressCountry: 'IN',
                  },
                  hasOccupation: [
                    { '@type': 'Occupation', name: 'Performance Marketer' },
                    { '@type': 'Occupation', name: 'Digital Marketer' },
                    { '@type': 'Occupation', name: 'Paid Media Specialist' },
                  ],
                  knowsAbout: [
                    'Performance Marketing',
                    'Digital Marketing',
                    'Google Search Ads',
                    'Performance Max',
                    'Meta Ads',
                    'Conversion Rate Optimization',
                    'Lead Generation Systems',
                    'Google Analytics 4',
                    'Meta Conversions API',
                    'Server-Side GTM',
                    'LeadSquared CRM',
                    'WhatsApp Business Automation',
                  ],
                },
                {
                  '@type': 'ProfessionalService',
                  '@id': 'https://arunkumars.in/#business',
                  name: 'Arunkumar Sathishkumar — Performance Marketing & Growth Consulting',
                  alternateName: ['Arunkumar S Consulting', 'Arunkumar Digital Marketing'],
                  url: 'https://arunkumars.in',
                  image: 'https://arunkumars.in/og-image.png',
                  priceRange: '₹₹₹',
                  telephone: '+916380640087',
                  email: 'skarunkumar460@gmail.com',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Bengaluru',
                    addressRegion: 'Karnataka',
                    postalCode: '560001',
                    addressCountry: 'IN',
                  },
                  geo: {
                    '@type': 'GeoCoordinates',
                    latitude: 12.9716,
                    longitude: 77.5946,
                  },
                  areaServed: [
                    { '@type': 'City', name: 'Bengaluru' },
                    { '@type': 'City', name: 'Hyderabad' },
                    { '@type': 'City', name: 'Delhi NCR' },
                    { '@type': 'City', name: 'Gurugram' },
                    { '@type': 'City', name: 'Chennai' },
                    { '@type': 'City', name: 'Mumbai' },
                    { '@type': 'State', name: 'Karnataka' },
                    { '@type': 'State', name: 'Tamil Nadu' },
                    { '@type': 'State', name: 'Telangana' },
                    { '@type': 'State', name: 'Delhi' },
                    { '@type': 'State', name: 'Haryana' },
                    { '@type': 'State', name: 'Maharashtra' },
                    { '@type': 'Country', name: 'India' },
                    { '@type': 'Country', name: 'United Arab Emirates' },
                    { '@type': 'AdministrativeArea', name: 'Worldwide Remote' },
                  ],
                  founder: { '@id': 'https://arunkumars.in/#person' },
                },
                {
                  '@type': 'WebSite',
                  '@id': 'https://arunkumars.in/#website',
                  url: 'https://arunkumars.in',
                  name: 'Arunkumar Sathishkumar Portfolio',
                  description: 'Verified performance marketing case studies and digital marketing solutions by Arunkumar Sathishkumar.',
                  publisher: { '@id': 'https://arunkumars.in/#person' },
                  inLanguage: 'en-IN',
                },
              ],
            }),
          }}
        />
      </head>
      <body className="bg-bg text-text-primary font-sans antialiased min-h-screen flex flex-col relative selection:bg-accent/20 selection:text-accent-dark">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <FloatingAvailabilityDock />
        <AnalyticsScripts />
        <Analytics />
      </body>
    </html>
  )
}
