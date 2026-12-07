import Link from 'next/link'
import { Check, ArrowRight } from 'lucide-react'

interface PricingCardProps {
  name: string
  price: string
  period?: string
  delivery?: string
  description?: string
  includes: string[]
  highlighted?: boolean
  ctaText?: string
  ctaHref?: string
}

export default function PricingCard({
  name,
  price,
  period = '',
  delivery,
  description,
  includes,
  highlighted = false,
  ctaText = 'Get started',
  ctaHref = '/contact'
}: PricingCardProps) {
  return (
    <div
      className={`relative p-7 sm:p-8 rounded-2xl flex flex-col justify-between bg-white border transition-all duration-300 shadow-sm ${
        highlighted ? 'border-accent shadow-blue-500/10 shadow-lg ring-1 ring-accent' : 'border-border hover:border-slate-300'
      }`}
    >
      {highlighted && (
        <div className="absolute -top-3 left-7 px-3 py-1 bg-accent text-white text-[10px] font-mono font-semibold tracking-wide uppercase rounded-full shadow-sm">
          Recommended
        </div>
      )}

      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-heading text-text-primary">{name}</h3>
          {delivery && (
            <span className="text-xs font-mono font-medium text-accent bg-blue-50 px-2.5 py-0.5 rounded-full">
              {delivery}
            </span>
          )}
        </div>

        {description && (
          <p className="text-xs text-text-muted mb-5 leading-relaxed">
            {description}
          </p>
        )}

        <div className="flex items-baseline gap-1 my-5 pb-5 border-b border-border">
          <span className="text-3xl sm:text-4xl font-heading font-bold text-text-primary">
            {price}
          </span>
          {period && (
            <span className="text-xs font-mono text-text-muted">{period}</span>
          )}
        </div>

        <div className="space-y-3 mb-8">
          {includes.map((feature, i) => (
            <div key={i} className="flex items-start gap-2.5 text-sm text-text-muted">
              <Check size={16} className="text-accent shrink-0 mt-0.5" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>

      <Link
        href={ctaHref}
        className={`w-full py-3 px-5 text-sm font-semibold rounded-full flex items-center justify-center gap-2 transition-all ${
          highlighted
            ? 'bg-accent hover:bg-accent-dark text-white shadow-md shadow-blue-500/20'
            : 'border border-border hover:border-accent hover:text-accent text-text-primary bg-slate-50 hover:bg-white'
        }`}
      >
        <span>{ctaText}</span>
        <ArrowRight size={14} />
      </Link>
    </div>
  )
}
