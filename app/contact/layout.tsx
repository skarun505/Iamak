import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Arunkumar Sathishkumar | Hire Performance Marketer & Consultant',
  description:
    'Get in touch with Arunkumar Sathishkumar for full-time paid media roles, monthly consulting retainers, or a free 15-minute diagnostic. Serving Bengaluru, Hyderabad, Delhi NCR, Gurugram, Chennai, and Mumbai.',
  alternates: {
    canonical: 'https://arunkumars.in/contact',
  },
  keywords: [
    'Arunkumar Sathishkumar',
    'Arunkumar S',
    'Arunkumar',
    'Arun',
    'performance marketer',
    'digital marketer',
    'contact Arunkumar Sathishkumar',
    'hire Arunkumar Sathishkumar',
    'hire Google Ads consultant Hyderabad',
    'hire performance marketer Delhi NCR',
    'hire paid media specialist Chennai Tamil Nadu',
    'book performance marketing audit',
  ],
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
