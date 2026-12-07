'use client'
import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Calculator, ArrowRight, ShieldAlert, Sparkles, TrendingUp } from 'lucide-react'

interface IndustryBenchmark {
  id: string
  name: string
  wasteRate: number
  cplDrop: number
  avgCpl: number
  roasBoost: string
  unitLabel: string
  pipelineLabel: string
  costMetricName: string
}

const INDUSTRIES: IndustryBenchmark[] = [
  {
    id: 'education',
    name: 'Higher Education',
    wasteRate: 0.32,
    cplDrop: 0.55,
    avgCpl: 1200,
    roasBoost: '+180%',
    unitLabel: 'Enquiries',
    pipelineLabel: 'Extra Student Enquiries',
    costMetricName: 'Target CPL Reduction',
  },
  {
    id: 'realestate',
    name: 'Real Estate & Farmland',
    wasteRate: 0.28,
    cplDrop: 0.48,
    avgCpl: 4500,
    roasBoost: '+239%',
    unitLabel: 'Site Visits',
    pipelineLabel: 'Extra Weekend Visits',
    costMetricName: 'Target Cost/Visit Drop',
  },
  {
    id: 'ecommerce',
    name: 'D2C & E-Commerce',
    wasteRate: 0.24,
    cplDrop: 0.42,
    avgCpl: 350,
    roasBoost: '+125%',
    unitLabel: 'Orders',
    pipelineLabel: 'Extra Online Orders',
    costMetricName: 'Target CPA (Cost/Order) Drop',
  },
  {
    id: 'leadgen',
    name: 'B2B & High-Intent Services',
    wasteRate: 0.35,
    cplDrop: 0.57,
    avgCpl: 1800,
    roasBoost: '+210%',
    unitLabel: 'Qualified Leads',
    pipelineLabel: 'Extra Pipeline Leads',
    costMetricName: 'Target CPL Reduction',
  },
  {
    id: 'qsr',
    name: 'Food, Beverage & Retail',
    wasteRate: 0.26,
    cplDrop: 0.52,
    avgCpl: 220,
    roasBoost: '+175%',
    unitLabel: 'Orders',
    pipelineLabel: 'Extra Customer Orders',
    costMetricName: 'Target Cost/Order Drop',
  },
  {
    id: 'cleantech',
    name: 'Clean Tech & Renewable Energy',
    wasteRate: 0.30,
    cplDrop: 0.60,
    avgCpl: 2400,
    roasBoost: '+280%',
    unitLabel: 'B2B Leads',
    pipelineLabel: 'Extra Delegated / Partner Leads',
    costMetricName: 'Target CPL Reduction',
  },
]

function formatInr(num: number): string {
  if (num >= 10000000) {
    return `₹${(num / 10000000).toFixed(1)} Cr`
  }
  if (num >= 100000) {
    return `₹${(num / 100000).toFixed(1)} Lakhs`
  }
  return `₹${num.toLocaleString('en-IN')}`
}

