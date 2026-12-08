'use client'
import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Mail, Linkedin, MapPin, Send, Check, ArrowUpRight, Phone, MessageCircle } from 'lucide-react'
import { submitLeadForm, buildMailtoFallback, buildWhatsAppFallback } from '@/lib/forms'
import { trackEvent } from '@/lib/analytics'

function ContactForm() {
  const searchParams = useSearchParams()
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    budget: '₹1L - ₹5L / mo',
    message: '',
    type: 'fulltime',
  })

  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const auditParam = searchParams.get('audit')
    const serviceParam = searchParams.get('service')
    const intentParam = searchParams.get('intent')
    const planParam = searchParams.get('plan')

    if (auditParam) {
      setForm((f) => ({
        ...f,
        type: 'audit',
        message: `Hi Arunkumar, I'm interested in the ${auditParam.replace(/-/g, ' ')} audit package for our account.`,
      }))
    } else if (serviceParam) {
      setForm((f) => ({
        ...f,
        type: 'freelance',
        message: `Hi Arunkumar, I'd like to discuss your ${serviceParam.replace(/-/g, ' ')} services${planParam ? ` (${planParam} plan)` : ''}.`,
      }))
    } else if (intentParam === 'resume') {
      setForm((f) => ({
        ...f,
        type: 'fulltime',
        message: "Hi Arunkumar, please share your updated résumé (PDF) and portfolio deck.",
      }))
    }
  }, [searchParams])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMessage('')

    const payload = {
      subject: `[Portfolio Inquiry - ${form.type}] from ${form.name}`,
      name: form.name,
      email: form.email,
      company: form.company,
      type: form.type,
      budget: form.budget,
      message: form.message,
    }

    const result = await submitLeadForm(payload)
    setIsSubmitting(false)

    if (result.ok) {
      trackEvent('generate_lead', {
        lead_type: form.type,
        budget_tier: form.budget,
      })
      setSubmitted(true)
    } else {
      setErrorMessage(
        result.error || 'Could not deliver the form automatically. Use WhatsApp or Email below.'
      )
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <div className="lg:col-span-5 space-y-6">
        <p className="text-sm text-text-muted leading-relaxed">
          Based in Bengaluru, open to remote and hybrid work worldwide.
        </p>

        <div className="space-y-1">
          {[
            { icon: Mail, label: 'Email', value: 'skarunkumar460@gmail.com', href: 'mailto:skarunkumar460@gmail.com' },
            {
              icon: Phone,
              label: 'Phone / WhatsApp',
              value: '+91 63806 40087',
              href: 'https://wa.me/916380640087',
            },
            {
              icon: Linkedin,
              label: 'LinkedIn',
              value: 'arunkumar-s-performance-marketing',
              href: 'https://www.linkedin.com/in/arunkumar-s-performance-marketing',
            },
            {
              icon: MapPin,
              label: 'Location',
              value: 'Bengaluru, Karnataka',
              href: 'https://maps.google.com/?q=Bengaluru,India',
            },
          ].map(({ icon: Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="flex items-center gap-3 py-3 border-b border-border-subtle text-sm text-text-muted hover:text-text-primary transition-colors group"
            >
              <Icon size={16} className="text-text-subtle group-hover:text-accent transition-colors shrink-0" />
              <span className="flex-1 truncate">{value}</span>
              <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 text-accent transition-opacity" />
            </a>
          ))}
        </div>
      </div>

      <div className="lg:col-span-7">
        {submitted ? (
          <div className="py-8 space-y-4 rounded-xl border border-border bg-surface/50 p-6 sm:p-8 animate-in fade-in duration-300">
            <Check size={32} className="text-accent" />
            <h3 className="text-2xl font-heading text-text-primary">
              Message received.
            </h3>
            <p className="text-sm text-text-muted max-w-md leading-relaxed">
              Thanks{form.name ? `, ${form.name}` : ''}. I've received your details and will get back to you within 24 hours regarding {form.type === 'fulltime' ? 'the role' : form.type === 'audit' ? 'the audit' : 'working together'}.
            </p>
            <button
              onClick={() => {
                setSubmitted(false)
                setForm({
                  name: '',
                  email: '',
                  company: '',
                  budget: '₹1L - ₹5L / mo',
                  message: '',
                  type: 'fulltime',
                })
              }}
              className="text-sm text-accent underline hover:text-accent-light transition-colors pt-2"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs text-text-subtle mb-2">
                What's this about?
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'fulltime', label: 'Full-time role' },
                  { id: 'freelance', label: 'Retainer' },
                  { id: 'audit', label: 'Audit' },
                ].map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, type: type.id }))}
                    className={`py-2 px-3 rounded-md text-xs font-medium transition-colors text-center border ${
                      form.type === type.id
                        ? 'border-accent bg-accent/10 text-accent'
                        : 'border-border text-text-muted hover:text-text-primary hover:border-text-muted'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-text-subtle mb-1.5">Your name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full bg-surface border border-border rounded-md px-3.5 py-2.5 text-sm text-text-primary placeholder-text-subtle focus:outline-none focus:border-accent transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs text-text-subtle mb-1.5">Work email *</label>
                <input
                  type="email"
                  required
                  placeholder="rahul@company.com"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="w-full bg-surface border border-border rounded-md px-3.5 py-2.5 text-sm text-text-primary placeholder-text-subtle focus:outline-none focus:border-accent transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-text-subtle mb-1.5">Company / Website</label>
                <input
                  type="text"
                  placeholder="Company name or URL"
                  value={form.company}
                  onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                  className="w-full bg-surface border border-border rounded-md px-3.5 py-2.5 text-sm text-text-primary placeholder-text-subtle focus:outline-none focus:border-accent transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs text-text-subtle mb-1.5">Monthly ad budget</label>
                <select
                  value={form.budget}
                  onChange={(e) => setForm((f) => ({ ...f, budget: e.target.value }))}
                  className="w-full bg-surface border border-border rounded-md px-3.5 py-2.5 text-sm text-text-primary focus:outline-none focus:border-accent transition-colors"
                >
                  <option value="Exploring a full-time role">Exploring a full-time role</option>
                  <option value="₹1L - ₹5L / mo">₹1L – ₹5L / month</option>
                  <option value="₹5L - ₹20L / mo">₹5L – ₹20L / month</option>
                  <option value="₹20L+ / mo">₹20L+ / month</option>
                  <option value="International ($ / AED)">International (USD / AED)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs text-text-subtle mb-1.5">Message *</label>
              <textarea
                required
                rows={4}
                placeholder="What are you trying to fix or scale?"
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="w-full bg-surface border border-border rounded-md px-3.5 py-2.5 text-sm text-text-primary placeholder-text-subtle focus:outline-none focus:border-accent transition-colors resize-none"
              />
            </div>

            {errorMessage && (
              <div className="p-4 rounded-xl border border-red-200 bg-red-50/70 space-y-3">
                <p className="text-xs text-red-700 leading-relaxed">{errorMessage}</p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={buildWhatsAppFallback({
                      subject: `Portfolio Inquiry (${form.type})`,
                      name: form.name,
                      email: form.email,
                      company: form.company,
                      budget: form.budget,
                      message: form.message,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { source: 'contact_fallback' })}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                  >
                    <MessageCircle size={13} />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={buildMailtoFallback({
                      subject: `Portfolio Inquiry (${form.type}) from ${form.name}`,
                      name: form.name,
                      email: form.email,
                      company: form.company,
                      type: form.type,
                      budget: form.budget,
                      message: form.message,
                    })}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:border-accent text-text-primary text-xs font-semibold transition-colors"
                  >
                    <Mail size={13} />
                    <span>Open in Email</span>
                  </a>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-6 py-3 bg-accent hover:bg-accent-dark text-white font-semibold rounded-md text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Sending...</span>
              ) : (
                <>
                  <Send size={14} />
                  <span>Send message</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

export default function ContactPage() {
  return (
    <div className="pt-28 pb-16 sm:pt-36 sm:pb-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12 sm:space-y-16">
      <div className="max-w-2xl border-b border-border pb-12">
        <h1 className="text-4xl sm:text-5xl font-heading text-text-primary leading-tight mb-4">
          Let's talk.
        </h1>
        <p className="text-base text-text-muted leading-relaxed">
          Full-time role, monthly retainer, or a quick audit — send me the details and I'll
          reply myself, usually within a day.
        </p>
      </div>

      <Suspense fallback={<div className="py-12 text-center text-sm text-text-muted">Loading contact details...</div>}>
        <ContactForm />
      </Suspense>
    </div>
  )
}
