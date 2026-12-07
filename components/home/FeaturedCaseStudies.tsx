import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { caseStudies } from '@/data/caseStudies'
import SectionHeading from '@/components/ui/SectionHeading'

export default function FeaturedCaseStudies() {
  const featured = caseStudies.slice(0, 4)

  return (
    <section className="py-14 sm:py-20 md:py-28 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
          <SectionHeading
            eyebrow="Case studies"
            title="Featured client results &amp; scale."
            subtitle="Real campaign architecture, before/after economics, and verified outcomes."
            className="mb-0"
          />
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-accent hover:text-accent-dark transition-colors shrink-0 pb-1 group"
          >
            <span>All 10 case studies & frameworks</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
          {featured.map((cs) => (
            <Link
              key={cs.slug}
              href={`/case-studies/${cs.slug}`}
              className="group relative p-5 sm:p-7 md:p-8 rounded-2xl bg-white border border-slate-200/80 hover:border-blue-300 transition-all duration-300 flex flex-col justify-between shadow-card hover:shadow-card-hover"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-heading font-bold text-text-primary group-hover:text-accent transition-colors">
                      {cs.brand}
                    </h3>
                    <div className="text-xs font-medium text-text-subtle mt-0.5">
                      {cs.subtitle || cs.industry}
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-blue-50 text-accent shrink-0">
                    {cs.industry}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-text-muted leading-relaxed mt-3 sm:mt-4 line-clamp-3">
                  {cs.challenge}
                </p>
              </div>

              <div className="mt-6 pt-4 sm:mt-8 sm:pt-6 border-t border-slate-100 flex items-center justify-between gap-3 sm:gap-4">
                <div className="grid grid-cols-2 gap-4 sm:gap-6 flex-1">
                  {cs.kpis.slice(0, 2).map((kpi, idx) => (
                    <div key={idx}>
                      <div className="text-lg sm:text-xl font-heading font-bold text-accent">
                        {kpi.change}
                      </div>
                      <div className="text-[11px] sm:text-xs text-text-subtle leading-tight mt-0.5">
                        {kpi.metric}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-2 sm:p-2.5 rounded-full bg-slate-50 group-hover:bg-accent group-hover:text-white text-text-muted transition-all shrink-0">
                  <ArrowUpRight size={15} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
