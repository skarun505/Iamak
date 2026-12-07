import type { Metadata } from 'next'
import Link from 'next/link'
import BookingButton from '@/components/ui/BookingButton'
import { Check, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Thank You | Arunkumar Sathishkumar',
  description: 'Your message or audit request has been received. Here are your next steps.',
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: 'https://arunkumars.in/thank-you',
  },
}

export default function ThankYouPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 max-w-lg mx-auto text-center">
      <div className="space-y-6">
        <Check size={28} className="text-accent mx-auto" />

        <h1 className="text-3xl sm:text-4xl font-heading text-text-primary">
          Got your message.
        </h1>

        <p className="text-sm sm:text-base text-text-muted leading-relaxed">
          I'll reply within a day. If you'd rather skip the back-and-forth, grab a slot on
          my calendar directly.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <BookingButton label="Book a 30-minute call" />
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-text-primary transition-colors"
          >
            <span>Or read the case studies</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="pt-6 border-t border-border-subtle text-xs text-text-subtle">
          skarunkumar460@gmail.com
        </div>
      </div>
    </div>
  )
}
