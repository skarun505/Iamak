'use client'
import { useState, useEffect } from 'react'
import { MessageCircle, Calendar, Mail, Check, X, ArrowUpRight } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

export default function FloatingAvailabilityDock() {
  const [isOpen, setIsOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 1200)
    return () => clearTimeout(timer)
  }, [])

  const copyEmail = async () => {
    const email = 'skarunkumar460@gmail.com'
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(email)
      } else {
        throw new Error('Clipboard API unavailable')
      }
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = email
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.focus()
      textarea.select()
      try {
        document.execCommand('copy')
      } catch {
        // ignore
      }
      document.body.removeChild(textarea)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-5 right-5 z-40 print:hidden">
      {isOpen && (
        <div className="mb-3 w-[calc(100vw-40px)] sm:w-80 rounded-2xl bg-white border border-slate-200 p-5 shadow-2xl animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-heading font-bold text-text-primary">
                Available for New Accounts
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-md text-text-subtle hover:text-text-primary hover:bg-slate-100 transition-colors"
              aria-label="Close dock"
            >
              <X size={15} />
            </button>
          </div>

          <p className="text-xs text-text-muted leading-relaxed mb-4">
            Direct access to Arunkumar. Open to select performance marketing retainers, audits &amp; full-time growth roles.
          </p>

          <div className="space-y-2">
            <a
              href="https://wa.me/916380640087?text=Hi%20Arunkumar,%20I'm%20interested%20in%20discussing%20a%20paid%20media%20project%20or%20role."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: 'floating_dock' })}
              className="w-full py-2.5 px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-between transition-all shadow-sm shadow-emerald-600/20"
            >
              <div className="flex items-center gap-2">
                <MessageCircle size={15} />
                <span>Chat on WhatsApp</span>
              </div>
              <ArrowUpRight size={13} />
            </a>

            <a
              href="https://cal.com/arunkumar-sathishkumar/30min"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('book_call_click', { source: 'floating_dock' })}
              className="w-full py-2.5 px-3.5 rounded-xl bg-accent hover:bg-accent-dark text-white text-xs font-semibold flex items-center justify-between transition-all shadow-sm shadow-blue-500/20"
            >
              <div className="flex items-center gap-2">
                <Calendar size={15} />
                <span>Book 30-Min Strategy Call</span>
              </div>
              <ArrowUpRight size={13} />
            </a>

            <button
              onClick={copyEmail}
              className="w-full py-2 px-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-text-primary text-xs font-medium flex items-center justify-between transition-colors"
            >
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-text-subtle" />
                <span>skarunkumar460@gmail.com</span>
              </div>
              <span className="text-[11px] text-accent font-semibold">
                {copied ? 'Copied!' : 'Copy'}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Trigger Pill */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 shadow-xl hover:shadow-2xl hover:border-blue-300 transition-all text-xs font-semibold text-text-primary"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
        </span>
        <span>Available for Q3/Q4 Roles</span>
        <span className="text-[11px] font-mono text-accent ml-0.5 group-hover:translate-x-0.5 transition-transform">
          {isOpen ? '✕' : '💬'}
        </span>
      </button>
    </div>
  )
}
