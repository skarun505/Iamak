import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Paid Media & Growth Engineering Insights | Arunkumar Sathishkumar',
  description:
    'Actionable frameworks and engineering guides on Google Search Ads, Performance Max, Meta Ads scaling, and server-side tracking by Arunkumar Sathishkumar.',
  alternates: {
    canonical: 'https://arunkumars.in/blog',
  },
  keywords: [
    'performance marketing blog India',
    'Google Ads guide Bangalore',
    'Meta Ads lead generation tutorial',
    'Performance Max best practices India',
  ],
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
