'use client'
import { useState } from 'react'
import { KPIItem } from '@/data/caseStudies'
import { CheckCircle2, AlertCircle, ArrowRight, Zap, RefreshCcw } from 'lucide-react'

interface BeforeAfterToggleProps {
  brand: string
  duration?: string
  kpis: KPIItem[]
  challenges: string[]
  optimizations: string[]
  className?: string
}

export default function BeforeAfterToggle({
  brand,
  duration = '90 Days',
  kpis,
  challenges,
  optimizations,
  className = '',
}: BeforeAfterToggleProps) {
  const [activeTab, setActiveTab] = useState<'before' | 'after'>('after')

  const durationClean = duration.replace(/^(after|within)\s+/i, '')
  const afterLabel = `After ${durationClean}`

  return (
    <div className={`rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-accent mb-1">
            Turnaround Architecture
          </div>
          <h3 className="text-xl sm:text-2xl font-heading font-bold text-text-primary">
            {brand}: Before vs. After ({durationClean})
          </h3>
        </div>

        {/* Tab Switcher */}
        <div className="inline-flex p-1 rounded-full bg-slate-100 border border-slate-200 self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('before')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeTab === 'before'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            Before Audit
          </button>
          <button
            onClick={() => setActiveTab('after')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeTab === 'after'
                ? 'bg-accent text-white shadow-sm shadow-blue-500/20'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            {afterLabel}
          </button>
        </div>
      </div>

      {activeTab === 'before' ? (
        <div className="pt-6 space-y-6 animate-in fade-in duration-300">
          <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-100 flex items-start gap-3">
            <AlertCircle size={18} className="text-rose-600 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-semibold uppercase font-mono tracking-wider text-rose-700">
                Legacy Baseline Setup
              </div>
              <p className="text-xs sm:text-sm text-rose-950/80 leading-relaxed mt-1">
                Account was suffering from untracked ad leaks, generic search queries burning budget, and delayed manual sales follow-up.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {kpis.slice(0, 4).map((kpi, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <span className="text-[11px] font-medium text-text-subtle block mb-1">
                  {kpi.metric} (Old)
                </span>
                <span className="text-xl sm:text-2xl font-heading font-bold text-slate-700 block">
                  {kpi.before}
                </span>
                <span className="text-[10px] font-mono font-medium text-rose-600 mt-0.5 inline-block">
                  Baseline Bottleneck
                </span>
              </div>
            ))}
          </div>

          <div>
            <h4 className="text-xs uppercase font-mono font-semibold tracking-wider text-text-subtle mb-3">
              Root Causes Identified During Audit:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {challenges.map((c, i) => (
                <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 text-xs text-text-muted">
                  <span className="w-4 h-4 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 font-bold text-[10px]">
                    ✕
                  </span>
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="pt-6 space-y-6 animate-in fade-in duration-300">
          <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 flex items-start gap-3">
            <Zap size={18} className="text-accent shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-semibold uppercase font-mono tracking-wider text-accent">
                Re-engineered Acquisition Engine
              </div>
              <p className="text-xs sm:text-sm text-text-primary leading-relaxed mt-1">
                Restructured ad groups into exact-match single themes, deployed instant WhatsApp routing, and instituted weekly creative refreshes.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {kpis.slice(0, 4).map((kpi, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-blue-50/40 border border-blue-100 shadow-sm">
                <span className="text-[11px] font-medium text-text-subtle block mb-1">
                  {kpi.metric} (Verified)
                </span>
                <span className="text-xl sm:text-2xl font-heading font-bold text-accent block">
                  {kpi.after}
                </span>
                <span className="text-xs font-mono font-bold text-emerald-600 mt-0.5 inline-flex items-center gap-1">
                  <span>{kpi.change}</span>
                  <span className="text-[10px]">lift</span>
                </span>
              </div>
            ))}
          </div>

          <div>
            <h4 className="text-xs uppercase font-mono font-semibold tracking-wider text-text-subtle mb-3">
              Key Systematic Upgrades Implemented:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {optimizations.map((opt, i) => (
                <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-text-primary">
                  <CheckCircle2 size={15} className="text-accent shrink-0 mt-0.5" />
                  <span>{opt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
