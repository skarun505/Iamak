import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { servicesData } from '@/data/services'
import SectionHeading from '@/components/ui/SectionHeading'

export default function ServicesSnapshot() {
  return (
    <section className="py-14 sm:py-20 md:py-28 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
          <SectionHeading eyebrow="Services" title="What you'd actually be hiring me for." className="mb-0" />
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-accent hover:text-accent-dark transition-colors shrink-0 pb-1"
          >
            <span>All services &amp; packages</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {servicesData.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group p-5 sm:p-7 rounded-2xl bg-white border border-slate-200/80 hover:border-blue-300 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span className="text-xs font-mono font-semibold text-accent bg-blue-50 px-2.5 py-1 rounded-full">
                    {service.priceStarting}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    {service.badge}
                  </span>
                </div>
                <h3 className="text-lg font-heading font-bold text-text-primary group-hover:text-accent transition-colors mb-2">
                  {service.title}
                </h3>
                <p className="text-xs text-text-muted leading-relaxed line-clamp-3">
                  {service.description}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-accent group-hover:text-accent-dark">
                <span>View deliverables</span>
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
