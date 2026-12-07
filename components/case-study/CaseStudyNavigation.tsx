import Link from 'next/link'
import { caseStudies } from '@/data/caseStudies'
import { ArrowLeft, ArrowRight } from 'lucide-react'

interface CaseStudyNavigationProps {
  currentSlug: string
}

export default function CaseStudyNavigation({ currentSlug }: CaseStudyNavigationProps) {
  const currentIndex = caseStudies.findIndex((cs) => cs.slug === currentSlug)
  const prevCase = currentIndex > 0 ? caseStudies[currentIndex - 1] : caseStudies[caseStudies.length - 1]
  const nextCase = currentIndex < caseStudies.length - 1 ? caseStudies[currentIndex + 1] : caseStudies[0]

  return (
    <div className="pt-10 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Link
        href={`/case-studies/${prevCase.slug}`}
        className="group p-5 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 shadow-card flex items-center gap-4 transition-all"
      >
        <div className="p-2.5 rounded-full bg-blue-50 group-hover:bg-accent group-hover:text-white transition-colors shrink-0">
          <ArrowLeft size={16} className="text-accent group-hover:text-white transition-colors" />
        </div>
        <div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-text-subtle font-semibold">Previous Case Study</div>
          <div className="text-sm font-heading font-bold text-text-primary group-hover:text-accent transition-colors">
            {prevCase.brand}
          </div>
        </div>
      </Link>

      <Link
        href={`/case-studies/${nextCase.slug}`}
        className="group p-5 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 shadow-card flex items-center justify-between gap-4 transition-all text-right"
      >
        <div className="flex-1">
          <div className="text-[11px] font-mono uppercase tracking-wider text-text-subtle font-semibold">Next Case Study</div>
          <div className="text-sm font-heading font-bold text-text-primary group-hover:text-accent transition-colors">
            {nextCase.brand}
          </div>
        </div>
        <div className="p-2.5 rounded-full bg-blue-50 group-hover:bg-accent group-hover:text-white transition-colors shrink-0">
          <ArrowRight size={16} className="text-accent group-hover:text-white transition-colors" />
        </div>
      </Link>
    </div>
  )
}
