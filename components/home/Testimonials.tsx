import { testimonials } from '@/data/testimonials'
import SectionHeading from '@/components/ui/SectionHeading'

export default function Testimonials() {
  return (
    <section className="py-14 sm:py-20 md:py-28 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="What people say" title="A few words from people I've worked with." />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {testimonials.slice(0, 3).map((t) => (
            <figure
              key={t.company}
              className="p-5 sm:p-7 rounded-2xl bg-white border border-slate-200/80 shadow-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-full bg-blue-50 text-accent font-heading font-bold text-xs flex items-center justify-center border border-blue-100">
                    {t.avatarText}
                  </div>
                  <div>
                    <div className="text-sm font-heading font-bold text-text-primary">{t.role}</div>
                    <div className="text-xs text-text-subtle font-medium">{t.company}</div>
                  </div>
                </div>
                <blockquote className="text-sm text-text-muted leading-relaxed italic">
                  "{t.quote}"
                </blockquote>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-semibold text-accent">{t.highlight}</span>
                <span className="font-mono text-text-subtle">{t.metric}</span>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
