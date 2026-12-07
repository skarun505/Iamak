import { KPIItem } from '@/data/caseStudies'

interface KPITableProps {
  kpis: KPIItem[]
}

export default function KPITable({ kpis }: KPITableProps) {
  return (
    <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-card">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[480px]">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500">
              <th className="py-3.5 px-5">Metric</th>
              <th className="py-3.5 px-5">Before</th>
              <th className="py-3.5 px-5">After</th>
              <th className="py-3.5 px-5 text-right">Change</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {kpis.map((kpi) => (
              <tr key={kpi.metric} className="hover:bg-blue-50/30 transition-colors">
                <td className="py-4 px-5 text-text-primary font-semibold">{kpi.metric}</td>
                <td className="py-4 px-5 font-mono text-text-muted">{kpi.before}</td>
                <td className="py-4 px-5 font-mono text-text-primary font-bold">{kpi.after}</td>
                <td className="py-4 px-5 font-mono text-accent text-right font-bold">{kpi.change}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
