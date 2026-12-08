'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Check, ArrowRight, Download, Loader2, ExternalLink } from 'lucide-react'
import { submitLeadForm } from '@/lib/forms'
import { trackEvent } from '@/lib/analytics'

const resources = [
  {
    id: 'google-ads-audit-checklist',
    title: 'The Google Ads audit checklist I actually use',
    desc: 'The same checklist I run before taking over or restructuring any client\'s account — campaign structure, negative keywords, PMax audience signals, and tracking verification.',
    fileUrl: '/resources/google-ads-audit-checklist.txt',
    fileName: 'Arunkumar-Google-Ads-Audit-Checklist.txt',
  },
  {
    id: 'speed-to-lead-whatsapp-sop',
    title: 'The 2-minute WhatsApp speed-to-lead setup',
    desc: 'How I connect Meta and Google lead forms straight to WhatsApp so a hot lead gets a reply in minutes, not hours.',
    fileUrl: '/resources/speed-to-lead-whatsapp-sop.txt',
    fileName: 'Arunkumar-WhatsApp-Speed-To-Lead-SOP.txt',
  },
  {
    id: 'high-converting-ad-hooks',
    title: '50 ad hooks that have actually worked',
    desc: 'Hooks and angles that performed across education, real estate, jewellery, and D2C accounts — not generic copywriting advice.',
    fileUrl: '/resources/high-converting-ad-hooks.txt',
    fileName: 'Arunkumar-50-High-Converting-Ad-Hooks.txt',
  },
]

export default function ResourcesPage() {
  const [sentTo, setSentTo] = useState<Record<string, string>>({})
  const [emails, setEmails] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState<Record<string, boolean>>({})

  const triggerDownload = (fileUrl: string, fileName: string) => {
    const a = document.createElement('a')
    a.href = fileUrl
    a.download = fileName
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  const handleDownload = async (
    resource: (typeof resources)[number],
    e: React.FormEvent
  ) => {
    e.preventDefault()
    const emailVal = emails[resource.id] || ''
    if (!emailVal) return

    setLoading((prev) => ({ ...prev, [resource.id]: true }))
    await submitLeadForm({
      subject: `[Resource Download] ${resource.title}`,
      email: emailVal,
      resourceId: resource.id,
      message: `Requested resource: ${resource.title}`,
    })

    trackEvent('resource_download', {
      resource_id: resource.id,
      resource_title: resource.title,
    })

    triggerDownload(resource.fileUrl, resource.fileName)
    setSentTo((s) => ({ ...s, [resource.id]: emailVal }))
    setLoading((prev) => ({ ...prev, [resource.id]: false }))
  }

  return (
    <div className="pt-28 pb-16 sm:pt-36 sm:pb-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-14 sm:space-y-20">
      <div className="max-w-2xl border-b border-border pb-16">
        <h1 className="text-4xl sm:text-5xl font-heading text-text-primary leading-tight mb-5">
          A few things I actually use, free.
        </h1>
        <p className="text-base text-text-muted leading-relaxed">
          Checklists and templates from running ₹10Cr+ in ad spend — not generic advice.
        </p>
      </div>

      <div className="space-y-10">
        {resources.map((res) => (
          <div key={res.id} className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 border-t border-border pt-8 items-start">
            <div className="md:col-span-7">
              <h2 className="text-lg font-heading text-text-primary mb-2">{res.title}</h2>
              <p className="text-sm text-text-muted leading-relaxed">{res.desc}</p>
            </div>

            <div className="md:col-span-5">
              {sentTo[res.id] ? (
                <div className="space-y-2 p-3.5 rounded-md bg-accent/10 border border-accent/20 text-xs sm:text-sm text-accent">
                  <div className="flex items-center gap-2">
                    <Check size={16} className="shrink-0" />
                    <span>Unlocked for {sentTo[res.id]} — download started.</span>
                  </div>
                  <a
                    href={res.fileUrl}
                    download={res.fileName}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold underline hover:opacity-80"
                  >
                    <ExternalLink size={12} />
                    <span>Click here if download didn&apos;t start</span>
                  </a>
                </div>
              ) : (
                <form onSubmit={(e) => handleDownload(res, e)} className="flex gap-2">
                  <input
                    type="email"
                    required
                    placeholder="Enter your work email"
                    value={emails[res.id] || ''}
                    onChange={(e) => setEmails((prev) => ({ ...prev, [res.id]: e.target.value }))}
                    className="w-full bg-surface border border-border rounded-md px-3.5 py-2.5 text-xs sm:text-sm text-text-primary placeholder-text-subtle focus:outline-none focus:border-accent transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={loading[res.id]}
                    className="px-4 py-2.5 bg-accent hover:bg-accent-dark text-black font-semibold text-xs sm:text-sm rounded-md shrink-0 transition-colors flex items-center gap-1.5 disabled:opacity-50"
                  >
                    {loading[res.id] ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <>
                        <Download size={14} />
                        <span>Get copy</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-border pt-10">
        <h3 className="text-xl font-heading text-text-primary mb-2">
          Need something specific to your industry?
        </h3>
        <p className="text-sm text-text-muted mb-5 max-w-lg leading-relaxed">
          I can put together slides and creative examples for your category — education,
          real estate, D2C, or B2B.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-text-primary border-b border-accent hover:border-text-primary transition-colors pb-0.5"
        >
          <span>Ask for custom teardowns</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  )
}
