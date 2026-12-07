'use client'
import { useState, useMemo } from 'react'
import Link from 'next/link'
import { caseStudies } from '@/data/caseStudies'
import { Search, ArrowRight } from 'lucide-react'

export default function CaseStudiesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedIndustry, setSelectedIndustry] = useState('All')

  const industriesList = useMemo(() => {
    const set = new Set(caseStudies.map((cs) => cs.industry))
    return ['All', ...Array.from(set)]
  }, [])

  const filteredCaseStudies = useMemo(() => {
    return caseStudies.filter((cs) => {
      const matchesSearch =
        cs.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cs.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cs.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cs.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cs.services.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()))

      const matchesIndustry = selectedIndustry === 'All' || cs.industry === selectedIndustry

      return matchesSearch && matchesIndustry
    })
  }, [searchQuery, selectedIndustry])

  const dynamicMetrics = useMemo(() => {
    let spendLabel = '₹3.5 Cr+'
    let avgCplDrop = '-54%'
    let topRoas = '9.2x'

    if (selectedIndustry === 'Education' || selectedIndustry === 'Overseas Education') {
      spendLabel = '₹80 Lakhs+'
      avgCplDrop = '-61%'
      topRoas = '9.1x'
    } else if (selectedIndustry === 'Real Estate & Farmland') {
      spendLabel = '₹50 Lakhs+'
      avgCplDrop = '-48%'
      topRoas = '₹18.2 Cr'
    } else if (selectedIndustry === 'Jewellery & Luxury Retail') {
      spendLabel = '₹60 Lakhs+'
      avgCplDrop = '-59%'
      topRoas = '7.8x'
    } else if (selectedIndustry === 'Food & Beverage / QSR') {
      spendLabel = '₹25 Lakhs+'
      avgCplDrop = '-52%'
      topRoas = '5.9x'
    } else if (selectedIndustry === 'Consumer Electronics & Smart Home') {
      spendLabel = '₹40 Lakhs+'
      avgCplDrop = '-50%'
      topRoas = '6.4x'
    } else if (selectedIndustry === 'Entertainment & Tourism') {
      spendLabel = '₹30 Lakhs+'
      avgCplDrop = '-41%'
      topRoas = '8.2x'
    } else if (selectedIndustry === 'Automotive & Services (UAE)') {
      spendLabel = 'AED 180k+'
      avgCplDrop = '-46%'
      topRoas = '4.9★'
    } else if (selectedIndustry === 'Renewable Energy & Clean Tech') {
      spendLabel = '₹30.4 Lakhs+'
      avgCplDrop = '-66.5%'
      topRoas = '9.2x'
    } else if (selectedIndustry === 'Performance Marketing / B2B') {
      spendLabel = '$2,500'
      avgCplDrop = '3-Phase'
      topRoas = 'Multi-Geo'
    }

    return { spend: spendLabel, avgCplDrop, topRoas }
  }, [selectedIndustry])

  return (
    <div className="pt-28 pb-16 sm:pt-36 sm:pb-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="max-w-2xl mb-8 sm:mb-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-text-primary leading-tight mb-3 sm:mb-4">
          Ten campaigns &amp; frameworks, with what actually happened.
        </h1>
        <p className="text-base text-text-muted leading-relaxed">
          The situation going in, what I changed, and the before-and-after numbers —
          not a highlight reel.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8 pb-8 border-b border-slate-200">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by brand or industry..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-full text-sm text-text-primary placeholder-slate-400 focus:outline-none focus:border-accent focus:ring-2 focus:ring-blue-100 shadow-sm"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {industriesList.map((ind) => (
            <button
              key={ind}
              onClick={() => setSelectedIndustry(ind)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedIndustry === ind
                  ? 'bg-accent text-white shadow-sm shadow-blue-500/20'
                  : 'bg-white border border-slate-200 text-text-muted hover:text-accent hover:border-blue-200'
              }`}
            >
              {ind}
            </button>
          ))}
        </div>
      </div>

      {/* Dynamic Aggregate Metric Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-sm mb-8 animate-in fade-in duration-200">
        <div className="p-2">
          <span className="text-[11px] font-mono text-text-subtle uppercase block mb-0.5">Matched Records</span>
          <div className="text-lg sm:text-xl font-heading font-bold text-text-primary">
            {filteredCaseStudies.length} {filteredCaseStudies.length === 1 ? 'Study' : 'Studies'}
          </div>
          <span className="text-[10px] text-text-subtle">Category: {selectedIndustry}</span>
        </div>

        <div className="p-2">
          <span className="text-[11px] font-mono text-text-subtle uppercase block mb-0.5">Ad Spend Managed</span>
          <div className="text-lg sm:text-xl font-heading font-bold text-accent">
            {dynamicMetrics.spend}
          </div>
          <span className="text-[10px] text-emerald-600 font-medium">● 100% Client Managed</span>
        </div>

        <div className="p-2">
          <span className="text-[11px] font-mono text-text-subtle uppercase block mb-0.5">Average CPA Drop</span>
          <div className="text-lg sm:text-xl font-heading font-bold text-emerald-600">
            {dynamicMetrics.avgCplDrop}
          </div>
          <span className="text-[10px] text-text-subtle">Post-Audit Turnaround</span>
        </div>

        <div className="p-2">
          <span className="text-[11px] font-mono text-text-subtle uppercase block mb-0.5">Peak ROAS / Impact</span>
          <div className="text-lg sm:text-xl font-heading font-bold text-text-primary">
            {dynamicMetrics.topRoas}
          </div>
          <span className="text-[10px] text-accent font-medium">Revenue Multiplier</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {filteredCaseStudies.map((cs) => (
          <Link
            key={cs.slug}
            href={`/case-studies/${cs.slug}`}
            className="group relative p-7 sm:p-8 rounded-2xl bg-white border border-slate-200/80 hover:border-blue-300 transition-all duration-300 flex flex-col justify-between shadow-card hover:shadow-card-hover"
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <h2 className="text-xl sm:text-2xl font-heading font-bold text-text-primary group-hover:text-accent transition-colors">
                    {cs.brand}
                  </h2>
                  <div className="text-xs font-medium text-text-subtle mt-0.5">
                    {cs.subtitle || cs.industry} · {cs.duration}
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-accent shrink-0">
                  {cs.industry}
                </span>
              </div>

              <p className="text-sm text-text-muted leading-relaxed mt-4 line-clamp-3">
                {cs.challenge}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
              <div className="grid grid-cols-2 gap-6 flex-1">
                {cs.kpis.slice(0, 2).map((kpi, idx) => (
                  <div key={idx}>
                    <div className="text-xl font-heading font-bold text-accent">
                      {kpi.change}
                    </div>
                    <div className="text-xs text-text-subtle leading-tight mt-0.5">
                      {kpi.metric}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-2.5 rounded-full bg-slate-50 group-hover:bg-accent group-hover:text-white text-text-muted transition-all shrink-0">
                <ArrowRight size={16} />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filteredCaseStudies.length === 0 && (
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 p-8">
          <p className="text-text-muted text-base mb-4 font-medium">No case studies match that filter.</p>
          <button
            onClick={() => {
              setSearchQuery('')
              setSelectedIndustry('All')
            }}
            className="px-5 py-2 bg-accent text-white rounded-full text-sm font-semibold hover:bg-accent-dark transition-colors"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}
