import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Performance Marketing Case Studies | Arunkumar Sathishkumar',
  description:
    'Explore 8 verified paid media case studies by Arunkumar Sathishkumar across Higher Education, Real Estate, Luxury Retail, QSR, Consumer Tech, and UAE Automotive. Verified ROI and CPA reductions.',
  alternates: {
    canonical: 'https://arunkumars.in/case-studies',
  },
  keywords: [
    'Arunkumar Sathishkumar',
    'Arunkumar S',
    'Arunkumar',
    'Arun',
    'performance marketer',
    'digital marketer',
    'Arunkumar case studies',
    'performance marketing case studies India',
    'Google Ads case studies Hyderabad Bangalore Delhi',
    'Meta Ads lead generation case study Chennai',
    'real estate paid media case study India',
  ],
}

export default function CaseStudiesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
