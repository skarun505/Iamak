import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import BookingButton from '@/components/ui/BookingButton'
import StatStrip from '@/components/ui/StatStrip'
import { Download, Mail } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Hire Arunkumar Sathishkumar | Senior Paid Media Executive & Performance Marketer',
  description:
    'Senior Performance Marketing professional: Arunkumar Sathishkumar — 5+ years experience, ₹10.4Cr+ ad spend managed, 56+ brands across 22+ industries. Available for full-time leadership roles in Bengaluru, Hyderabad, Delhi NCR, Chennai, Mumbai, or Remote.',
  alternates: {
    canonical: 'https://arunkumars.in/hire-me',
  },
  keywords: [
    'Arunkumar Sathishkumar',
    'Arunkumar S',
    'Arunkumar',
    'Arun',
    'performance marketer',
    'digital marketer',
    'hire Arunkumar Sathishkumar',
    'hire paid media manager Bangalore',
    'Google Ads specialist Hyderabad',
    'performance marketing lead Delhi NCR',
    'growth marketing manager Gurugram',
    'paid media lead Chennai Tamil Nadu',
  ],
}

import { workExperienceData } from '@/data/workExperience'

const roleFits = [
  {
    title: 'Senior Paid Media Executive / Specialist',
    desc: 'Owning Google Search, PMax, Meta Advantage+, and YouTube acquisition end to end, with deep negative keyword governance and server-side tracking.',
  },
  {
    title: 'Assistant Manager / Performance Marketing Lead',
    desc: 'Multi-crore budget allocation, CRM lead lifecycle scoring in LeadSquared, CAC:LTV modeling, and team mentorship.',
  },
  {
    title: 'Growth Marketing Lead (EdTech / D2C / Real Estate)',
    desc: 'Full-funnel acquisition from scratch — qualification funnels, sub-2-minute WhatsApp routing, and inside-sales feedback loops.',
  },
  {
    title: 'Head of Performance (Agency / Multi-Brand)',
    desc: 'Running high-budget client portfolios, standardizing SOPs, automated reporting dashboards, and driving ROAS retention.',
  },
]

export default function HireMePage() {
  return (
    <div className="pt-28 pb-16 sm:pt-36 sm:pb-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-14 sm:space-y-24">
      <div className="border-b border-border pb-16">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative w-14 h-14 rounded-full overflow-hidden bg-surface shrink-0">
            <Image
              src="/images/arunkumar.png"
              alt="Arunkumar Sathishkumar"
              width={56}
              height={56}
              className="w-full h-full object-cover"
              priority
            />
          </div>
          <div className="text-sm text-text-muted">
            Bengaluru · Immediate / negotiable notice period
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl font-heading text-text-primary leading-tight mb-5">
          Looking for a paid media lead who owns the whole funnel?
        </h1>

        <p className="text-base sm:text-lg text-text-muted leading-relaxed mb-8 max-w-2xl">
          I don't just manage ad accounts. I build the search structure, the creative testing
          rhythm, the server-side tracking, and the lead follow-up system underneath them —
          the parts that decide whether a campaign actually holds up.
        </p>

        <div className="flex flex-wrap items-center gap-5 mb-10">
          <BookingButton label="Book a 30-minute intro call" />
          <a
            href="mailto:skarunkumar460@gmail.com?subject=Full-time%20role%20discussion"
            className="inline-flex items-center gap-2 text-sm text-text-primary border-b border-accent hover:border-text-primary transition-colors"
          >
            <Mail size={14} />
            <span>skarunkumar460@gmail.com</span>
          </a>
          <Link
            href="/resume"
            className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors"
          >
            <Download size={14} />
            <span>View / Print Résumé (PDF)</span>
          </Link>
        </div>

        <StatStrip ids={['spend', 'brands', 'countries', 'industries']} />
      </div>

      <div className="space-y-8">
        <h2 className="text-2xl font-heading text-text-primary">Roles I'm a good fit for</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
          {roleFits.map((role) => (
            <div key={role.title}>
              <h3 className="text-base font-heading text-text-primary mb-1.5">{role.title}</h3>
              <p className="text-sm text-text-muted leading-relaxed">{role.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary mb-2">
            Work Experience &amp; Proven Track Record
          </h2>
          <p className="text-sm text-text-muted">
            Hands-on performance ownership across multi-crore enterprise budgets, agency brand verticals, and high-growth education &amp; real estate startups.
          </p>
        </div>

        <div className="space-y-6">
          {workExperienceData.map((item) => (
            <div
              key={item.company + item.period}
              className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-card hover:shadow-card-hover transition-all"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3 mb-4 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <h3 className="text-lg sm:text-xl font-heading font-bold text-text-primary">
                      {item.role}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-accent">
                      {item.employmentType}
                    </span>
                    {item.workModel && (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-text-muted">
                        {item.workModel}
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-medium text-text-muted">
                    <span className="text-text-primary font-semibold">{item.company}</span>
                    {item.parentCompany && (
                      <span className="text-text-subtle"> ({item.parentCompany})</span>
                    )}
                    {' · '}
                    <span>{item.location}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col sm:items-baseline lg:items-end gap-2">
                  <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-text-subtle">
                    {item.period}
                  </span>
                  {item.budgetManaged && (
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200/60">
                      💰 {item.budgetManaged}
                    </span>
                  )}
                </div>
              </div>

              <ul className="space-y-2.5 pl-1">
                {item.highlights.map((h, i) => (
                  <li key={i} className="text-xs sm:text-sm text-text-muted leading-relaxed flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
