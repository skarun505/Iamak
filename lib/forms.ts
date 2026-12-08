export interface LeadFormPayload {
  subject: string
  name?: string
  email: string
  company?: string
  type?: string
  budget?: string
  message?: string
  resourceId?: string
}

export interface LeadFormResult {
  ok: boolean
  error?: string
}

const CONTACT_EMAIL = 'skarunkumar460@gmail.com'

/**
 * Submits a form from a static Next.js export (`output: 'export'`).
 * Uses Web3Forms when `NEXT_PUBLIC_WEB3FORMS_KEY` is configured, otherwise
 * falls back to FormSubmit AJAX endpoint. Never silently fakes success.
 */
export async function submitLeadForm(payload: LeadFormPayload): Promise<LeadFormResult> {
  const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY

  try {
    if (web3FormsKey) {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          from_name: payload.name || payload.email,
          ...payload,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.success !== false) {
        return { ok: true }
      }
      return { ok: false, error: data.message || 'Submission failed. Please try email or WhatsApp below.' }
    }

    const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: payload.subject,
        _template: 'table',
        _captcha: 'false',
        ...payload,
      }),
    })

    if (res.ok) {
      return { ok: true }
    }

    return {
      ok: false,
      error: 'Could not deliver the form automatically. Please use the direct WhatsApp or Email button below.',
    }
  } catch {
    return {
      ok: false,
      error: 'Network error while sending. Please use the direct WhatsApp or Email button below.',
    }
  }
}

export function buildMailtoFallback(payload: LeadFormPayload): string {
  const lines = [
    payload.name ? `Name: ${payload.name}` : null,
    `Email: ${payload.email}`,
    payload.company ? `Company: ${payload.company}` : null,
    payload.type ? `Engagement: ${payload.type}` : null,
    payload.budget ? `Monthly Budget: ${payload.budget}` : null,
    payload.resourceId ? `Resource: ${payload.resourceId}` : null,
    '',
    payload.message || '',
  ].filter((line) => line !== null)

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(lines.join('\n'))}`
}

export function buildWhatsAppFallback(payload: LeadFormPayload): string {
  const text = [
    `Hi Arunkumar,`,
    payload.name ? `Name: ${payload.name}` : null,
    `Email: ${payload.email}`,
    payload.company ? `Company: ${payload.company}` : null,
    payload.budget ? `Budget: ${payload.budget}` : null,
    payload.message || payload.subject,
  ]
    .filter(Boolean)
    .join('\n')

  return `https://wa.me/916380640087?text=${encodeURIComponent(text)}`
}
