import type { Metadata } from 'next'
import { auditPackages } from '@/data/auditPackages'
import PricingCard from '@/components/ui/PricingCard'
import BookingButton from '@/components/ui/BookingButton'
import RoiCalculator from '@/components/ui/RoiCalculator'

export const metadata: Metadata = {
  title: 'Google & Meta Ads Audit | Arunkumar Sathishkumar | Fix Wasted Ad Spend',
  description:
    'Professional 7-day Google Ads and Meta Ads diagnostic by Arunkumar Sathishkumar. Identify broad-match waste, fix server-side CAPI tracking leaks, and boost ROAS for brands in Bengaluru, Hyderabad, Delhi NCR, Chennai, and Mumbai.',
  alternates: {
    canonical: 'https://arunkumars.in/audit',
  },
  keywords: [
    'Arunkumar Sathishkumar',
    'Arunkumar S',
    'Arunkumar',
    'Arun',
    'performance marketer',
    'digital marketer',
    'Google Ads audit Bangalore',
    'Google Ads audit Hyderabad',
    'Meta Ads audit Delhi NCR',
    'performance marketing audit Chennai Tamil Nadu',
    'stop wasted ad spend audit India',
    'fix high CPL Google Ads',
  ],
}

const auditAreas = [
  { title: 'Campaign structure & match types', desc: 'Broad match bleed, exact-match ad groups, and cannibalization across campaigns.' },
  { title: 'Search terms & negatives', desc: 'The non-converting queries — usually 30–50% of spend — quietly burning your daily budget.' },
  { title: 'Audience & creative fatigue', desc: 'Frequency saturation, lookalike audience health, and where remarketing is dropping off.' },
  { title: 'Bidding & conversion signals', desc: 'Whether your smart bidding is actually optimizing for revenue, or just for clicks.' },
  { title: 'Landing page & mobile CRO', desc: 'Page speed, unclear copy, and where forms are losing people.' },
  { title: 'Tracking & attribution', desc: 'Whether GA4, GTM, and Meta CAPI are actually reporting real conversions.' },
]

const faqs = [
  {
    q: 'How do I give you access to our ad accounts?',
    a: 'Read-only access to my email (skarunkumar460@gmail.com) is enough. I don\'t need admin or billing permissions to run an audit.',
  },
  {
    q: 'How long does it take?',
    a: 'The quick audit is 48 hours. The deeper audits take 5–7 business days for proper search-term mining and a written report.',
  },
  {
    q: 'Can you implement the fixes afterward?',
    a: 'If you move into a retainer or sprint after the audit, half the audit fee is credited toward it.',
  },
]

export default function AuditPage() {
  return (
    <div className="pt-28 pb-16 sm:pt-36 sm:pb-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-14 sm:space-y-24">
      <div className="max-w-2xl border-b border-border pb-16">
        <h1 className="text-4xl sm:text-5xl font-heading text-text-primary leading-tight mb-5">
          Find out where your ad budget is actually going.
        </h1>
        <p className="text-base text-text-muted leading-relaxed">
          Most Google and Meta accounts I look at are wasting 40–60% of spend on irrelevant
          search terms, loose bidding, or broken tracking. I find the leaks and show you
          exactly how to fix them.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b border-border pb-16">
        <div className="max-w-lg">
          <h2 className="text-xl font-heading text-text-primary mb-2">
            Want a free 15-minute look first?
          </h2>
          <p className="text-sm text-text-muted leading-relaxed">
            I'll review your live campaigns over a call and give you three things to fix
            this week. No pitch.
          </p>
        </div>
        <BookingButton label="Book the free 15 minutes" />
      </div>

      <section>
        <RoiCalculator />
      </section>

      <div className="space-y-8">
        <h2 className="text-2xl font-heading text-text-primary">Paid audit packages</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {auditPackages.map((pkg) => (
            <PricingCard
              key={pkg.id}
              name={pkg.name}
              price={pkg.price}
              delivery={pkg.delivery}
              description={pkg.description}
              includes={pkg.includes}
              highlighted={pkg.highlighted}
              ctaText={pkg.ctaText}
              ctaHref={`/contact?audit=${pkg.id}`}
            />
          ))}
        </div>
      </div>

      <div className="space-y-8">
        <h2 className="text-2xl font-heading text-text-primary">What actually gets checked</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
          {auditAreas.map((area) => (
            <div key={area.title}>
              <h3 className="text-sm font-heading text-text-primary mb-1.5">{area.title}</h3>
              <p className="text-sm text-text-muted leading-relaxed">{area.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-2xl space-y-6">
        <h2 className="text-2xl font-heading text-text-primary">Questions people ask</h2>
        {faqs.map((faq) => (
          <div key={faq.q} className="border-t border-border-subtle pt-4">
            <h3 className="text-sm font-heading text-text-primary mb-1.5">{faq.q}</h3>
            <p className="text-sm text-text-muted leading-relaxed">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
