import Link from 'next/link'
import SectionHeading from '@/components/ui/SectionHeading'
import { ArrowRight } from 'lucide-react'

const CAPABILITIES = [
  {
    tag: 'Google Search & PMax Specialist',
    title: 'Search architecture that only pays for high-intent buyers',
    detail:
      'Granular Single-Theme Ad Groups (STAG), 400+ negative keyword matrices maintained weekly, and value-based smart bidding that cuts 20-35% of wasted ad spend across Bengaluru, Hyderabad, and Delhi NCR accounts.',
    stat: '-57%',
    statLabel: 'Average CPL reduction',
    href: '/services/google-ads-consultant',
  },
  {
    tag: 'Meta Ads & Creative Testing',
    title: 'Creative hooks that keep CAC low long after week two',
    detail:
      'Advantage+ Shopping (ASC), dynamic product ads (DPA), and a weekly creative testing rhythm across D2C, education, and luxury real estate so ad fatigue never kills your ROAS.',
    stat: '6.2x',
    statLabel: 'Peak season ROAS achieved',
    href: '/services/meta-ads-consultant',
  },
  {
    tag: 'Speed-To-Lead & WhatsApp CRO',
    title: 'High-intent leads contacted in under 2 minutes, not 48 hours',
    detail:
      'Mobile-first 2-step qualification funnels, automated WhatsApp Cloud API routing (AiSensy/Wati), and real-time CRM syncing with LeadSquared, HubSpot, and Zoho so hot enquiries convert instantly.',
    stat: '2.4x',
    statLabel: 'Higher lead-to-close rate',
    href: '/services/lead-generation-expert',
  },
  {
    tag: 'Server-Side Analytics & CAPI',
    title: 'First-party tracking that survives iOS 14.5+ and privacy walls',
    detail:
      'First-party Server-Side Google Tag Manager (sGTM) and Meta Conversions API (CAPI) with custom domain routing and offline CRM conversion imports for 100% verified ROAS measurement.',
    stat: '100%',
    statLabel: 'Attributed conversion visibility',
    href: '/services/marketing-automation',
  },
]

export default function WhatIDo() {
  return (
    <section className="py-14 sm:py-20 md:py-28 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
          <SectionHeading
            eyebrow="What I do"
            title="Four things I actually spend my time on."
            subtitle="Not a list of platforms I know. The parts of the job that decide whether a campaign makes money or just makes noise."
            className="mb-0"
          />
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-accent hover:text-accent-dark transition-colors shrink-0 pb-1 group"
          >
            <span>All services &amp; pricing</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.title}
              className="p-5 sm:p-7 md:p-8 rounded-2xl bg-white border border-slate-200/80 hover:border-blue-300 transition-all duration-300 flex flex-col justify-between shadow-card hover:shadow-card-hover"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold tracking-normal bg-blue-50 text-accent">
                    {cap.tag}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl md:text-2xl font-heading font-bold text-text-primary mb-2 sm:mb-3 leading-snug">
                  {cap.title}
                </h3>
                <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                  {cap.detail}
                </p>
              </div>

              <div className="mt-6 pt-4 sm:mt-8 sm:pt-6 border-t border-slate-100 flex items-center justify-between gap-2">
                <div>
                  <div className="text-xl sm:text-2xl font-heading font-bold text-accent">
                    {cap.stat}
                  </div>
                  <div className="text-[11px] sm:text-xs text-text-subtle mt-0.5 font-medium">
                    {cap.statLabel}
                  </div>
                </div>

                <Link
                  href={cap.href}
                  className="text-xs font-semibold text-text-muted hover:text-accent transition-colors flex items-center gap-1.5 group bg-slate-50 hover:bg-blue-50 px-3 py-1.5 rounded-full shrink-0"
                >
                  <span>Learn more</span>
                  <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
