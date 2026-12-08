declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
    gtag?: (...args: unknown[]) => void
  }
}

export type AnalyticsEventName =
  | 'generate_lead'
  | 'resource_download'
  | 'book_call_open'
  | 'book_call_click'
  | 'whatsapp_click'
  | 'roi_calculator_interact'
  | 'resume_print'

export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string | number | boolean | undefined> = {}
) {
  if (typeof window === 'undefined') return

  const payload = {
    event: eventName,
    ...params,
    page_path: window.location.pathname,
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload)
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params)
  }
}
