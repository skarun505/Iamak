import SectionHeading from '@/components/ui/SectionHeading'

const PRINCIPLES = [
  {
    title: 'Impressions don’t pay salaries',
    desc: 'I judge a campaign on qualified pipeline and cost per acquisition, not reach or CTR.',
  },
  {
    title: 'Slow follow-up kills good leads',
    desc: 'A great ad means nothing if a lead waits a day for a callback — so I automate the handoff.',
  },
  {
    title: 'Creative goes stale on a schedule',
    desc: 'I keep a steady rhythm of new hooks and angles so performance doesn’t quietly decay.',
  },
  {
    title: 'If you can’t track it, you can’t trust it',
    desc: 'Server-side tracking first, because browser pixels alone lose too much of the picture now.',
  },
]

export default function Philosophy() {
  return (
    <section className="py-14 sm:py-20 md:py-28 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How I think about the work"
          title="A short list of things I actually believe."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {PRINCIPLES.map((p, idx) => (
            <div
              key={p.title}
              className="p-5 sm:p-7 rounded-2xl bg-white border border-slate-200/80 shadow-card flex items-start gap-3.5 sm:gap-4"
            >
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-blue-50 text-accent font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                0{idx + 1}
              </span>
              <div className="space-y-1 sm:space-y-1.5">
                <h3 className="text-base sm:text-lg font-heading font-bold text-text-primary">{p.title}</h3>
                <p className="text-xs sm:text-sm text-text-muted leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
