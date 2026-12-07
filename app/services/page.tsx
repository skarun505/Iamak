import type { Metadata } from 'next'
import Link from 'next/link'
import { servicesData } from '@/data/services'
import { CheckCircle2, ArrowRight, Sparkles, ArrowUpRight, Layers, Clock, ShieldCheck } from 'lucide-react'
import BookingButton from '@/components/ui/BookingButton'

export const metadata: Metadata = {
  title: 'Services & Growth Solutions | Arunkumar Sathishkumar',
  description:
    'Full-funnel Google Search, Performance Max, and Meta Ads management, high-intent lead generation systems, and server-side tracking by Arunkumar Sathishkumar across Bengaluru, Hyderabad, Delhi NCR, Gurugram, Chennai, and Mumbai.',
  alternates: {
    canonical: 'https://arunkumars.in/services',
  },
  keywords: [
    'Arunkumar Sathishkumar',
    'Arunkumar S',
    'Arunkumar',
    'Arun',
    'performance marketer',
    'digital marketer',
    'Google Ads consultant Bangalore',
    'Google Ads consultant Hyderabad',
    'Meta Ads specialist Delhi NCR',
    'performance marketing consultant Gurugram',
    'paid media agency Chennai Tamil Nadu',
    'hire performance marketer Mumbai',
  ],
}

const engagementModels = [
  {
    step: '01',
    title: 'Full-Time Lead / Specialist',
    subtitle: 'Embedded In-House Growth',
    desc: 'Available for a senior in-house paid media or growth lead role. Full ownership of acquisition strategy, creative testing rhythm, and CRM pipeline.',
    badge: 'Immediate Availability',
  },
  {
    step: '02',
    title: 'Monthly Dedicated Retainer',
    subtitle: 'Fractional Growth Partner',
    desc: 'End-to-end management of Google Search, PMax & Meta Ads with weekly creative sprints, negative keyword mining, and live Looker Studio reporting.',
    badge: 'Retainers from ₹15K/mo',
  },
  {
    step: '03',
    title: 'Account Audit & CRO Sprint',
    subtitle: 'Rapid 7-Day Diagnostic',
    desc: 'A focused deep-dive into your accounts, conversion tracking, and landing page UX. Uncovers budget leaks with an actionable implementation roadmap.',
    badge: 'Starting at ₹5K',
  },
]

