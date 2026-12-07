interface FunnelItem {
  stage: 'Top of Funnel (Awareness)' | 'Middle of Funnel (Consideration)' | 'Bottom of Funnel (Conversion)'
  description: string
  tactics: string[]
  channels: string[]
}

interface FunnelDiagramProps {
  funnel: FunnelItem[]
}

const STAGE_LABELS: Record<FunnelItem['stage'], string> = {
  'Top of Funnel (Awareness)': 'Awareness',
  'Middle of Funnel (Consideration)': 'Consideration',
  'Bottom of Funnel (Conversion)': 'Conversion',
}

export default function FunnelDiagram({ funnel }: FunnelDiagramProps) {
  return (
    <div className="divide-y divide-border-subtle border-t border-b border-border">
      {funnel.map((step) => (
        <div key={step.stage} className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-2">
            <span className="text-sm font-heading text-text-primary">{STAGE_LABELS[step.stage]}</span>
          </div>
          <div className="md:col-span-5">
            <p className="text-sm text-text-muted leading-relaxed mb-2">{step.description}</p>
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-text-subtle">
              {step.channels.map((ch) => (
                <span key={ch}>{ch}</span>
              ))}
            </div>
          </div>
          <ul className="md:col-span-5 space-y-1.5">
            {step.tactics.map((tactic) => (
              <li key={tactic} className="text-xs text-text-muted leading-relaxed">
                {tactic}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
