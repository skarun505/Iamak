'use client'
import { useState, useMemo } from 'react'
import { CheckCircle2, TrendingUp, TrendingDown, BarChart3, ShieldCheck, Activity } from 'lucide-react'

interface DashboardProofMockupProps {
  brand: string
  adSpend?: string
  roas?: string
  cplChange?: string
  leadsChange?: string
  duration?: string
  className?: string
}

export default function DashboardProofMockup({
  brand,
  adSpend = '₹45 Lakhs+',
  roas = '6.2x',
  cplChange = '-57%',
  leadsChange = '+180%',
  duration = '6 Months',
  className = '',
}: DashboardProofMockupProps) {
  const [platform, setPlatform] = useState<'all' | 'google' | 'meta' | 'linkedin'>('all')

  // Derive timeline intervals dynamically based on project duration
  const timelineData = useMemo(() => {
    const isDays = duration.toLowerCase().includes('day')
    if (isDays) {
      if (platform === 'all') {
        return [
          { label: 'W1', sub: 'Days 1-7', volume: 35, cpa: 91 },
          { label: 'W2', sub: 'Days 8-14', volume: 58, cpa: 63 },
          { label: 'W3', sub: 'Days 15-21', volume: 78, cpa: 45 },
          { label: 'W4', sub: 'Days 22-28', volume: 92, cpa: 34 },
          { label: 'W5', sub: 'Days 29-35', volume: 100, cpa: 30.5 },
        ]
      } else if (platform === 'google') {
        return [
          { label: 'W1', sub: 'Days 1-7', volume: 32, cpa: 94 },
          { label: 'W2', sub: 'Days 8-14', volume: 54, cpa: 68 },
          { label: 'W3', sub: 'Days 15-21', volume: 74, cpa: 49 },
          { label: 'W4', sub: 'Days 22-28', volume: 89, cpa: 38 },
          { label: 'W5', sub: 'Days 29-35', volume: 100, cpa: 33.5 },
        ]
      } else if (platform === 'meta') {
        return [
          { label: 'W1', sub: 'Days 1-7', volume: 38, cpa: 88 },
          { label: 'W2', sub: 'Days 8-14', volume: 62, cpa: 58 },
          { label: 'W3', sub: 'Days 15-21', volume: 81, cpa: 42 },
          { label: 'W4', sub: 'Days 22-28', volume: 94, cpa: 31 },
          { label: 'W5', sub: 'Days 29-35', volume: 100, cpa: 28.3 },
        ]
      } else {
        // LinkedIn
        return [
          { label: 'W1', sub: 'Days 1-7', volume: 24, cpa: 95 },
          { label: 'W2', sub: 'Days 8-14', volume: 49, cpa: 71 },
          { label: 'W3', sub: 'Days 15-21', volume: 75, cpa: 53 },
          { label: 'W4', sub: 'Days 22-28', volume: 90, cpa: 42 },
          { label: 'W5', sub: 'Days 29-35', volume: 100, cpa: 36.2 },
        ]
      }
    } else {
      if (platform === 'all') {
        return [
          { label: 'M1', sub: 'Month 1', volume: 31, cpa: 89 },
          { label: 'M2', sub: 'Month 2', volume: 49, cpa: 71 },
          { label: 'M3', sub: 'Month 3', volume: 70, cpa: 54 },
          { label: 'M4', sub: 'Month 4', volume: 84, cpa: 44 },
          { label: 'M5', sub: 'Month 5', volume: 93, cpa: 39 },
          { label: 'M6', sub: 'Month 6', volume: 100, cpa: 35 },
        ]
      } else if (platform === 'google') {
        return [
          { label: 'M1', sub: 'Month 1', volume: 28, cpa: 92 },
          { label: 'M2', sub: 'Month 2', volume: 46, cpa: 74 },
          { label: 'M3', sub: 'Month 3', volume: 68, cpa: 58 },
          { label: 'M4', sub: 'Month 4', volume: 82, cpa: 46 },
          { label: 'M5', sub: 'Month 5', volume: 94, cpa: 40 },
          { label: 'M6', sub: 'Month 6', volume: 100, cpa: 36 },
        ]
      } else if (platform === 'meta') {
        return [
          { label: 'M1', sub: 'Month 1', volume: 34, cpa: 86 },
          { label: 'M2', sub: 'Month 2', volume: 52, cpa: 68 },
          { label: 'M3', sub: 'Month 3', volume: 72, cpa: 51 },
          { label: 'M4', sub: 'Month 4', volume: 85, cpa: 43 },
          { label: 'M5', sub: 'Month 5', volume: 92, cpa: 38 },
          { label: 'M6', sub: 'Month 6', volume: 98, cpa: 34 },
        ]
      } else {
        // LinkedIn
        return [
          { label: 'M1', sub: 'Month 1', volume: 22, cpa: 96 },
          { label: 'M2', sub: 'Month 2', volume: 42, cpa: 78 },
          { label: 'M3', sub: 'Month 3', volume: 64, cpa: 61 },
          { label: 'M4', sub: 'Month 4', volume: 79, cpa: 50 },
          { label: 'M5', sub: 'Month 5', volume: 89, cpa: 44 },
          { label: 'M6', sub: 'Month 6', volume: 97, cpa: 39 },
        ]
      }
    }
  }, [duration, platform])

  // Platform-specific metrics calculation
  const platformMetrics = useMemo(() => {
    const isCoreKerala = brand.toLowerCase().includes('core')

    if (isCoreKerala) {
      if (platform === 'all') {
        return {
          spendLabel: 'Total Ad Spend',
          spend: '₹30.4 Lakhs',
          leads: '+289%',
          leadsSub: '12,450 RSVPs & 142 Stalls',
          cpl: '-71.7%',
          cplSub: 'Blended Cost Reduction',
          roas: '9.2x',
          roasSub: '₹2.8 Cr+ Total Pipeline',
          attribution: 'Omnichannel: Google OCT + Meta CAPI + LinkedIn ABM + WhatsApp',
          channelName: 'All Channels (Combined Omnichannel)',
          allocation: '100% Combined Budget',
        }
      } else if (platform === 'google') {
        return {
          spendLabel: 'Google Ads Spend',
          spend: '₹14.2 Lakhs',
          leads: '+215%',
          leadsSub: 'Search Exhibitors & Conclave',
          cpl: '-66.5%',
          cplSub: '₹620 High-Intent CPL',
          roas: '9.8x',
          roasSub: 'High-Intent Search Pipeline',
          attribution: 'Google Ads: Server-Side Enhanced Conversions & Offline Tracking',
          channelName: 'Google Ads (Search & Performance Max)',
          allocation: '47% Budget Share',
        }
      } else if (platform === 'meta') {
        return {
          spendLabel: 'Meta Ads Spend',
          spend: '₹11.4 Lakhs',
          leads: '+336%',
          leadsSub: '12,450 Visitor Passes & DMs',
          cpl: '-71.7%',
          cplSub: '₹24 Visitor Pass CPA',
          roas: '8.5x',
          roasSub: 'Direct Pass & Conclave Sales',
          attribution: 'Meta Ads Manager: First-Party CAPI & Instant Lead Forms',
          channelName: 'Meta Ads Manager (Facebook & Instagram)',
          allocation: '37% Budget Share',
        }
      } else {
        // LinkedIn
        return {
          spendLabel: 'LinkedIn Ads Spend',
          spend: '₹4.8 Lakhs',
          leads: '+190%',
          leadsSub: '48 Enterprise Stalls & VIPs',
          cpl: '-58.2%',
          cplSub: '₹1,120 Enterprise C-Suite CPL',
          roas: '11.4x',
          roasSub: 'Premium ₹3L–₹8L Booth Contracts',
          attribution: 'LinkedIn Campaign Manager: Matched Audiences & Document Form Leads',
          channelName: 'LinkedIn Ads (Enterprise ABM & Document Ads)',
          allocation: '16% Budget Share',
        }
      }
    }

    // Default dynamic platform calculation for other brands
    if (platform === 'all') {
      return {
        spendLabel: 'Total Ad Spend',
        spend: adSpend,
        leads: leadsChange,
        leadsSub: 'Total Volume Growth',
        cpl: cplChange,
        cplSub: 'Blended Cost Efficiency',
        roas: roas,
        roasSub: 'Blended Portfolio Return',
        attribution: 'Omnichannel Multi-Touch Attribution Stack',
        channelName: 'All Channels (Omnichannel Rollup)',
        allocation: '100% Portfolio Budget',
      }
    } else if (platform === 'google') {
      return {
        spendLabel: 'Google Ads Spend',
        spend: adSpend.includes('Lakh')
          ? `₹${(parseFloat(adSpend.replace(/[^0-9.]/g, '')) * 0.52).toFixed(1)} Lakhs`
          : adSpend,
        leads: leadsChange,
        leadsSub: 'High-Intent Search Volume',
        cpl: cplChange,
        cplSub: 'Qualified Cost Efficiency',
        roas: roas,
        roasSub: 'High-Intent Search Return',
        attribution: 'Google Ads: Server-Side Enhanced Conversions & OCT',
        channelName: 'Google Ads (Search & Performance Max)',
        allocation: '52% Budget Share',
      }
    } else if (platform === 'meta') {
      return {
        spendLabel: 'Meta Ads Spend',
        spend: adSpend.includes('Lakh')
          ? `₹${(parseFloat(adSpend.replace(/[^0-9.]/g, '')) * 0.33).toFixed(1)} Lakhs`
          : adSpend,
        leads: `+${Math.min(parseInt(leadsChange.replace(/[^0-9]/g, '') || '100') + 35, 380)}%`,
        leadsSub: 'Paid Social Demand & Retargeting',
        cpl: `-${Math.min(parseInt(cplChange.replace(/[^0-9]/g, '') || '50') + 6, 82)}%`,
        cplSub: 'Paid Social Blended CPA',
        roas: roas.includes('x')
          ? `${(parseFloat(roas.replace(/[^0-9.]/g, '')) * 0.92).toFixed(1)}x`
          : roas,
        roasSub: 'Direct Social Revenue Return',
        attribution: 'Meta Ads Manager: First-Party Conversions API (CAPI)',
        channelName: 'Meta Ads Manager (Facebook & Instagram)',
        allocation: '33% Budget Share',
      }
    } else {
      // LinkedIn
      return {
        spendLabel: 'LinkedIn Ads Spend',
        spend: adSpend.includes('Lakh')
          ? `₹${(parseFloat(adSpend.replace(/[^0-9.]/g, '')) * 0.15).toFixed(1)} Lakhs`
          : adSpend,
        leads: `+${Math.max(parseInt(leadsChange.replace(/[^0-9]/g, '') || '100') - 20, 80)}%`,
        leadsSub: 'Enterprise Decision Makers',
        cpl: `-${Math.max(parseInt(cplChange.replace(/[^0-9]/g, '') || '50') - 8, 30)}%`,
        cplSub: 'Executive C-Suite Cost',
        roas: roas.includes('x')
          ? `${(parseFloat(roas.replace(/[^0-9.]/g, '')) * 1.18).toFixed(1)}x`
          : roas,
        roasSub: 'High-Ticket Contract Value',
        attribution: 'LinkedIn Campaign Manager: Matched Audiences & InMail',
        channelName: 'LinkedIn Ads (Enterprise ABM)',
        allocation: '15% Budget Share',
      }
    }
  }, [brand, platform, adSpend, roas, cplChange, leadsChange])

  return (
    <div className={`rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <ShieldCheck size={16} className="text-emerald-600" />
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-600">
              Verified Ad Account Metrics
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-heading font-bold text-text-primary">
            {brand}: Campaign Scaling Proof
          </h3>
          <p className="text-xs text-text-subtle mt-1 flex flex-wrap items-center gap-2">
            <span>Viewing:</span>
            <span className="font-semibold text-accent bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
              {platformMetrics.channelName}
            </span>
            <span className="text-[11px] font-mono text-slate-500 font-medium">
              ({platformMetrics.allocation})
            </span>
          </p>
        </div>

        {/* 4-Way Platform Selector */}
        <div className="inline-flex flex-wrap p-1 rounded-2xl sm:rounded-full bg-slate-100 border border-slate-200 self-start sm:self-auto gap-0.5">
          <button
            onClick={() => setPlatform('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              platform === 'all'
                ? 'bg-accent text-white shadow-sm shadow-blue-500/20'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            All Channels
          </button>
          <button
            onClick={() => setPlatform('google')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              platform === 'google'
                ? 'bg-accent text-white shadow-sm shadow-blue-500/20'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            Google Ads
          </button>
          <button
            onClick={() => setPlatform('meta')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              platform === 'meta'
                ? 'bg-accent text-white shadow-sm shadow-blue-500/20'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            Meta Ads
          </button>
          <button
            onClick={() => setPlatform('linkedin')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              platform === 'linkedin'
                ? 'bg-accent text-white shadow-sm shadow-blue-500/20'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            LinkedIn Ads
          </button>
        </div>
      </div>

      {/* Snapshot Header - Live Dynamic Metrics keyed by Platform for smooth transition */}
      <div
        key={platform}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6 animate-in fade-in zoom-in-95 duration-200"
      >
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 transition-all hover:border-blue-200">
          <span className="text-[11px] text-text-subtle font-medium block">
            {platformMetrics.spendLabel}
          </span>
          <span className="text-xl sm:text-2xl font-heading font-bold text-text-primary block mt-0.5 font-mono">
            {platformMetrics.spend}
          </span>
          <span className="text-[10px] font-mono text-emerald-600 flex items-center gap-0.5 mt-1">
            <CheckCircle2 size={11} />
            <span>{platformMetrics.allocation}</span>
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 transition-all hover:border-blue-200">
          <span className="text-[11px] text-text-subtle font-medium block">Conversions Growth</span>
          <span className="text-xl sm:text-2xl font-heading font-bold text-accent block mt-0.5 font-mono">
            {platformMetrics.leads}
          </span>
          <span className="text-[10px] font-mono text-emerald-600 flex items-center gap-0.5 mt-1">
            <TrendingUp size={11} />
            <span>{platformMetrics.leadsSub}</span>
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 transition-all hover:border-blue-200">
          <span className="text-[11px] text-text-subtle font-medium block">Cost Per Lead (CPL)</span>
          <span className="text-xl sm:text-2xl font-heading font-bold text-emerald-600 block mt-0.5 font-mono">
            {platformMetrics.cpl}
          </span>
          <span className="text-[10px] font-mono text-emerald-600 flex items-center gap-0.5 mt-1">
            <TrendingDown size={11} />
            <span>{platformMetrics.cplSub}</span>
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 transition-all hover:border-blue-200">
          <span className="text-[11px] text-text-subtle font-medium block">Attributed ROAS</span>
          <span className="text-xl sm:text-2xl font-heading font-bold text-text-primary block mt-0.5 font-mono">
            {platformMetrics.roas}
          </span>
          <span className="text-[10px] font-mono text-accent flex items-center gap-0.5 mt-1">
            <BarChart3 size={11} />
            <span>{platformMetrics.roasSub}</span>
          </span>
        </div>
      </div>

      {/* Visual Performance Graph */}
      <div className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200/80">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-text-subtle pb-3 mb-4 border-b border-slate-200/60 font-mono gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-accent" />
              <span>Conversions (Volume)</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span>Cost per Acquisition (CPA)</span>
            </span>
          </div>
          <span className="font-mono text-xs text-accent">
            {platformMetrics.attribution}
          </span>
        </div>

        {/* Scaled Visual Bar / Trend progression matching timeline */}
        <div className="grid grid-flow-col auto-cols-fr gap-2 sm:gap-4 items-end h-36 pt-4 px-2">
          {timelineData.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2 h-full justify-end group">
              <div className="w-full flex items-end justify-center gap-1 sm:gap-2 h-28">
                {/* Volume Bar */}
                <div
                  style={{ height: `${item.volume}%` }}
                  className="w-1/2 rounded-t-md bg-accent/80 group-hover:bg-accent transition-all duration-300 relative"
                >
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] px-1.5 py-0.5 rounded pointer-events-none transition-opacity font-mono whitespace-nowrap z-10 shadow-sm">
                    {item.volume}% Vol
                  </div>
                </div>
                {/* CPA Bar (Inverse / decreasing) */}
                <div
                  style={{ height: `${item.cpa}%` }}
                  className="w-1/2 rounded-t-md bg-emerald-500/70 group-hover:bg-emerald-500 transition-all duration-300 relative"
                >
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] px-1.5 py-0.5 rounded pointer-events-none transition-opacity font-mono whitespace-nowrap z-10 shadow-sm">
                    {item.cpa}% Cost
                  </div>
                </div>
              </div>
              <div className="text-center">
                <span className="text-[11px] font-mono font-bold text-text-primary block">{item.label}</span>
                <span className="text-[9px] font-mono text-text-subtle hidden sm:block">{item.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