export default function ServicesPage() {
  return (
    <div className="pt-28 pb-16 sm:pt-36 sm:pb-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-16 sm:space-y-24">
      {/* Page Header */}
      <div className="max-w-3xl border-b border-slate-200 pb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-accent mb-4">
          <Sparkles size={13} />
          <span>Specialized Performance Capabilities</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-text-primary leading-tight mb-4">
          What you'd actually be hiring me for.
        </h1>
        <p className="text-base sm:text-lg text-text-muted leading-relaxed">
          From hands-on campaign execution to full-funnel tracking architecture — scoped clearly, executed with discipline, and measured on actual revenue.
        </p>

        {/* Quick Nav Anchors */}
        <div className="flex flex-wrap items-center gap-2 pt-6">
          {servicesData.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white border border-slate-200 text-text-muted hover:text-accent hover:border-blue-300 transition-all shadow-sm"
            >
              {s.title}
            </a>
          ))}
        </div>
      </div>

      {/* Services List */}
      <div className="space-y-10 sm:space-y-12">
        {servicesData.map((service) => (
          <div
            key={service.id}
            id={service.id}
            className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-card hover:shadow-card-hover transition-all duration-300 scroll-mt-28"
          >
            {/* Service Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-100">
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex items-center gap-2.5">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-blue-50 text-accent border border-blue-100">
                    {service.badge}
                  </span>
                  <span className="text-xs font-mono font-medium text-emerald-600">
                    {service.priceStarting}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary">
                  {service.title}
                </h2>
                <p className="text-xs sm:text-sm font-medium text-text-subtle">
                  {service.subtitle}
                </p>
              </div>

              <Link
                href={`/services/${service.slug}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 text-xs font-semibold text-text-primary hover:text-accent transition-all self-start sm:self-auto shrink-0"
              >
                <span>View Full Scope</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            {/* Service Body Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-start">
              {/* Left Column: Description & Deliverables */}
              <div className="lg:col-span-7 space-y-6">
                <p className="text-sm text-text-muted leading-relaxed">
                  {service.description}
                </p>

                <div>
                  <h3 className="text-xs uppercase font-mono font-semibold tracking-wider text-text-subtle mb-3">
                    Core Sprint Deliverables
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {service.deliverables.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50/70 border border-slate-100 text-xs text-text-primary leading-snug"
                      >
                        <CheckCircle2 size={15} className="text-accent shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-100 text-xs text-text-muted flex items-start gap-2.5">
                  <ShieldCheck size={16} className="text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-text-primary">Target Fit: </span>
                    {service.idealFor}
                  </div>
                </div>
              </div>

              {/* Right Column: Execution Process */}
              <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between space-y-5">
                <div>
                  <h3 className="text-xs uppercase font-mono font-semibold tracking-wider text-text-subtle mb-4 flex items-center gap-2">
                    <Clock size={13} />
                    <span>How We Execute</span>
                  </h3>
                  <div className="space-y-3.5">
                    {service.process.map((step) => (
                      <div key={step.step} className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-lg bg-white border border-slate-200 text-accent font-mono text-[11px] font-bold flex items-center justify-center shrink-0 shadow-2xs">
                          {step.step}
                        </span>
                        <div>
                          <div className="text-xs font-bold text-text-primary">{step.title}</div>
                          <div className="text-[11px] text-text-muted leading-relaxed mt-0.5">
                            {step.desc}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <Link
                    href={`/contact?service=${service.id}`}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-accent hover:bg-accent-dark text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-sm shadow-blue-500/20"
                  >
                    <span>{service.ctaText}</span>
                    <ArrowRight size={13} />
                  </Link>

                  <Link
                    href={`/services/${service.slug}`}
                    className="text-xs font-semibold text-text-subtle hover:text-accent text-center transition-colors"
                  >
                    Compare Pricing Packages →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Engagement Models Section */}
      <div className="pt-6 space-y-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary mb-2">
            Flexible ways to work together
          </h2>
          <p className="text-sm text-text-muted leading-relaxed">
            Whether you need a dedicated in-house leader or a high-velocity external partner, I adapt to your team structure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {engagementModels.map((model) => (
            <div
              key={model.title}
              className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-xl bg-blue-50 text-accent font-mono text-xs font-bold flex items-center justify-center border border-blue-100">
                    {model.step}
                  </span>
                  <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-text-subtle">
                    {model.badge}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-heading font-bold text-text-primary">
                    {model.title}
                  </h3>
                  <div className="text-xs text-accent font-medium mt-0.5">
                    {model.subtitle}
                  </div>
                </div>
                <p className="text-xs text-text-muted leading-relaxed">
                  {model.desc}
                </p>
              </div>

              <div className="pt-6 mt-4 border-t border-slate-100">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-dark transition-colors"
                >
                  <span>Explore this model</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Final Consultation Banner */}
      <div className="p-8 sm:p-12 rounded-3xl bg-slate-50 border border-slate-200/90 text-center max-w-4xl mx-auto space-y-4">
        <h3 className="text-2xl font-heading font-bold text-text-primary">
          Not sure which model fits your current stage?
        </h3>
        <p className="text-sm text-text-muted leading-relaxed max-w-xl mx-auto">
          Let's get on a 15-minute diagnostic call. I'll look at your live Google Ads or Meta Ads manager and identify three actionable fixes for free.
        </p>
        <div className="pt-2 flex justify-center">
          <BookingButton label="Book 15-Minute Account Review" />
        </div>
      </div>
    </div>
  )
}
