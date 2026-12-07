import Link from 'next/link'
import BookingButton from '@/components/ui/BookingButton'

export default function FinalCTA() {
  return (
    <section className="py-12 sm:py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-10 md:p-14 rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 shadow-card">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-text-primary leading-tight mb-3">
              Ready to scale your paid media profitably?
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-text-muted leading-relaxed mb-6 sm:mb-8">
              Hiring Arunkumar Sathishkumar for a senior full-time leadership role, engaging on a monthly growth retainer, or booking a 7-day account diagnostic — I read and respond to every message personally.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <BookingButton label="Book a 30-minute discovery call" className="w-full sm:w-auto" />
              <a
                href="mailto:skarunkumar460@gmail.com"
                className="w-full sm:w-auto text-center px-6 py-3 rounded-full bg-slate-50 border border-slate-200 hover:border-accent hover:text-accent text-xs sm:text-sm font-semibold text-text-primary shadow-sm transition-all"
              >
                skarunkumar460@gmail.com
              </a>
            </div>
            <div className="pt-6 mt-6 sm:pt-8 sm:mt-8 border-t border-slate-100">
              <Link href="/audit" className="text-xs sm:text-sm font-semibold text-accent hover:text-accent-dark transition-colors inline-flex items-center gap-1.5">
                <span>Or start with a free 15-minute account review</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
