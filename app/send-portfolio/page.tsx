'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Copy, Check, FileText, ArrowRight } from 'lucide-react'

export default function SendPortfolioPage() {
  const [copied, setCopied] = useState(false)
  const portfolioUrl = 'https://arunkumars.in'

  const handleCopyLink = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(portfolioUrl)
      } else {
        const textArea = document.createElement('textarea')
        textArea.value = portfolioUrl
        document.body.appendChild(textArea)
        textArea.select()
        document.execCommand('copy')
        document.body.removeChild(textArea)
      }
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  const shareText = encodeURIComponent(
    `Arunkumar Sathishkumar's work in performance marketing — 5+ years, ₹10.4Cr+ managed, 56+ brands across 22+ industries: ${portfolioUrl}`
  )

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto space-y-12">
      <div>
        <h1 className="text-4xl sm:text-5xl font-heading text-text-primary leading-tight mb-5">
          Share this with someone.
        </h1>
        <p className="text-base text-text-muted leading-relaxed">
          Passing this along to a hiring manager, founder, or colleague? Here's the link and quick sharing options.
        </p>
      </div>

      <div className="flex items-center gap-2 p-2 bg-surface border border-border rounded-lg">
        <input
          type="text"
          readOnly
          value={portfolioUrl}
          className="w-full bg-transparent px-3 py-1.5 text-sm text-text-primary font-mono focus:outline-none"
        />
        <button
          onClick={handleCopyLink}
          className="px-4 py-2 bg-accent text-black font-semibold text-xs sm:text-sm rounded-md flex items-center gap-1.5 transition-colors hover:bg-accent-dark shrink-0"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        <a
          href={`https://api.whatsapp.com/send?text=${shareText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 border border-border hover:border-text-muted text-sm text-text-primary rounded-md transition-colors"
        >
          Share on WhatsApp
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(portfolioUrl)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 border border-border hover:border-text-muted text-sm text-text-primary rounded-md transition-colors"
        >
          Share on LinkedIn
        </a>
      </div>

      <div className="border-t border-border pt-8 space-y-1">
        <Link
          href="/contact?intent=resume"
          className="flex items-center justify-between py-3 border-b border-border-subtle text-sm text-text-muted hover:text-text-primary transition-colors group"
        >
          <span className="flex items-center gap-2.5">
            <FileText size={15} />
            <span>Request my résumé (PDF)</span>
          </span>
          <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
        </Link>
        <Link
          href="/case-studies"
          className="flex items-center justify-between py-3 border-b border-border-subtle text-sm text-text-muted hover:text-text-primary transition-colors group"
        >
          <span>All 10 case studies & frameworks</span>
          <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
        </Link>
      </div>
    </div>
  )
}
