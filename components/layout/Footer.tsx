import Link from 'next/link'
import { Mail, Linkedin } from 'lucide-react'
import { keywordPages } from '@/data/keywordPages'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-16 sm:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 pb-8 sm:pb-10 border-b border-slate-100">
          <div className="md:col-span-5 space-y-3">
            <span className="font-heading font-bold text-xl text-text-primary">
              Arunkumar Sathishkumar<span className="text-accent">.</span>
            </span>
            <p className="text-xs sm:text-sm text-text-muted leading-relaxed max-w-sm">
              Paid media &amp; growth engineering across Bengaluru, Hyderabad, Delhi NCR, Gurugram, Chennai, Mumbai &amp; UAE. ₹10.4Cr+ managed.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="mailto:skarunkumar460@gmail.com"
                className="w-8 h-8 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-text-muted hover:text-accent hover:border-accent transition-colors"
                aria-label="Email"
              >
                <Mail size={15} />
              </a>
              <a
                href="https://www.linkedin.com/in/arunkumar-s-performance-marketing"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-text-muted hover:text-accent hover:border-accent transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={15} />
              </a>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 gap-6 sm:gap-8">
            <div>
              <h4 className="text-xs uppercase font-mono font-semibold tracking-wider text-text-subtle mb-3">Site</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-text-muted">
                {[
                  { label: 'Work with me', href: '/work-with-me' },
                  { label: 'Hire me full-time', href: '/hire-me' },
                  { label: 'Account audits', href: '/audit' },
                  { label: 'Case studies', href: '/case-studies' },
                  { label: 'About', href: '/about' },
                  { label: 'Writing', href: '/blog' },
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:text-accent transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs uppercase font-mono font-semibold tracking-wider text-text-subtle mb-3">Services</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-text-muted">
                {[
                  { label: 'Google Search & PMax', href: '/services/google-ads-consultant' },
                  { label: 'Meta Ads', href: '/services/meta-ads-consultant' },
                  { label: 'Account audits', href: '/services/performance-marketing-audit' },
                  { label: 'Lead generation', href: '/services/lead-generation-expert' },
                  { label: 'E-commerce', href: '/services/ecommerce-marketing' },
                  { label: 'Tracking & attribution', href: '/services/marketing-automation' },
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:text-accent transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="py-6 border-b border-slate-100">
          <h4 className="text-[11px] uppercase font-mono font-semibold tracking-wider text-text-subtle mb-3">
            Locations &amp; Specializations
          </h4>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-text-muted">
            {keywordPages.map((kp) => (
              <Link
                key={kp.slug}
                href={`/${kp.slug}`}
                className="hover:text-accent transition-colors"
              >
                {kp.h1}
              </Link>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-subtle">
          <div>© {currentYear} Arunkumar Sathishkumar</div>
          <div className="flex items-center gap-4">
            <Link href="/resources" className="hover:text-accent transition-colors">
              Free resources
            </Link>
            <Link href="/contact" className="hover:text-accent transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
