import Link from 'next/link'
import { ArrowRight, Compass, Home, Briefcase, FileSearch, Mail } from 'lucide-react'

export const metadata = {
  title: '404 - Page Not Found | Arunkumar Sathishkumar',
  description: 'The requested page could not be found. Explore performance marketing case studies, services, and audit options.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center pt-32 pb-20 px-4 sm:px-6 max-w-2xl mx-auto text-center">
      <div className="space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-rose-50 text-rose-700 border border-rose-100">
          <Compass size={14} className="text-rose-600" />
          <span>Error 404 · Page Not Found</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-heading font-bold text-text-primary leading-tight">
          Looks like this URL took a detour.
        </h1>

        <p className="text-sm sm:text-base text-text-muted max-w-md mx-auto leading-relaxed">
          The link you followed might have moved, or the URL might have a typo. Here are the most helpful destinations:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left pt-2">
          <Link
            href="/case-studies"
            className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-sm transition-all group"
          >
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-accent flex items-center justify-center shrink-0">
              <Briefcase size={18} />
            </div>
            <div>
              <div className="text-xs font-bold font-heading text-text-primary group-hover:text-accent transition-colors">
                10 Verified Case Studies
              </div>
              <div className="text-[11px] text-text-subtle">
                ₹10.4Cr+ in documented ad campaigns
              </div>
            </div>
          </Link>

          <Link
            href="/services"
            className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-sm transition-all group"
          >
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-accent flex items-center justify-center shrink-0">
              <FileSearch size={18} />
            </div>
            <div>
              <div className="text-xs font-bold font-heading text-text-primary group-hover:text-accent transition-colors">
                Growth Services
              </div>
              <div className="text-[11px] text-text-subtle">
                Google Ads, Meta Ads &amp; Server-Side CRO
              </div>
            </div>
          </Link>

          <Link
            href="/audit"
            className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-sm transition-all group"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <FileSearch size={18} />
            </div>
            <div>
              <div className="text-xs font-bold font-heading text-text-primary group-hover:text-emerald-600 transition-colors">
                Performance Audit
              </div>
              <div className="text-[11px] text-text-subtle">
                Diagnose wasted ad spend &amp; leaky funnels
              </div>
            </div>
          </Link>

          <Link
            href="/contact"
            className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-sm transition-all group"
          >
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-accent flex items-center justify-center shrink-0">
              <Mail size={18} />
            </div>
            <div>
              <div className="text-xs font-bold font-heading text-text-primary group-hover:text-accent transition-colors">
                Get In Touch
              </div>
              <div className="text-[11px] text-text-subtle">
                Direct email or book a discovery call
              </div>
            </div>
          </Link>
        </div>

        <div className="pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent hover:bg-accent-dark text-white text-xs font-semibold shadow-sm transition-all"
          >
            <Home size={14} />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
