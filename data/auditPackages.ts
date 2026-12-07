export interface AuditPackage {
  id: string
  name: string
  price: string
  delivery: string
  highlighted?: boolean
  description: string
  includes: string[]
  deliverables: string[]
  ctaText: string
}

export const auditPackages: AuditPackage[] = [
  {
    id: 'quick-audit',
    name: 'Quick Audit',
    price: '₹5,000',
    delivery: '48 Hours',
    description: 'Fast diagnostic on 1 ad platform (Google or Meta) to identify top budget leaks and quick wins.',
    includes: [
      '1 Ad Platform (Google Ads or Meta Ads)',
      '15-20 min Loom Video Walkthrough',
      'Top 10 Critical Issues Identified',
      'Immediate Action Checklist for Quick Wins',
      'Budget Wastage Calculation'
    ],
    deliverables: [
      'High-res Loom Video Recording',
      'Actionable Summary PDF',
      '48-Hour Turnaround Guarantee'
    ],
    ctaText: 'Book Quick Audit (₹5,000)'
  },
  {
    id: 'deep-audit',
    name: 'Deep Performance Audit',
    price: '₹15,000',
    delivery: '5 Business Days',
    highlighted: true,
    description: 'Comprehensive multi-platform analysis with full 20+ page actionable report and 60-min strategy session.',
    includes: [
      '2 Ad Platforms (Google Search/PMax + Meta Ads)',
      '20+ Page Detailed Written Audit Report',
      '60-Minute 1-on-1 Strategy & Action Call',
      'Keyword Match Type & Negative Matrix Audit',
      'Landing Page UX & Conversion Drop-off Review',
      'Tracking & Attribution Health Check (GA4/GTM)'
    ],
    deliverables: [
      'Comprehensive 20+ Page Strategic PDF Report',
      'Recorded 60-Min Consultation & Q&A Session',
      '30-Day Priority Implementation Roadmap'
    ],
    ctaText: 'Book Deep Audit (₹15,000)'
  },
  {
    id: 'full-funnel-audit',
    name: 'Full-Funnel Growth Audit',
    price: '₹30,000',
    delivery: '7 Business Days',
    description: 'End-to-end audit across all paid channels, landing pages, CRM automations, and 30-day hands-on implementation support.',
    includes: [
      'All Paid Platforms (Google, Meta, YouTube, LinkedIn)',
      'Full CRM & Speed-to-Lead Automation Review',
      'Complete Mobile Landing Page CRO Audit',
      'Server-Side GTM & Meta CAPI Configuration Check',
      '90-Minute Executive Strategy Workshop',
      '30 Days Direct WhatsApp / Slack Support'
    ],
    deliverables: [
      'Full Growth Blueprint & SOPs',
      'Recorded 90-Min Strategy Workshop',
      'Custom Looker Studio Executive Dashboard',
      '30-Day Implementation Guidance'
    ],
    ctaText: 'Book Full Funnel Audit (₹30,000)'
  }
]
