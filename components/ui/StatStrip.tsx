import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { STATS, getStats } from '@/data/stats'
import { cn } from '@/lib/utils'

interface StatStripProps {
  ids?: string[]
  className?: string
}

const GRID_COLS: Record<number, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-3',
  4: 'sm:grid-cols-4',
  5: 'sm:grid-cols-5',
  6: 'sm:grid-cols-6',
}

export default function StatStrip({ ids, className = '' }: StatStripProps) {
  const stats = ids ? getStats(ids) : STATS.slice(0, 4)
  const isThreeStats = stats.length === 3

  return (
    <div
      className={cn(
        'p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-card',
        className
      )}
    >
      <div
        className={cn(
          'grid gap-4 sm:gap-0',
          isThreeStats
            ? 'grid-cols-1 sm:grid-cols-3'
            : stats.length === 2
            ? 'grid-cols-2'
            : 'grid-cols-2 sm:grid-cols-4'
        )}
      >
        {stats.map((stat, idx) => (
          <div
            key={stat.id}
            className={cn(
              'flex flex-col justify-start',
              idx > 0 && 'sm:border-l sm:border-slate-100 sm:pl-6',
              idx < stats.length - 1 && 'sm:pr-6',
              idx > 0 && !isThreeStats && idx % 2 === 1 && 'border-l border-slate-100 pl-4 sm:border-l-0 sm:pl-0',
              idx > 0 && isThreeStats && 'border-t sm:border-t-0 border-slate-100 pt-3 sm:pt-0'
            )}
          >
            <AnimatedCounter
              value={stat.value}
              prefix={stat.prefix}
              suffix={stat.suffix}
              decimals={stat.decimals}
              className="text-xl sm:text-2xl md:text-3xl font-heading text-accent block font-extrabold"
            />
            <div className="text-[11px] sm:text-xs text-text-subtle font-medium mt-1 leading-snug">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
