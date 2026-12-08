'use client'
import { useState, useEffect } from 'react'
import { Calendar, ArrowUpRight, Check, X } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

interface BookingButtonProps {
  label?: string
  calLink?: string
  className?: string
  variant?: 'primary' | 'outline'
}

export default function BookingButton({
  label = 'Book a call',
  calLink = 'https://cal.com/arunkumar-sathishkumar/30min',
  className = '',
  variant = 'primary'
}: BookingButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [showEmbed, setShowEmbed] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const variantStyles = {
    primary: 'bg-accent hover:bg-accent-dark text-white font-semibold shadow-md shadow-blue-500/20',
    outline: 'border border-border hover:border-accent hover:text-accent text-text-primary bg-white shadow-sm',
  }[variant]

  return (
    <>
      <button
        onClick={() => {
          trackEvent('book_call_open', { label })
          setShowEmbed(false)
          setIsOpen(true)
        }}
        className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold transition-all ${variantStyles} ${className}`}
      >
        <span>{label}</span>
        <ArrowUpRight size={14} />
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsOpen(false)
          }}
        >
          <div
            className={`relative w-full ${
              showEmbed ? 'max-w-2xl' : 'max-w-md'
            } rounded-2xl bg-white border border-border p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 duration-200 transition-all`}
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-5 right-5 p-1.5 rounded-full text-text-subtle hover:text-text-primary hover:bg-slate-100 transition-colors"
              aria-label="Close dialog"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-100">
                <Calendar size={20} className="text-accent" />
              </div>
              <div>
                <h3 className="text-lg font-heading text-text-primary">
                  30-minute consultation
                </h3>
                <p className="text-xs text-text-muted">
                  A direct review of your account and growth bottlenecks.
                </p>
              </div>
            </div>

            {showEmbed ? (
              <div className="space-y-3">
                <div className="w-full h-[460px] rounded-xl overflow-hidden border border-border bg-slate-50">
                  <iframe
                    src={`${calLink}?embed=true`}
                    title="Schedule a 30-minute consultation with Arunkumar Sathishkumar"
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-text-muted">
                  <button
                    type="button"
                    onClick={() => setShowEmbed(false)}
                    className="hover:text-text-primary underline"
                  >
                    Back
                  </button>
                  <a
                    href={calLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('book_call_click', { label, mode: 'new_tab' })}
                    className="inline-flex items-center gap-1 text-accent hover:underline font-medium"
                  >
                    <span>Open in new tab</span>
                    <ArrowUpRight size={12} />
                  </a>
                </div>
              </div>
            ) : (
              <>
                <div className="space-y-2.5 my-6 py-4 border-y border-border-subtle">
                  {[
                    'A quick look at what your paid channels are doing today',
                    'Whether full-time, advisory, or a retainer engagement fits best',
                    'A few high-impact fixes you could apply immediately',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-xs text-text-muted">
                      <Check size={14} className="text-accent shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent('book_call_click', { label, mode: 'inline_embed' })
                      setShowEmbed(true)
                    }}
                    className="flex-1 py-3 px-5 bg-accent hover:bg-accent-dark text-white text-xs font-semibold rounded-full flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-500/20"
                  >
                    <span>Pick a time</span>
                    <Calendar size={14} />
                  </button>
                  <a
                    href={calLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('book_call_click', { label, mode: 'new_tab' })}
                    className="py-3 px-5 border border-border hover:border-slate-400 text-text-primary text-xs font-semibold rounded-full flex items-center justify-center gap-2 transition-colors bg-white"
                  >
                    <span>New tab</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}
