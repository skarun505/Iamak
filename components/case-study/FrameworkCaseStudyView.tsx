import React from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Target,
  Layers,
  Globe2,
  BarChart3,
  AlertCircle,
  TrendingUp,
  CheckCircle2,
  XCircle,
  Cpu,
  Terminal,
  FileText,
} from 'lucide-react'
import { CaseStudy } from '@/data/caseStudies'
import CaseStudyNavigation from '@/components/case-study/CaseStudyNavigation'
import PrintExportButton from '@/components/case-study/PrintExportButton'

interface FrameworkCaseStudyViewProps {
  cs: CaseStudy
}

export default function FrameworkCaseStudyView({ cs }: FrameworkCaseStudyViewProps) {
  const data = cs.frameworkData
  if (!data) return null

  return (
    <article className="min-h-screen">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'TechArticle',
            headline: `${cs.brand}: ${data.headline}`,
            description: cs.seoDescription,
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
          }),
        }}
      />

      {/* 1. Hero Section */}
      <section className="pt-28 pb-10 sm:pt-36 sm:pb-14 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-b border-slate-200">
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-accent hover:text-accent-dark transition-colors mb-6"
        >
          <ArrowLeft size={14} />
          <span>All case studies</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-accent font-mono">
            {data.heroTag}
          </span>
          <span className="text-xs font-mono text-text-subtle">
            {data.channelMix.duration} · {data.channelMix.totalBudget} test flight
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-heading font-bold text-text-primary leading-tight mb-4">
          {data.headline}
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-text-muted leading-relaxed mb-6">
          {data.subhead}
        </p>

        <div className="flex flex-wrap items-center gap-2 text-xs border-t border-slate-200/60 pt-4">
          <span className="text-text-subtle font-medium">Approach:</span>
          {cs.services.map((service) => (
            <span
              key={service}
              className="px-2.5 py-1 rounded-full bg-slate-100 text-text-primary font-medium"
            >
              {service}
            </span>
          ))}
        </div>
      </section>

      {/* Main Body Content Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 py-12">
        <div className="flex justify-end pt-2 -mb-8">
          <PrintExportButton brand={cs.brand} />
        </div>

        {/* 2. Channel & Budget Mix (Stat / Split Component) */}
        <section className="space-y-6">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-accent flex items-center justify-center">
              <BarChart3 size={18} />
            </div>
            <div>
              <h2 className="text-xl font-heading font-bold text-text-primary">
                Channel &amp; Budget Mix
              </h2>
              <p className="text-xs text-text-subtle">
                Total controlled test budget: {data.channelMix.totalBudget}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Platform Split Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-card">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-text-primary">
                  Platform Allocation
                </h3>
                <span className="text-xs font-mono text-accent font-semibold">Total $2,500</span>
              </div>
              <div className="space-y-3.5">
                {data.channelMix.platformSplit.map((p) => (
                  <div key={p.platform} className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-text-muted">{p.platform}</span>
                      <span className="font-bold text-text-primary font-mono">{p.percent}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-accent rounded-full transition-all duration-500"
                        style={{ width: `${p.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Geography Split Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-card">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-text-primary">
                  Geography Allocation
                </h3>
                <span className="text-xs font-mono text-blue-600 font-semibold">Isolated Flights</span>
              </div>
              <div className="space-y-3.5">
                {data.channelMix.geoSplit.map((g) => (
                  <div key={g.geo} className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-text-muted">{g.geo}</span>
                      <span className="font-bold text-text-primary font-mono">{g.percent}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded-full transition-all duration-500"
                        style={{ width: `${g.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Ad Formats Matrix */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <h3 className="text-xs uppercase font-mono font-semibold tracking-wider text-text-subtle">
              Ad Formats &amp; Bidding Tactics
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.channelMix.adFormats.map((af) => (
                <div key={af.platform} className="text-xs space-y-1">
                  <span className="font-bold text-text-primary block">{af.platform}:</span>
                  <p className="text-text-muted leading-relaxed">{af.details}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. The 3-Phase Framework (Timeline / Stepper) */}
        <section className="space-y-6">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Layers size={18} />
            </div>
            <div>
              <h2 className="text-xl font-heading font-bold text-text-primary">
                The 3-Phase Launch Framework
              </h2>
              <p className="text-xs text-text-subtle">
                Rapid hypothesis validation across a 30-day testing cycle
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {data.phases.map((ph) => (
              <div
                key={ph.phase}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-card flex flex-col sm:flex-row gap-4 sm:items-start"
              >
                <div className="shrink-0 flex items-center gap-2 sm:flex-col sm:items-start">
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-blue-50 text-accent">
                    {ph.phase}
                  </span>
                  <span className="text-xs font-mono text-text-subtle">{ph.duration}</span>
                </div>
                <div className="space-y-1.5 flex-1">
                  <h3 className="text-base font-bold text-text-primary">{ph.title}</h3>
                  <p className="text-sm text-text-muted leading-relaxed">{ph.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Audience Precision (2-Column Comparison & Exclusions) */}
        <section className="space-y-6">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Target size={18} />
            </div>
            <div>
              <h2 className="text-xl font-heading font-bold text-text-primary">
                Audience Precision &amp; Intent Layering
              </h2>
              <p className="text-xs text-text-subtle">
                Granular search intent segmentation paired with strict account targeting
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Google Column */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-card space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <h3 className="text-sm font-bold text-text-primary">
                  {data.audiencePrecision.google.title}
                </h3>
                <span className="text-xs font-mono text-accent bg-blue-50 px-2 py-0.5 rounded">
                  Exact &amp; Phrase
                </span>
              </div>
              <ul className="space-y-2.5">
                {data.audiencePrecision.google.points.map((pt, i) => (
                  <li
                    key={i}
                    className="text-xs sm:text-sm text-text-muted leading-relaxed flex items-start gap-2"
                  >
                    <span className="text-accent font-bold mt-0.5">•</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* LinkedIn Column */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-card space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <h3 className="text-sm font-bold text-text-primary">
                  {data.audiencePrecision.linkedin.title}
                </h3>
                <span className="text-xs font-mono text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                  ABM Matched
                </span>
              </div>
              <ul className="space-y-2.5">
                {data.audiencePrecision.linkedin.points.map((pt, i) => (
                  <li
                    key={i}
                    className="text-xs sm:text-sm text-text-muted leading-relaxed flex items-start gap-2"
                  >
                    <span className="text-indigo-600 font-bold mt-0.5">•</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Exclusions Callout */}
          <div className="p-5 rounded-2xl bg-rose-50/60 border border-rose-100 space-y-3">
            <div className="flex items-center gap-2 text-rose-700 font-semibold text-xs uppercase font-mono tracking-wider">
              <AlertCircle size={15} />
              <span>Negative Targeting &amp; Exclusions Discipline</span>
            </div>
            <p className="text-xs sm:text-sm text-rose-950 leading-relaxed">
              Campaigns explicitly exclude students, interns, job seekers, and staffing/recruitment
              agencies — plus a strict negative keyword list on Search to prevent budget bleed on
              non-commercial research:
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {data.audiencePrecision.negativeKeywords.map((neg) => (
                <span
                  key={neg}
                  className="px-2 py-0.5 rounded bg-white text-rose-800 border border-rose-200 text-xs font-mono"
                >
                  -{neg}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Two Markets, One Comparable Test (Callout Block) */}
        <section className="p-6 rounded-2xl bg-blue-50/50 border border-blue-100 space-y-3.5">
          <div className="flex items-center gap-2.5 text-accent">
            <Globe2 size={20} />
            <h2 className="text-base font-bold font-heading text-text-primary">
              {data.comparableTestNote.title}
            </h2>
          </div>
          <div className="space-y-2 text-xs sm:text-sm text-text-muted leading-relaxed">
            {data.comparableTestNote.description.map((desc, idx) => (
              <p key={idx}>{desc}</p>
            ))}
          </div>
        </section>

        {/* ENHANCEMENT: Side-by-Side Market Performance Comparison Table */}
        {data.marketComparison && (
          <section className="space-y-4">
            <div className="border-b border-slate-200 pb-2">
              <h2 className="text-xl font-heading font-bold text-text-primary">
                Market Comparison Matrix: Primary vs. Secondary
              </h2>
              <p className="text-xs text-text-subtle">
                Evidence-driven capital reallocation based on conversion efficiency rather than raw CPC
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-text-subtle font-mono text-xs">
                    <th className="p-3.5 sm:p-4">Market Segment</th>
                    <th className="p-3.5 sm:p-4">Budget Split</th>
                    <th className="p-3.5 sm:p-4">Average CPC</th>
                    <th className="p-3.5 sm:p-4">Visit-to-Lead CVR</th>
                    <th className="p-3.5 sm:p-4">Qualified Inquiries</th>
                    <th className="p-3.5 sm:p-4">Cost Per Lead</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="hover:bg-blue-50/30 transition-colors">
                    <td className="p-3.5 sm:p-4 font-bold text-text-primary">
                      {data.marketComparison.marketA.name}
                      <span className="block text-xs font-normal text-accent mt-0.5">Top-Converting Region</span>
                    </td>
                    <td className="p-3.5 sm:p-4 font-mono font-medium">{data.marketComparison.marketA.budget}</td>
                    <td className="p-3.5 sm:p-4 font-mono">{data.marketComparison.marketA.cpc}</td>
                    <td className="p-3.5 sm:p-4 font-mono font-bold text-emerald-600">
                      {data.marketComparison.marketA.cvr}
                    </td>
                    <td className="p-3.5 sm:p-4 font-mono font-bold text-text-primary">
                      {data.marketComparison.marketA.leads}
                    </td>
                    <td className="p-3.5 sm:p-4 font-mono font-bold text-accent">
                      {data.marketComparison.marketA.cpl}
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-3.5 sm:p-4 font-bold text-text-primary">
                      {data.marketComparison.marketB.name}
                      <span className="block text-xs font-normal text-text-subtle mt-0.5">Lower-Cost Traffic</span>
                    </td>
                    <td className="p-3.5 sm:p-4 font-mono font-medium">{data.marketComparison.marketB.budget}</td>
                    <td className="p-3.5 sm:p-4 font-mono">{data.marketComparison.marketB.cpc}</td>
                    <td className="p-3.5 sm:p-4 font-mono text-text-muted">
                      {data.marketComparison.marketB.cvr}
                    </td>
                    <td className="p-3.5 sm:p-4 font-mono text-text-primary">
                      {data.marketComparison.marketB.leads}
                    </td>
                    <td className="p-3.5 sm:p-4 font-mono text-text-muted">
                      {data.marketComparison.marketB.cpl}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-text-muted leading-relaxed">
              <strong className="text-text-primary">Operational Finding: </strong>
              {data.marketComparison.keyTakeaway}
            </div>
          </section>
        )}

        {/* ENHANCEMENT: Keyword Intent-Tiering Architecture Deep-Dive */}
        {data.keywordArchitecture && (
          <section className="space-y-4">
            <div className="border-b border-slate-200 pb-2">
              <h2 className="text-xl font-heading font-bold text-text-primary">
                Keyword Intent-Tiering Architecture
              </h2>
              <p className="text-xs text-text-subtle">
                Structuring Google Search bidding by commercial proximity to purchase
              </p>
            </div>

            <div className="space-y-4">
              {data.keywordArchitecture.map((kw, i) => (
                <div
                  key={i}
                  className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-card space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                    <h3 className="text-sm font-bold text-text-primary">{kw.tier}</h3>
                    <span className="text-xs font-mono font-bold text-accent bg-blue-50 px-2.5 py-0.5 rounded-full w-fit">
                      {kw.performance}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                    <strong className="text-text-primary">Target Intent: </strong> {kw.intent}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="text-xs text-text-subtle font-medium">Bidding Strategy:</span>
                    <span className="text-xs font-mono text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                      {kw.bidStrategy}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="text-xs text-text-subtle font-medium">Query Archetypes:</span>
                    {kw.examples.map((ex, exIdx) => (
                      <span
                        key={exIdx}
                        className="text-xs font-mono px-2 py-0.5 bg-blue-50/60 text-blue-900 rounded border border-blue-100"
                      >
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 6. Compliance-Aware Copywriting */}
        <section className="space-y-4">
          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-card space-y-3">
            <div className="flex items-center gap-2.5 text-emerald-600">
              <ShieldCheck size={20} />
              <h2 className="text-base font-bold font-heading text-text-primary">
                Compliance-Aware Copywriting
              </h2>
            </div>
            <blockquote className="border-l-2 border-emerald-500 pl-4 py-1 text-xs sm:text-sm text-text-muted italic leading-relaxed">
              &ldquo;{data.complianceCopywriting}&rdquo;
            </blockquote>
          </div>

          {/* ENHANCEMENT: A/B Copywriting Phrasing Comparison Cards */}
          {data.copywritingComparison && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              {data.copywritingComparison.map((copy, i) => (
                <div
                  key={i}
                  className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-card space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-xs font-mono font-bold text-text-primary uppercase tracking-wider">
                      {copy.platform}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="p-3 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
                      <div className="flex items-center gap-1.5 text-emerald-800 font-bold">
                        <CheckCircle2 size={13} />
                        <span>Compliant Engineering Language (Approved):</span>
                      </div>
                      <p className="text-emerald-950 font-mono leading-relaxed">{copy.compliantVariant}</p>
                    </div>

                    <div className="p-3 rounded-lg bg-rose-50/70 border border-rose-200 space-y-1">
                      <div className="flex items-center gap-1.5 text-rose-800 font-bold">
                        <XCircle size={13} />
                        <span>Aggressive Marketing Language (Policy Risk):</span>
                      </div>
                      <p className="text-rose-950 font-mono leading-relaxed">{copy.flaggedVariant}</p>
                    </div>
                  </div>

                  <p className="text-xs text-text-muted leading-relaxed pt-1">
                    <strong className="text-text-primary">Compliance Rationale: </strong>
                    {copy.reason}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 7. Results (Audited Test Flight Performance) */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2">
            <div>
              <h2 className="text-xl font-heading font-bold text-text-primary">
                {data.resultsPlaceholders.title}
              </h2>
              <p className="text-xs text-text-subtle mt-0.5">
                Audited ad account metrics across Google Ads &amp; LinkedIn Campaign Manager ($2,500 pilot budget)
              </p>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono self-start sm:self-auto">
              <CheckCircle2 size={13} className="text-emerald-600" />
              <span>Verified Test Flight Data</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {data.resultsPlaceholders.cards.map((card) => {
              const displayVal = card.value || card.placeholder
              const isPlaceholder = displayVal.startsWith('[')

              return (
                <div
                  key={card.label}
                  className={`p-4 rounded-2xl transition-all ${
                    isPlaceholder
                      ? 'bg-slate-50 border border-dashed border-slate-300 text-center space-y-1.5'
                      : 'bg-white border border-slate-200 shadow-sm hover:border-blue-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="text-[11px] text-text-subtle font-medium block">{card.label}</span>
                    {card.badge && (
                      <span className="text-[9px] font-mono font-semibold px-1.5 py-0.5 rounded bg-blue-50 text-accent border border-blue-100">
                        {card.badge}
                      </span>
                    )}
                  </div>
                  <div className="text-lg sm:text-xl font-heading font-bold text-text-primary font-mono mt-0.5">
                    {displayVal}
                  </div>
                  {card.subtext && (
                    <div className="text-[11px] text-text-muted mt-1 leading-snug">
                      {card.subtext}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        {/* ENHANCEMENT: Realized 30-Day Campaign Test Outcomes Dashboard */}
        {data.realizedOutcomes && (
          <section className="space-y-4">
            <div className="flex items-center gap-2.5 border-b border-slate-200 pb-2">
              <TrendingUp size={18} className="text-emerald-600" />
              <div>
                <h2 className="text-xl font-heading font-bold text-text-primary">
                  Month 1 Realized Test Flight Outcomes
                </h2>
                <p className="text-xs text-text-subtle">
                  Audited platform data across Google Ads &amp; LinkedIn Campaign Manager ($2,500 total spend)
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.realizedOutcomes.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-card space-y-2"
                >
                  <span className="text-xs font-medium text-text-subtle block">{item.metric}</span>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl sm:text-3xl font-heading font-extrabold text-text-primary">
                      {item.value}
                    </span>
                    <span className="text-xs font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                      vs {item.benchmark}
                    </span>
                  </div>
                  <p className="text-xs text-text-muted leading-relaxed border-t border-slate-100 pt-2">
                    {item.insight}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ENHANCEMENT: Technical Tracking & Attribution Infrastructure */}
        {data.technicalTrackingStack && (
          <section className="p-6 rounded-2xl bg-slate-900 text-white space-y-4 shadow-card">
            <div className="flex items-center gap-2.5 text-blue-400">
              <Terminal size={18} />
              <h2 className="text-base font-bold font-mono">
                Attribution &amp; Technical Tracking Infrastructure
              </h2>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Multi-market budget reallocation requires uncompromising attribution accuracy. The following telemetry stack was implemented before the first ad impression fired:
            </p>
            <ul className="space-y-2 text-xs font-mono text-slate-200">
              {data.technicalTrackingStack.map((tech, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-accent font-bold mt-0.5">✓</span>
                  <span>{tech}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <CaseStudyNavigation currentSlug={cs.slug} />

        {/* 8. CTA Section */}
        <section className="p-8 sm:p-10 rounded-2xl bg-text-primary text-white space-y-4 text-center sm:text-left sm:flex sm:items-center sm:justify-between sm:space-y-0">
          <div className="space-y-2 max-w-lg">
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-white leading-snug">
              Want performance marketing built around evidence, not guesswork?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              I structure controlled test flights that protect ad budget while discovering exact channel-market fit before you scale.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-accent hover:bg-accent-dark text-white text-sm font-semibold shadow-md shadow-blue-500/20 hover:shadow-lg transition-all shrink-0"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight size={15} />
          </Link>
        </section>
      </div>
    </article>
  )
}
