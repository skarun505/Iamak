import { TimelinePhase } from '@/data/caseStudies'

interface TimelineProps {
  timeline: TimelinePhase[]
}

export default function Timeline({ timeline }: TimelineProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {timeline.map((phase) => (
        <div key={phase.phase} className="border-t border-border pt-4">
          <div className="flex items-baseline justify-between gap-2 mb-2">
            <span className="text-xs font-mono text-accent">{phase.phase}</span>
            <span className="text-xs text-text-subtle">{phase.duration}</span>
          </div>
          <h4 className="text-sm font-heading text-text-primary mb-2">{phase.title}</h4>
          <ul className="space-y-1.5">
            {phase.items.map((item, i) => (
              <li key={i} className="text-xs text-text-muted leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
