import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Free Performance Marketing Resources, Checklists & Templates | Arunkumar Sathishkumar',
  description:
    'Free Google Ads audit checklists, 2-minute WhatsApp speed-to-lead SOPs, and 50+ proven ad hooks by Senior Paid Media Executive Arunkumar Sathishkumar.',
  alternates: {
    canonical: 'https://arunkumars.in/resources',
  },
  keywords: [
    'Arunkumar Sathishkumar resources',
    'Google Ads audit checklist',
    'performance marketing templates',
    'speed to lead WhatsApp SOP',
    'high converting ad hooks',
    'paid media checklists India',
  ],
  openGraph: {
    title: 'Free Performance Marketing Resources & Templates | Arunkumar Sathishkumar',
    description:
      'The exact Google Ads checklists, WhatsApp speed-to-lead SOPs, and ad hook formulas used to manage ₹10Cr+ in ad spend.',
    url: 'https://arunkumars.in/resources',
    images: ['/og-image.png'],
  },
}

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
