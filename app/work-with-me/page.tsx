import type { Metadata } from 'next'
import Link from 'next/link'
import BookingButton from '@/components/ui/BookingButton'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Work With Arunkumar Sathishkumar | Freelance Performance Marketer & Consultant',
  description:
    'Hire Arunkumar Sathishkumar as a freelance performance marketing consultant or agency partner. Google Ads, Meta Ads, and full-funnel CRO across Bengaluru, Hyderabad, Delhi NCR, Gurugram, Chennai, and Mumbai.',
  alternates: {
    canonical: 'https://arunkumars.in/work-with-me',
  },
  keywords: [
    'Arunkumar Sathishkumar',
    'Arunkumar S',
    'Arunkumar',
    'Arun',
    'performance marketer',
    'digital marketer',
    'freelance performance marketer India',
    'freelance digital marketer',
    'Google Ads consultant Hyderabad',
    'Meta Ads specialist Delhi NCR',
    'freelance performance marketer Chennai Tamil Nadu',
    'paid media consultant Mumbai',
  ],
}

const workModes = [
  {
    title: 'Project sprint',
    price: 'From ₹15,000',
    desc: 'A full account restructure — search architecture, negative keywords, landing page CRO, and server-side tracking, live within a week.',
    idealFor: 'Startups launching paid acquisition, or accounts that need an urgent fix.',
  },
  {
    title: 'Monthly retainer',
    price: 'From ₹25,000 / month',
    desc: 'Ongoing management across search and social with weekly reviews and a live dashboard, not a monthly PDF.',
    idealFor: 'D2C, education, and real estate brands spending ₹1L–₹15L+ a month.',
  },
  {
    title: 'Agency white-label',
    price: 'Custom',
    desc: 'I run the media buying behind the scenes under your agency\'s name — you keep the client relationship.',
    idealFor: 'Creative and web agencies who want to offer paid media without hiring for it.',
  },
]

const whoIWorkWith = [
  {
    title: 'Startups running their first paid campaigns',
    desc: 'Clean CAC targets and conversion tracking before you burn seed money on broad keywords.',
  },
  {
    title: 'D2C brands chasing better ROAS',
    desc: 'Faster creative testing and catalog structure built for festive-season spikes.',
  },
  {
    title: 'Education & real estate lead engines',
    desc: 'Multi-step qualification forms and fast WhatsApp routing that actually gets picked up.',
  },
  {
    title: 'International brands entering India or the UAE',
    desc: 'Localized creative, geo-targeting, and payment flows for the market you\'re new to.',
  },
]

const processSteps = [
  { step: '01', title: 'A free 30-minute call', desc: 'We look at your current accounts, the bottlenecks, and what "better" would actually mean in 90 days.' },
  { step: '02', title: 'A proposal within 48 hours', desc: 'Specific campaign structure, budget allocation, and what to expect by when.' },
  { step: '03', title: 'Build week', desc: 'Keywords, negatives, creative, tracking, and WhatsApp routing all get set up.' },
  { step: '04', title: 'Launch', desc: 'Campaigns go live with daily monitoring while the early signal comes in.' },
  { step: '05', title: 'Weekly sprints', desc: 'Short syncs, a live dashboard, and budget that moves toward what\'s working.' },
]

export default function WorkWithMePage() {
  return (
    <div className="pt-28 pb-16 sm:pt-36 sm:pb-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-14 sm:space-y-24">
      <div className="max-w-2xl border-b border-border pb-16">
        <h1 className="text-4xl sm:text-5xl font-heading text-text-primary leading-tight mb-5">
          A few ways to work together.
        </h1>
        <p className="text-base text-text-muted leading-relaxed">
          Project sprints, monthly retainers, or white-label support for an agency. Clear
          scope, no lock-in contracts.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {workModes.map((mode) => (
          <div key={mode.title} className="border-t border-border pt-5 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-heading text-text-primary mb-1">{mode.title}</h3>
              <div className="text-sm font-mono text-accent mb-4">{mode.price}</div>
              <p className="text-sm text-text-muted leading-relaxed mb-4">{mode.desc}</p>
              <p className="text-xs text-text-subtle leading-relaxed mb-6">
                Best for: {mode.idealFor}
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-sm text-text-primary border-b border-accent hover:border-text-primary transition-colors w-fit"
            >
              <span>Ask about this</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        ))}
      </div>

      <div className="space-y-8">
        <h2 className="text-2xl font-heading text-text-primary">Who this works best for</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
          {whoIWorkWith.map((item) => (
            <div key={item.title}>
              <h3 className="text-base font-heading text-text-primary mb-1.5">{item.title}</h3>
              <p className="text-sm text-text-muted leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        <h2 className="text-2xl font-heading text-text-primary">What happens after you reach out</h2>
        <div className="space-y-6">
          {processSteps.map((step) => (
            <div key={step.step} className="flex items-baseline gap-5 border-t border-border-subtle pt-4">
              <span className="font-mono text-sm text-text-subtle shrink-0">{step.step}</span>
              <div>
                <h3 className="text-base font-heading text-text-primary mb-1">{step.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-border pt-10">
        <h3 className="text-2xl font-heading text-text-primary mb-3">Let's see if it's a fit.</h3>
        <p className="text-sm text-text-muted mb-6 max-w-md leading-relaxed">
          A free 30-minute call to look at your channels and figure out the right setup.
        </p>
        <BookingButton label="Book a discovery call" />
      </div>
    </div>
  )
}
