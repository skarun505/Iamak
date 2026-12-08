import type { Metadata } from 'next'
import Link from 'next/link'
import { workExperienceData } from '@/data/workExperience'
import PrintResumeButton from '@/components/ui/PrintResumeButton'
import { Mail, Phone, MapPin, Globe, ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Résumé | Arunkumar Sathishkumar — Performance Marketing Lead',
  description:
    'Printable résumé of Arunkumar Sathishkumar — Assistant Manager Marketing & Senior Paid Media Executive with 5+ years managing ₹10.4Cr+ across 56+ brands.',
  alternates: {
    canonical: 'https://arunkumars.in/resume',
  },
}

const coreSkills = [
  'Google Search & PMax',
  'Meta Advantage+ & Lead Ads',
  'YouTube & Demand Gen',
  'Server-Side GTM & Meta CAPI',
  'LeadSquared CRM & Lead Scoring',
  'WhatsApp Business API Routing',
  'GA4 & Offline Conversion Import',
  'Landing Page CRO & A/B Testing',
  'CAC:LTV & Budget Modeling',
]

export default function ResumePage() {
  return (
    <div className="pt-28 pb-16 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 print:hidden">
        <Link
          href="/hire-me"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-text-muted hover:text-accent transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Hire Me</span>
        </Link>
        <PrintResumeButton />
      </div>

      <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm space-y-8 print:border-0 print:shadow-none print:p-0">
        {/* Header */}
        <header className="border-b border-slate-200 pb-6 space-y-3">
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-text-primary">
            Arunkumar Sathishkumar
          </h1>
          <p className="text-base font-medium text-accent">
            Senior Paid Media Executive &amp; Performance Marketing Lead
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-text-muted pt-1">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} /> Bengaluru, India
            </span>
            <a href="tel:+916380640087" className="inline-flex items-center gap-1.5 hover:text-accent">
              <Phone size={13} /> +91 63806 40087
            </a>
            <a href="mailto:skarunkumar460@gmail.com" className="inline-flex items-center gap-1.5 hover:text-accent">
              <Mail size={13} /> skarunkumar460@gmail.com
            </a>
            <a href="https://arunkumars.in" className="inline-flex items-center gap-1.5 hover:text-accent">
              <Globe size={13} /> arunkumars.in
            </a>
          </div>
        </header>

        {/* Summary */}
        <section className="space-y-2">
          <h2 className="text-xs font-mono uppercase tracking-wider text-text-subtle font-semibold">
            Executive Summary
          </h2>
          <p className="text-sm text-text-muted leading-relaxed">
            Performance marketing leader with 5+ years of hands-on experience managing ₹10.4Cr+ ($1.25M+)
            in paid media across 56+ brands in 22+ industries (EdTech, Real Estate, D2C/E-Commerce, QSR,
            and B2B) across India and the UAE. Specializes in full-funnel Google &amp; Meta architecture,
            server-side conversion tracking, CRM lead lifecycle automation, and rapid CPL/CAC optimization.
          </p>
        </section>

        {/* Core Skills */}
        <section className="space-y-3">
          <h2 className="text-xs font-mono uppercase tracking-wider text-text-subtle font-semibold">
            Core Competencies
          </h2>
          <div className="flex flex-wrap gap-2">
            {coreSkills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-xs text-text-primary font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="space-y-6">
          <h2 className="text-xs font-mono uppercase tracking-wider text-text-subtle font-semibold">
            Work Experience
          </h2>
          <div className="space-y-6">
            {workExperienceData.map((exp) => (
              <div key={`${exp.company}-${exp.period}`} className="border-l-2 border-slate-200 pl-4 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <div>
                    <h3 className="text-base font-heading font-bold text-text-primary">
                      {exp.role}
                    </h3>
                    <div className="text-xs sm:text-sm text-text-muted font-medium">
                      {exp.company}
                      {exp.parentCompany ? ` (${exp.parentCompany})` : ''} · {exp.location}
                    </div>
                  </div>
                  <span className="text-xs font-mono text-text-subtle shrink-0">
                    {exp.period}
                  </span>
                </div>
                {exp.budgetManaged && (
                  <div className="text-xs font-medium text-accent">
                    Budget owned: {exp.budgetManaged}
                  </div>
                )}
                <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-text-muted leading-relaxed">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  )
}
