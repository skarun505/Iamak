import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Share Portfolio Dossier | Arunkumar Sathishkumar — Performance Marketer',
  description:
    'Share the performance marketing track record and case studies of Arunkumar Sathishkumar (5+ years, ₹10.4Cr+ managed, 56+ brands). Instant links for hiring managers and founders.',
  alternates: {
    canonical: 'https://arunkumars.in/send-portfolio',
  },
  keywords: [
    'Arunkumar Sathishkumar portfolio',
    'hire performance marketing consultant',
    'share candidate portfolio',
    'paid media executive dossier',
  ],
  openGraph: {
    title: 'Share Arunkumar Sathishkumar Portfolio Dossier',
    description:
      'Verified performance marketing case studies: 5+ years experience, ₹10.4Cr+ managed across 56+ brands in 22+ industries.',
    url: 'https://arunkumars.in/send-portfolio',
    images: ['/og-image.png'],
  },
}

export default function SendPortfolioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
