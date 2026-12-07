import { AudienceCategory } from '@/data/caseStudies'

interface AudienceGridProps {
  audiences: AudienceCategory[]
}

export default function AudienceGrid({ audiences }: AudienceGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {audiences.map((aud) => (
        <div key={aud.type}>
          <h4 className="text-sm font-heading text-text-primary mb-3">{aud.type}</h4>
          <ul className="space-y-2">
            {aud.items.map((item, i) => (
              <li key={i} className="text-sm text-text-muted leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
