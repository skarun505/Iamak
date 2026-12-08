'use client'
import { Printer } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

export default function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => {
        trackEvent('resume_print', { source: 'resume_page' })
        window.print()
      }}
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent hover:bg-accent-dark text-white text-xs sm:text-sm font-semibold transition-colors shadow-sm print:hidden"
    >
      <Printer size={15} />
      <span>Save as PDF / Print</span>
    </button>
  )
}
