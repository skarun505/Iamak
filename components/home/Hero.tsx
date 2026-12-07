import Link from 'next/link'
import StatStrip from '@/components/ui/StatStrip'

export default function Hero() {
  return (
    <section className="pt-28 pb-14 sm:pt-36 sm:pb-20 md:pt-44 md:pb-28 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <div className="lg:col-span-8 space-y-6 sm:space-y-7">

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-text-primary leading-[1.15] tracking-tight">
              I turn ad spend into revenue you can actually forecast.
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-text-muted max-w-2xl leading-relaxed">
              Five years running Google and Meta accounts for 56+ brands across 22+ industries in Bengaluru, Hyderabad, Delhi NCR, Gurugram, Chennai, Mumbai, and UAE. I build the search architecture, creative testing rhythm, and CRM tracking underneath it so the numbers hold up when someone checks them.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
              <Link
                href="/case-studies"
                className="w-full sm:w-auto text-center px-6 py-3.5 rounded-full bg-accent hover:bg-accent-dark text-white text-sm font-semibold shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 transition-all"
              >
                See the case studies
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto text-center px-6 py-3.5 rounded-full bg-white border border-border hover:border-accent hover:text-accent text-sm font-semibold text-text-primary shadow-sm hover:shadow transition-all"
              >
                Get in touch
              </Link>
            </div>

            <div className="pt-4 sm:pt-6">
              <StatStrip ids={['spend', 'brands', 'industries']} />
            </div>
          </div>

          <div className="lg:col-span-4 p-5 sm:p-7 rounded-2xl bg-white border border-slate-200/80 shadow-card space-y-4 sm:space-y-5 lg:mt-4">
            <div className="text-xs uppercase font-mono font-semibold tracking-wider text-accent bg-blue-50 px-3 py-1 rounded-full w-fit">
              Currently Available
            </div>
            <ul className="space-y-3 sm:space-y-3.5 text-xs sm:text-sm text-text-muted">
              <li className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-2.5 sm:pb-3">
                <span className="font-medium text-text-subtle">Primary Hubs</span>
                <span className="text-text-primary font-semibold text-right">Bengaluru, Hyd, Delhi, Chennai, UAE</span>
              </li>
              <li className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-2.5 sm:pb-3">
                <span className="font-medium text-text-subtle">Open to</span>
                <span className="text-text-primary font-semibold">Full-time &amp; Retainers</span>
              </li>
              <li className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-2.5 sm:pb-3">
                <span className="font-medium text-text-subtle">Core focus</span>
                <span className="text-text-primary font-semibold">Search, Meta, CAPI, CRO</span>
              </li>
            </ul>
            <Link
              href="/hire-me"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-accent hover:text-accent-dark transition-colors pt-1"
            >
              <span>Looking to hire me full-time?</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
