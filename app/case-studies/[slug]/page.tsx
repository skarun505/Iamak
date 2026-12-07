import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { caseStudies } from '@/data/caseStudies'
import CaseStudyHero from '@/components/case-study/CaseStudyHero'
import KPITable from '@/components/case-study/KPITable'
import FunnelDiagram from '@/components/case-study/FunnelDiagram'
import AudienceGrid from '@/components/case-study/AudienceGrid'
import Timeline from '@/components/case-study/Timeline'
import CaseStudyNavigation from '@/components/case-study/CaseStudyNavigation'
import BeforeAfterToggle from '@/components/case-study/BeforeAfterToggle'
import DashboardProofMockup from '@/components/case-study/DashboardProofMockup'
import PrintExportButton from '@/components/case-study/PrintExportButton'
import FrameworkCaseStudyView from '@/components/case-study/FrameworkCaseStudyView'
import { ArrowRight } from 'lucide-react'

interface CaseStudyPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({
    slug: cs.slug,
  }))
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const cs = caseStudies.find((c) => c.slug === params.slug)
  if (!cs) return {}

  return {
    title: `${cs.brand} Performance Marketing Case Study | Arunkumar Sathishkumar`,
    description: cs.seoDescription,
    alternates: {
      canonical: `https://arunkumars.in/case-studies/${cs.slug}`,
    },
    keywords: [
      `${cs.brand} case study`,
      `${cs.industry} paid media case study`,
      `${cs.brand} performance marketing ROI`,
      'Arunkumar Sathishkumar case study',
      'Google Ads Meta Ads results Bangalore',
    ],
    openGraph: {
      title: `${cs.brand} Case Study: ${cs.tagline}`,
      description: cs.seoDescription,
      type: 'article',
      url: `https://arunkumars.in/case-studies/${cs.slug}`,
      images: [
        {
          url: '/og-image.png',
          width: 1145,
          height: 1374,
          alt: `${cs.brand} Case Study by Arunkumar Sathishkumar`,
        },
      ],
    },
  }
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl font-heading text-text-primary mb-6">{children}</h2>
}

export default function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const cs = caseStudies.find((c) => c.slug === params.slug)
  if (!cs) notFound()

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: `${cs.brand}: ${cs.tagline}`,
      description: cs.seoDescription,
      url: `https://arunkumars.in/case-studies/${cs.slug}`,
      author: {
        '@type': 'Person',
        name: 'Arunkumar Sathishkumar',
        url: 'https://arunkumars.in',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Arunkumar Sathishkumar',
        url: 'https://arunkumars.in',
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
          name: 'Case Studies',
          item: 'https://arunkumars.in/case-studies',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: cs.brand,
          item: `https://arunkumars.in/case-studies/${cs.slug}`,
        },
      ],
    },
  ]

  if (cs.frameworkData) {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <FrameworkCaseStudyView cs={cs} />
      </>
    )
  }

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <CaseStudyHero cs={cs} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 pb-20">
        <div className="flex justify-end pt-2 -mb-8">
          <PrintExportButton brand={cs.brand} />
        </div>

        <section>
          <BeforeAfterToggle
            brand={cs.brand}
            duration={cs.duration}
            kpis={cs.kpis}
            challenges={cs.challenges}
            optimizations={cs.optimizations}
          />
        </section>

        <section>
          <SectionTitle>Verified Proof &amp; Trends</SectionTitle>
          <DashboardProofMockup
            brand={cs.brand}
            duration={cs.duration}
            adSpend={cs.adSpendManaged}
            roas={cs.kpis.find(k => k.metric.toLowerCase().includes('roas') || k.metric.toLowerCase().includes('return'))?.after || '6.2x'}
            cplChange={cs.kpis.find(k => k.metric.toLowerCase().includes('cpl') || k.metric.toLowerCase().includes('cpa') || k.metric.toLowerCase().includes('cost'))?.change || '-52%'}
            leadsChange={cs.kpis[0]?.change || '+180%'}
          />
        </section>

        <section>
          <SectionTitle>The results</SectionTitle>
          <KPITable kpis={cs.kpis} />
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <SectionTitle>What we were up against</SectionTitle>
            <ul className="space-y-3">
              {cs.challenges.map((c, i) => (
                <li key={i} className="text-sm text-text-muted leading-relaxed">
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionTitle>What I owned</SectionTitle>
            <ul className="space-y-3">
              {cs.role.map((r, i) => (
                <li key={i} className="text-sm text-text-muted leading-relaxed">
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <SectionTitle>How I approached each channel</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cs.strategy.map((st) => (
              <div key={st.platform}>
                <h3 className="text-sm font-heading text-text-primary mb-3 pb-2 border-b border-border-subtle">
                  {st.platform}
                </h3>
                <ul className="space-y-2">
                  {st.tactics.map((tactic, idx) => (
                    <li key={idx} className="text-sm text-text-muted leading-relaxed">
                      {tactic}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle>The funnel</SectionTitle>
          <FunnelDiagram funnel={cs.funnel} />
        </section>

        <section>
          <SectionTitle>Who we targeted</SectionTitle>
          <AudienceGrid audiences={cs.audiences} />
        </section>

        <section>
          <SectionTitle>How it rolled out</SectionTitle>
          <Timeline timeline={cs.timeline} />
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <SectionTitle>What made the difference</SectionTitle>
            <ul className="space-y-3">
              {cs.optimizations.map((opt, i) => (
                <li key={i} className="text-sm text-text-muted leading-relaxed">
                  {opt}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionTitle>Tools &amp; the bottom line</SectionTitle>
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-text-subtle mb-5">
              {cs.tools.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <p className="text-sm text-text-primary leading-relaxed border-l-2 border-accent pl-4">
              {cs.impact}
            </p>
          </div>
        </section>

        <section>
          <SectionTitle>What I'd take from this</SectionTitle>
          <ul className="space-y-3">
            {cs.learnings.map((l, i) => (
              <li key={i} className="text-sm text-text-muted leading-relaxed">
                {l}
              </li>
            ))}
          </ul>
        </section>

        <CaseStudyNavigation currentSlug={cs.slug} />

        <section className="pt-4">
          <h3 className="text-2xl font-heading text-text-primary mb-3">
            Want something like this for your brand?
          </h3>
          <p className="text-sm text-text-muted mb-6 leading-relaxed max-w-lg">
            I can look at what's running in your account today and map out where the next
            gains are likely to come from.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-3 bg-text-primary text-bg text-sm font-medium rounded-md hover:opacity-90 transition-opacity"
          >
            <span>Get in touch</span>
            <ArrowRight size={14} />
          </Link>
        </section>
      </div>
    </article>
  )
}
