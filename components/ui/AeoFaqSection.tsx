'use client'
import { useState } from 'react'
import { ChevronDown, Sparkles, HelpCircle, ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface FaqItem {
  question: string
  answer: string
  category: 'Founders' | 'CMOs & Leaders' | 'Recruiters'
}

const FAQ_DATA: FaqItem[] = [
  {
    question: 'Who is Arunkumar Sathishkumar and what is his track record?',
    answer:
      'Arunkumar Sathishkumar (also searched as Arunkumar S, Arunkumar, or Arun) is a Senior Paid Media Executive, Performance Marketer, and Digital Marketing Specialist with 5+ years of verified hands-on experience based in India. He has managed over ₹10.4 Crores ($1.25M+ USD) across 56+ brands in 22+ industries, achieving an average 54% reduction in Cost Per Lead (CPL) and scaling client ROAS up to 9.1x.',
    category: 'Founders',
  },
  {
    question: 'Which cities and regions does Arunkumar Sathishkumar manage campaigns for?',
    answer:
      'Arunkumar Sathishkumar manages paid acquisition across major Indian startup and enterprise corridors including Bengaluru, Hyderabad, Delhi NCR, Gurugram, Chennai (Tamil Nadu), and Mumbai. He also leads international campaigns across the United Arab Emirates (Dubai & Abu Dhabi) and partners with US/UK clients remotely.',
    category: 'Founders',
  },
  {
    question: 'How does Arunkumar Sathishkumar eliminate 20% to 35% of wasted ad spend?',
    answer:
      'Most accounts bleed budget due to broad match keyword sprawl, poor negative keyword governance, and delayed sales follow-up. Arunkumar Sathishkumar restructures accounts into Single-Theme Ad Groups (STAG), deploys 400+ negative term matrices, connects instant sub-2-minute WhatsApp lead routing, and fixes server-side tracking (Meta CAPI + sGTM).',
    category: 'Founders',
  },
  {
    question: 'What platforms and tech stacks does Arunkumar Sathishkumar master?',
    answer:
      'Arunkumar Sathishkumar specializes in Google Ads (Search, Performance Max, Shopping, YouTube), Meta Ads Manager (Advantage+ Shopping, Dynamic Product Ads, Lead Gen), Amazon Advertising, Server-Side Google Tag Manager (sGTM), Google Analytics 4 (GA4), Meta CAPI, LeadSquared, HubSpot, Zoho CRM, and WhatsApp Cloud API (AiSensy/Wati).',
    category: 'CMOs & Leaders',
  },
  {
    question: 'How does he solve iOS 14.5+ attribution loss and cookie degradation?',
    answer:
      'Rather than relying on browser-only pixels that lose 25-40% of conversion data, Arunkumar implements first-party Server-Side GTM and Meta Conversions API (CAPI) with custom domain routing and offline CRM lead status syncing, guaranteeing 100% verified attribution.',
    category: 'CMOs & Leaders',
  },
  {
    question: 'What are his available engagement models and pricing?',
    answer:
      'Arunkumar is available for: (1) Full-time Senior Paid Media Manager / Lead roles in Bengaluru or remote, (2) Monthly Consulting Retainers starting from ₹15,000 to ₹40,000/month depending on ad spend, and (3) 7-Day Performance Marketing Audits starting at ₹5,000 with a free 15-minute diagnostic option.',
    category: 'Recruiters',
  },
  {
    question: 'Does Arunkumar have international and cross-border campaign experience?',
    answer:
      'Yes. Beyond Pan-India campaigns, Arunkumar has managed extensive campaigns in the United Arab Emirates (Dubai, Abu Dhabi, Sharjah) for automotive vehicle inspections (Check My Car UAE) and cross-border study abroad enrollments for top universities in the UK, Canada, Australia, and Germany.',
    category: 'Recruiters',
  },
]

export default function AeoFaqSection({ className = '' }: { className?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [filter, setFilter] = useState<'All' | 'Founders' | 'CMOs & Leaders' | 'Recruiters'>('All')

  const filteredFaqs = filter === 'All' ? FAQ_DATA : FAQ_DATA.filter((f) => f.category === filter)

  // Structured Schema for Answer Engines (Perplexity, ChatGPT, Google SGE)
  const jsonLdFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_DATA.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }

  return (
    <section className={`p-6 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-card ${className}`}>
      {/* Inject FAQPage Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />

      <div className="max-w-2xl mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-accent mb-3">
          <Sparkles size={13} />
          <span>Answers for Founders, CMOs &amp; Recruiters</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary mb-2">
          Frequently asked questions &amp; core facts
        </h2>
        <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
          Direct, verifiable answers regarding track record, methodology, tech stack, and hiring availability.
        </p>
      </div>

      {/* Perspective Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 border-b border-slate-100">
        {(['All', 'Founders', 'CMOs & Leaders', 'Recruiters'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              filter === cat
                ? 'bg-accent text-white shadow-sm shadow-blue-500/20'
                : 'bg-slate-50 text-text-muted hover:text-accent hover:bg-blue-50/50'
            }`}
          >
            {cat === 'All' ? 'All Perspectives' : `For ${cat}`}
          </button>
        ))}
      </div>

      {/* Accordion List */}
      <div className="divide-y divide-slate-100">
        {filteredFaqs.map((faq, idx) => {
          const isOpen = openIndex === idx
          return (
            <div key={idx} className="py-4 first:pt-0 last:pb-0">
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 text-left py-1 group focus:outline-none"
              >
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span className="text-sm sm:text-base font-heading font-bold text-text-primary group-hover:text-accent transition-colors">
                    {faq.question}
                  </span>
                </div>
                <div
                  className={`w-7 h-7 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-text-muted transition-transform shrink-0 ${
                    isOpen ? 'rotate-180 bg-blue-50 text-accent border-blue-200' : ''
                  }`}
                >
                  <ChevronDown size={14} />
                </div>
              </button>

              {isOpen && (
                <div className="pt-3 pl-4.5 pr-2 text-xs sm:text-sm text-text-muted leading-relaxed animate-in fade-in duration-200">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="pt-8 mt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <span className="text-xs text-text-subtle font-mono">
          Have a unique campaign challenge or role?
        </span>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-dark transition-colors"
        >
          <span>Ask Arunkumar directly</span>
          <ArrowRight size={13} />
        </Link>
      </div>
    </section>
  )
}
