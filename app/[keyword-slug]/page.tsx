import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { keywordPages } from '@/data/keywordPages'
import { caseStudies } from '@/data/caseStudies'
import BookingButton from '@/components/ui/BookingButton'
import StatStrip from '@/components/ui/StatStrip'
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react'

interface KeywordSlugPageProps {
  params: {
    'keyword-slug': string
  }
}

export async function generateStaticParams() {
  return keywordPages.map((page) => ({
    'keyword-slug': page.slug,
  }))
}

export async function generateMetadata({
  params,
}: KeywordSlugPageProps): Promise<Metadata> {
  const page = keywordPages.find((p) => p.slug === params['keyword-slug'])
  if (!page) return {}

  return {
    title: page.seoTitle,
    description: page.seoDescription,
    keywords: [
      'Arunkumar Sathishkumar',
      'Arunkumar S',
      ...page.targetKeywords,
    ],
    alternates: {
      canonical: `https://arunkumars.in/${page.slug}`,
    },
    openGraph: {
      title: page.seoTitle,
      description: page.seoDescription,
      url: `https://arunkumars.in/${page.slug}`,
      images: ['/og-image.png'],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.seoTitle,
      description: page.seoDescription,
      images: ['/og-image.png'],
    },
  }
}

export default function KeywordSlugPage({ params }: KeywordSlugPageProps) {
  const page = keywordPages.find((p) => p.slug === params['keyword-slug'])
  if (!page) notFound()

  const relatedPages = keywordPages
    .filter((p) => p.slug !== page.slug)
    .sort((a, b) => {
      const aScore = (a.city === page.city ? 2 : 0) + (a.service === page.service ? 1 : 0)
      const bScore = (b.city === page.city ? 2 : 0) + (b.service === page.service ? 1 : 0)
      return bScore - aScore
    })
    .slice(0, 6)

  const featuredProof = caseStudies.slice(0, 3)

  const pageFaqs = [
    {
      q: `How do you structure ${page.service} engagements for ${page.city} brands?`,
      a: `Every engagement starts with a tracking & search-term audit in week 1, followed by campaign restructuring (STAG Search, PMax exclusions, Meta Advantage+ creative testing) and CRM/WhatsApp lead routing.`,
    },
    {
      q: `What monthly ad spend is typical for ${page.service} in ${page.city}?`,
      a: `Most clients spend between ₹1.5L and ₹25L+ per month across Google and Meta. Retainers start from ₹15,000/month, and 7-day diagnostic audits are also available.`,
    },
    {
      q: `Do you handle server-side GTM and Meta CAPI tracking?`,
      a: `Yes — server-side GTM, Enhanced Conversions, Meta Conversions API, and LeadSquared/CRM offline conversion sync are included in the setup so bidding algorithms optimize for qualified pipeline, not junk clicks.`,
    },
  ]

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: page.h1,
      serviceType: page.service,
      description: page.seoDescription,
      provider: {
        '@type': 'Person',
        name: 'Arunkumar Sathishkumar',
        url: 'https://arunkumars.in',
        image: 'https://arunkumars.in/images/arunkumar.png',
        telephone: '+916380640087',
        email: 'skarunkumar460@gmail.com',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bengaluru',
          addressRegion: 'Karnataka',
          addressCountry: 'IN',
        },
      },
      areaServed: {
        '@type': 'City',
        name: page.city,
      },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: '15000',
        priceSpecification: {
          '@type': 'PriceSpecification',
          price: '15000',
          priceCurrency: 'INR',
          description: 'Starting from ₹15,000 per month',
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://arunkumars.in',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: page.h1,
          item: `https://arunkumars.in/${page.slug}`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: pageFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    },
  ]

  return (
    <article className="pt-28 pb-16 sm:pt-36 sm:pb-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <header className="max-w-3xl mb-14 space-y-5 border-b border-border pb-14">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-accent border border-blue-100">
            {page.badge}
          </span>
          <span className="flex items-center gap-1 text-xs text-text-muted">
            <MapPin size={11} />
            {page.city}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-text-primary leading-tight">
          {page.h1}
        </h1>

        <p className="text-base sm:text-lg text-text-muted leading-relaxed">
          {page.intro}
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <BookingButton label="Book a Free 30-Min Call" />
          <Link
            href="/work-with-me"
            className="inline-flex items-center gap-1.5 text-sm text-text-primary border-b border-accent hover:border-text-primary transition-colors"
          >
            <span>See how we work together</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </header>

      {/* Stats */}
      <div className="mb-14">
        <StatStrip ids={['spend', 'brands', 'countries', 'industries']} />
      </div>

      {/* What you get */}
      <section className="mb-14">
        <h2 className="text-xl sm:text-2xl font-heading font-bold text-text-primary mb-6">
          What this engagement covers
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl">
          {page.subPoints.map((point) => (
            <div
              key={point}
              className="flex items-start gap-2.5 p-4 rounded-xl bg-white border border-slate-200 text-sm text-text-primary leading-snug shadow-sm"
            >
              <CheckCircle2
                size={16}
                className="text-accent shrink-0 mt-0.5"
              />
              <span>{point}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Explore more */}
      <section className="mb-14">
        <h2 className="text-xl sm:text-2xl font-heading font-bold text-text-primary mb-6">
          Verified Proof &amp; Case Studies
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {featuredProof.map((cs) => (
            <Link
              key={cs.slug}
              href={`/case-studies/${cs.slug}`}
              className="group p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-200 transition-all hover:shadow-card"
            >
              <div className="text-[11px] font-mono uppercase tracking-wider text-accent mb-1.5">
                {cs.industry}
              </div>
              <div className="text-sm font-semibold text-text-primary group-hover:text-accent transition-colors mb-1.5 flex items-center justify-between gap-2">
                <span>{cs.brand}</span>
                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </div>
              <p className="text-xs text-text-muted leading-relaxed line-clamp-2">
                {cs.subtitle}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="mb-14 max-w-3xl">
        <h2 className="text-xl sm:text-2xl font-heading font-bold text-text-primary mb-6">
          Common questions
        </h2>
        <div className="space-y-4">
          {pageFaqs.map((faq) => (
            <div
              key={faq.q}
              className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2"
            >
              <h3 className="text-sm font-semibold text-text-primary">{faq.q}</h3>
              <p className="text-xs sm:text-sm text-text-muted leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Locations & Services */}
      <section className="mb-14">
        <h2 className="text-base font-heading font-semibold text-text-primary mb-4">
          Related locations &amp; specializations
        </h2>
        <div className="flex flex-wrap gap-2">
          {relatedPages.map((rel) => (
            <Link
              key={rel.slug}
              href={`/${rel.slug}`}
              className="px-3.5 py-2 rounded-full bg-white border border-slate-200 hover:border-accent text-xs text-text-muted hover:text-accent transition-colors"
            >
              {rel.h1}
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="p-8 sm:p-12 rounded-3xl bg-slate-50 border border-slate-200/90 text-center max-w-4xl mx-auto space-y-4">
        <h3 className="text-2xl font-heading font-bold text-text-primary">
          Let's talk about your campaigns.
        </h3>
        <p className="text-sm text-text-muted leading-relaxed max-w-md mx-auto">
          A free 30-minute call to look at your current setup and figure out exactly where budget is leaking.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-4">
          <BookingButton label="Book a Free Call" />
          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-full bg-white border border-slate-200 hover:border-blue-300 text-xs font-semibold text-text-primary hover:text-accent transition-all shadow-sm"
          >
            Send a message
          </Link>
        </div>
      </div>
    </article>
  )
}
