import Link from 'next/link'
import { CaseStudy } from '@/data/caseStudies'
import { ArrowLeft } from 'lucide-react'

interface CaseStudyHeroProps {
  cs: CaseStudy
}

export default function CaseStudyHero({ cs }: CaseStudyHeroProps) {
  return (
    <section className="pt-28 pb-10 sm:pt-36 sm:pb-14 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <Link
        href="/case-studies"
        className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-accent hover:text-accent-dark transition-colors mb-6"
      >
        <ArrowLeft size={14} />
        <span>All case studies</span>
      </Link>

      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-accent">
          {cs.industry}
        </span>
        <span className="text-xs font-mono text-text-subtle">
          {cs.duration} {cs.adSpendManaged && `· ${cs.adSpendManaged} spend`}
        </span>
      </div>

      <h1 className="text-2xl sm:text-4xl md:text-5xl font-heading font-bold text-text-primary leading-tight mb-4">
        {cs.brand}: {cs.tagline}
      </h1>

      <p className="text-sm sm:text-base md:text-lg text-text-muted leading-relaxed mb-6">
        {cs.subtitle} — {cs.challenge}
      </p>

      <div className="flex flex-wrap items-center gap-2 text-xs border-t border-slate-200 pt-4">
        <span className="text-text-subtle font-medium">Scope:</span>
        {cs.services.map((service) => (
          <span
            key={service}
            className="px-2.5 py-1 rounded-full bg-slate-100 text-text-primary font-medium"
          >
            {service}
          </span>
        ))}
      </div>
    </section>
  )
}