export default function RoiCalculator({ className = '' }: { className?: string }) {
  const [monthlySpend, setMonthlySpend] = useState<number>(500000) // 5L default
  const [selectedIndustry, setSelectedIndustry] = useState<string>('education')

  const currentBenchmark = useMemo(() => {
    return INDUSTRIES.find((ind) => ind.id === selectedIndustry) || INDUSTRIES[0]
  }, [selectedIndustry])

  const calculated = useMemo(() => {
    const wastedSpend = Math.round(monthlySpend * currentBenchmark.wasteRate)
    const optimizedBudget = monthlySpend - wastedSpend
    const currentLeads = Math.max(1, Math.round(monthlySpend / currentBenchmark.avgCpl))
    const optimizedCpl = Math.round(currentBenchmark.avgCpl * (1 - currentBenchmark.cplDrop))
    const projectedLeads = Math.round(monthlySpend / optimizedCpl)
    const extraLeads = Math.max(0, projectedLeads - currentLeads)

    return {
      wastedSpend,
      optimizedBudget,
      currentLeads,
      projectedLeads,
      extraLeads,
      optimizedCpl,
    }
  }, [monthlySpend, currentBenchmark])

  return (
    <div className={`p-6 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-card ${className}`}>
      <div className="max-w-2xl mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-accent mb-3">
          <Calculator size={14} />
          <span>Interactive Account Modeling</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary mb-2">
          Calculate your recoverable ad spend &amp; lead upside
        </h3>
        <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
          Most Google &amp; Meta accounts waste 20% to 35% of ad spend on untracked match types, cold audiences, and slow follow-ups. See what fixing yours yields.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Controls */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <label className="text-xs uppercase font-mono font-semibold tracking-wider text-text-subtle block mb-2.5">
              Select Your Industry / Vertical
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {INDUSTRIES.map((ind) => (
                <button
                  key={ind.id}
                  onClick={() => setSelectedIndustry(ind.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold text-left transition-all ${
                    selectedIndustry === ind.id
                      ? 'bg-accent text-white shadow-sm shadow-blue-500/20 ring-2 ring-blue-600'
                      : 'bg-slate-50 border border-slate-200/80 text-text-muted hover:border-blue-200 hover:text-accent'
                  }`}
                >
                  {ind.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs uppercase font-mono font-semibold tracking-wider text-text-subtle">
                Monthly Ad Spend
              </label>
              <span className="text-lg sm:text-xl font-heading font-bold text-accent">
                {formatInr(monthlySpend)}
              </span>
            </div>
            <input
              type="range"
              min={100000}
              max={3000000}
              step={50000}
              value={monthlySpend}
              onChange={(e) => setMonthlySpend(Number(e.target.value))}
              className="w-full h-2.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-accent"
            />
            <div className="flex justify-between text-[11px] font-mono text-text-subtle mt-1.5">
              <span>₹1 Lakh</span>
              <span>₹10 Lakhs</span>
              <span>₹20 Lakhs</span>
              <span>₹30 Lakhs+</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 text-xs text-text-muted leading-relaxed flex items-start gap-3">
            <Sparkles size={16} className="text-accent shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-text-primary">Direct Attribution Formula: </span>
              Based on empirical audits across 56+ accounts and 22+ industries. We typically eliminate broad match leakage, deploy 2-step qualification, and connect instant WhatsApp routing within 14 days.
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-6 p-6 sm:p-7 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
              <div className="flex items-center gap-1.5 text-xs text-rose-600 font-semibold mb-1">
                <ShieldAlert size={14} />
                <span>Recoverable Waste / Mo</span>
              </div>
              <div className="text-2xl font-heading font-bold text-rose-600">
                {formatInr(calculated.wastedSpend)}
              </div>
              <div className="text-[11px] text-text-subtle mt-0.5">
                ~{Math.round(currentBenchmark.wasteRate * 100)}% budget leaking today
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold mb-1">
                <TrendingUp size={14} />
                <span>{currentBenchmark.pipelineLabel}</span>
              </div>
              <div className="text-2xl font-heading font-bold text-emerald-600">
                +{calculated.extraLeads.toLocaleString()} {currentBenchmark.unitLabel}
              </div>
              <div className="text-[11px] text-text-subtle mt-0.5">
                at your current budget
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-3">
            <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-100">
              <span className="text-text-subtle">{currentBenchmark.costMetricName}</span>
              <span className="font-heading font-bold text-accent text-sm">
                -{Math.round(currentBenchmark.cplDrop * 100)}% ({formatInr(currentBenchmark.avgCpl)} → {formatInr(calculated.optimizedCpl)})
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-text-subtle">Benchmark ROAS Lift</span>
              <span className="font-heading font-bold text-emerald-600 text-sm">
                {currentBenchmark.roasBoost}
              </span>
            </div>
          </div>

          <div className="pt-1">
            <Link
              href={`/audit?spend=${monthlySpend}&vertical=${selectedIndustry}`}
              className="w-full py-3.5 px-6 rounded-full bg-accent hover:bg-accent-dark text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-500/20"
            >
              <span>Stop Leaking {formatInr(calculated.wastedSpend)} — Request Free Audit</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
