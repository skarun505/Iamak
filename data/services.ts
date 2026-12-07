export interface ServicePackage {
  name: string
  price: string
  period: string
  best: string
  includes: string[]
  highlighted?: boolean
}

export interface ServiceItem {
  id: string
  slug: string
  title: string
  subtitle: string
  badge: string
  icon: string
  priceStarting: string
  description: string
  deliverables: string[]
  process: { step: string; title: string; desc: string }[]
  idealFor: string
  ctaText: string
  packages?: ServicePackage[]
  seoTitle: string
  seoDescription: string
  targetKeywords: string[]
}

export const servicesData: ServiceItem[] = [
  {
    id: 'google-ads-consultant',
    slug: 'google-ads-consultant',
    title: 'Google Ads Consultant',
    subtitle: 'Search, Performance Max, Shopping & YouTube Campaigns',
    badge: 'Core Specialty',
    icon: 'Search',
    priceStarting: 'From ₹15,000/mo',
    description: 'High-intent search keyword architecture, Single-Theme Ad Groups (STAG), PMax first-party signals, and negative keyword matrices designed to eliminate budget waste and capture in-market buyers.',
    deliverables: [
      'Single-Theme Ad Group (STAG) Account Restructuring',
      'High-Intent Exact & Phrase Match Keyword Framework',
      'Negative Keyword Lists (Eliminating 40%+ Wasted Clicks)',
      'Performance Max Asset Groups & Audience Signals',
      'Value-Based Bidding (tCPA, tROAS) Setup & Optimization',
      'Weekly Search Term Mining & Negative Expansion'
    ],
    process: [
      { step: '01', title: 'Intent Audit', desc: 'Analyzing search terms report to uncover cannibalization and wasted spend.' },
      { step: '02', title: 'Account Build', desc: 'Restructuring ad groups, exact match negatives, and high-converting copy.' },
      { step: '03', title: 'Bid Calibration', desc: 'Transitioning from manual CPC to value-based smart bidding algorithms.' },
      { step: '04', title: 'Scaling Budget', desc: 'Channeling spend into high-margin search themes and lookalike signals.' }
    ],
    idealFor: 'Higher Education, Real Estate, B2B SaaS, and E-commerce stores with ₹50K to ₹15L+ monthly budgets.',
    ctaText: 'Hire as Google Ads Consultant',
    packages: [
      {
        name: 'Starter',
        price: '₹15,000',
        period: '/month',
        best: 'Small businesses, ₹50K–₹2L ad spend',
        includes: ['1 Campaign Type (Search / Local)', 'Weekly Bid Optimization', 'Negative Keyword Expansion', 'Monthly Executive Report', 'WhatsApp Support']
      },
      {
        name: 'Growth',
        price: '₹25,000',
        period: '/month',
        best: 'Scaling brands, ₹2L–₹10L ad spend',
        highlighted: true,
        includes: ['Search + PMax + YouTube Campaigns', 'Bi-Weekly Strategy Sprints', 'Landing Page CRO Feedback', 'Live Looker Studio Dashboard', 'Priority Slack / Call Support']
      },
      {
        name: 'Scale',
        price: '₹40,000',
        period: '/month',
        best: 'Enterprise & Multi-Location, ₹10L+ spend',
        includes: ['Full Account Management across Multi-Locations', 'Daily Bid & Search Mining', 'CRM & Offline Conversion Sync', 'Dedicated Weekly Review Calls', 'Custom Scripts & Automation']
      }
    ],
    seoTitle: 'Google Ads Consultant India | Arunkumar Sathishkumar | Hire Specialist',
    seoDescription: 'Hire Arunkumar Sathishkumar as your Google Ads Consultant. 5+ years experience, 56+ brands across 22+ industries. Search, PMax, Shopping & YouTube expert based in Bengaluru.',
    targetKeywords: ['Google Ads consultant Bangalore', 'Google Ads expert India freelance', 'hire Google Ads specialist', 'PMax consultant India']
  },
  {
    id: 'meta-ads-consultant',
    slug: 'meta-ads-consultant',
    title: 'Meta Ads Consultant',
    subtitle: 'Facebook & Instagram Scaling for D2C & Lead Gen',
    badge: 'High Velocity',
    icon: 'Share2',
    priceStarting: 'From ₹12,000/mo',
    description: 'Advantage+ budget scaling, creative hook matrix testing, dynamic product ads (DPA), and instant lead forms connected with automated WhatsApp follow-ups.',
    deliverables: [
      'Structured Creative Testing Matrix (Hooks, Formats, CTAs)',
      'Advantage+ Shopping & Budget Campaign Scaling',
      'Dynamic Product Catalog Ads (DPA) Configuration',
      'Native Lead Gen Instant Forms with CRM Webhooks',
      'High-Value Custom & Lookalike Audience Stacks',
      'Meta Conversions API (CAPI) Server-Side Tagging'
    ],
    process: [
      { step: '01', title: 'Creative Hook Matrix', desc: 'Developing 15+ ad angles: UGC testimonials, ASMR, before/after, problem-first.' },
      { step: '02', title: 'Low-Budget Testing', desc: 'Validating winners in clean sandbox ad sets with fixed CPA thresholds.' },
      { step: '03', title: 'Scaling Advantage+', desc: 'Graduating winners into broad Advantage+ scaling campaigns.' },
      { step: '04', title: 'Retargeting Loops', desc: 'Building dynamic retargeting for abandoned cart & video drop-offs.' }
    ],
    idealFor: 'Direct-to-Consumer Brands, Fashion, Food & Beverage, Beauty, and Local Service Showrooms.',
    ctaText: 'Hire as Meta Ads Consultant',
    packages: [
      {
        name: 'Starter',
        price: '₹12,000',
        period: '/month',
        best: 'Local businesses & emerging D2C, ₹30K–₹1.5L spend',
        includes: ['1 Core Funnel Setup', '8 Creative Iterations/mo', 'Audience Segmentation', 'Monthly Performance Report']
      },
      {
        name: 'Growth',
        price: '₹22,000',
        period: '/month',
        best: 'High-growth D2C brands, ₹1.5L–₹8L spend',
        highlighted: true,
        includes: ['Full-Funnel Meta Architecture', '20+ Creative Hooks/mo', 'Meta CAPI Integration', 'Weekly KPI Reviews', 'Dynamic Catalog Ads']
      },
      {
        name: 'Scale',
        price: '₹35,000',
        period: '/month',
        best: 'Multi-brand / Omnichannel, ₹8L+ spend',
        includes: ['Omnichannel Local Store + Online D2C', 'Daily Creative Refresh & Scaling', 'Influencer Whitelisting Ads', 'Dedicated Growth Slack']
      }
    ],
    seoTitle: 'Meta Ads Consultant India | Facebook & Instagram Ads Expert | Arunkumar',
    seoDescription: 'Scale your D2C brand or lead generation with Meta Ads Consultant Arunkumar Sathishkumar. High-velocity creative testing and Advantage+ scaling.',
    targetKeywords: ['Meta Ads consultant India', 'Facebook Ads expert Bangalore', 'Instagram Ads freelancer', 'D2C Meta Ads specialist']
  },
  {
    id: 'performance-marketing-audit',
    slug: 'performance-marketing-audit',
    title: 'Performance Marketing Audit',
    subtitle: 'Identify Leaks, Eliminate Waste & Unlock Scale',
    badge: 'High ROI',
    icon: 'BarChart3',
    priceStarting: '₹5,000 · ₹15,000 · ₹30,000',
    description: 'Stop guessing why your CAC is rising. A forensic examination of your Google Ads, Meta Ads, tracking pixels, and landing pages to find the exact 40%+ budget leaks.',
    deliverables: [
      'Forensic Wasted Ad Spend Analysis',
      'Search Query Waste & Negative Keyword Breakdown',
      'Audience Overlap & Cannibalization Assessment',
      'Tracking & Attribution Accuracy Verification (GA4/GTM)',
      'Landing Page UX Friction & Form Drop-off Review',
      '30-Day Step-by-Step Priority Fix Roadmap'
    ],
    process: [
      { step: '01', title: 'Read-Only Access', desc: 'Securely connect to ad accounts and analytics platforms.' },
      { step: '02', title: 'Forensic Audit', desc: 'Evaluating 47 distinct criteria across bidding, targeting, and tracking.' },
      { step: '03', title: 'Report Delivery', desc: 'Delivering recorded Loom walkthrough and 20+ page strategic blueprint.' },
      { step: '04', title: 'Strategy Call', desc: '60-minute deep-dive consultation to answer all team questions.' }
    ],
    idealFor: 'Founders, CMOs, and Marketing Heads looking for an unbiased third-party diagnostic before scaling budgets.',
    ctaText: 'Book an Account Audit',
    seoTitle: 'Google & Meta Ads Audit Service | Arunkumar Sathishkumar | Fix Wasted Spend',
    seoDescription: 'Get a forensic performance marketing audit by Arunkumar Sathishkumar. Identify budget leaks, fix bidding structures, and boost ROAS. From ₹5,000.',
    targetKeywords: ['Google Ads audit India', 'Meta Ads account audit', 'performance marketing audit service', 'PMax audit consultant']
  },
  {
    id: 'lead-generation-expert',
    slug: 'lead-generation-expert',
    title: 'High-Intent Lead Generation Systems',
    subtitle: 'Pre-Qualified Pipelines for Higher Ed, Real Estate & B2B',
    badge: 'B2B & High-Ticket',
    icon: 'Target',
    priceStarting: 'From ₹20,000/mo',
    description: 'Say goodbye to junk inquiries. Multi-step conditional qualification funnels, automated calendar scheduling, and instant WhatsApp delivery that double consultation show-up rates.',
    deliverables: [
      'Multi-Step Conditional Lead Qualification Forms',
      'Instant Speed-to-Lead WhatsApp Automation (< 2 min SLA)',
      'CRM Integration & Routing (LeadSquared, Zoho, HubSpot)',
      'Automated Appointment Calendar Booking (Calendly/Cal.com)',
      'SMS & WhatsApp Drip Reminders (Increasing Show-ups by 80%)'
    ],
    process: [
      { step: '01', title: 'Criteria Mapping', desc: 'Defining pre-qualification criteria with sales team (budget, timeline, intent).' },
      { step: '02', title: 'Funnel Build', desc: 'Creating mobile-first 2-step lead forms and WhatsApp automations.' },
      { step: '03', title: 'Live Sync', desc: 'Direct webhook sync to sales reps with instant phone notifications.' },
      { step: '04', title: 'Downstream Feedback', desc: 'Feeding closed sale revenue data back to Google & Meta algorithms.' }
    ],
    idealFor: 'Universities, Study Abroad Agencies, Real Estate Developers, B2B Tech, and High-Ticket Consultancies.',
    ctaText: 'Build a Lead Gen System',
    seoTitle: 'Lead Generation Expert India | B2B, Real Estate & Education | Arunkumar',
    seoDescription: 'Engineer high-converting, pre-qualified lead generation pipelines with Arunkumar Sathishkumar. Specializing in Google Search and WhatsApp automation.',
    targetKeywords: ['lead generation consultant Bangalore', 'higher education lead generation Google Ads', 'real estate digital marketing consultant India']
  },
  {
    id: 'ecommerce-marketing',
    slug: 'ecommerce-marketing',
    title: 'E-Commerce Growth & ROAS Scaling',
    subtitle: 'Google Shopping, Meta DPA & Marketplace Optimization',
    badge: 'DTC & Retail',
    icon: 'ShoppingBag',
    priceStarting: 'From ₹20,000/mo',
    description: 'Transforming e-commerce ad spend into profitable recurring revenue with Google Merchant Center feed optimization, Meta dynamic catalog ads, and post-purchase customer retention loops.',
    deliverables: [
      'Google Merchant Center Feed Optimization & GTIN Fixes',
      'Performance Max (PMax) Hero SKU Segmentation',
      'Dynamic Product Ads (DPA) Retargeting Setup',
      'Shopify / WooCommerce Conversion Rate Optimization (CRO)',
      'Abandoned Cart & WhatsApp Re-engagement Sequences'
    ],
    process: [
      { step: '01', title: 'Feed & SKU Audit', desc: 'Optimizing product titles with high-search-volume keywords.' },
      { step: '02', title: 'Hero SKU Focus', desc: 'Allocating 80% budget to top 20% high-margin, best-selling SKUs.' },
      { step: '03', title: 'Cart Recovery', desc: 'Deploying dynamic ads and WhatsApp vouchers to recover lost carts.' },
      { step: '04', title: 'LTV Scaling', desc: 'Building post-purchase consumable replenishment campaigns.' }
    ],
    idealFor: 'Shopify brands, consumer electronics, jewellery, apparel, and FMCG looking for sustainable 4x-8x ROAS.',
    ctaText: 'Scale E-Commerce Store',
    seoTitle: 'E-commerce Performance Marketing Expert India | Shopify & D2C Growth | Arunkumar',
    seoDescription: 'Scale your online store with Google Shopping, PMax, and Meta Dynamic Ads. Arunkumar Sathishkumar helps D2C brands achieve 6x+ ROAS.',
    targetKeywords: ['ecommerce marketing consultant India', 'Google Shopping Ads expert', 'Shopify ROAS scaling', 'DTC growth marketer']
  },
  {
    id: 'marketing-automation',
    slug: 'marketing-automation',
    title: 'Marketing Automation & Speed-to-Lead',
    subtitle: 'CRM Pipelines, WhatsApp APIs & Webhook Workflows',
    badge: 'Automation',
    icon: 'Cpu',
    priceStarting: 'From ₹10,000',
    description: 'Eliminate human delay. Automatic lead ingestion, CRM stage progression, WhatsApp chatbots, n8n/Zapier webhooks, and executive Looker Studio dashboard configurations.',
    deliverables: [
      'WhatsApp Business API Setup (AiSensy / Wati)',
      'Instant Auto-Brochure & Chatbot Flow Builder',
      'CRM Dynamic Lead Distribution & Stage Automation',
      'n8n / Zapier Custom Webhook Integrations',
      'Automated Executive Looker Studio Dashboards'
    ],
    process: [
      { step: '01', title: 'Architecture Blueprint', desc: 'Mapping lead flow from ad click to sales rep phone call.' },
      { step: '02', title: 'Webhook Build', desc: 'Connecting Meta/Google webhooks directly to CRM and WhatsApp.' },
      { step: '03', title: 'Chatbot Setup', desc: 'Building dynamic interactive chatbots for self-serve bookings.' },
      { step: '04', title: 'Dashboard Sync', desc: 'Linking all ad data and revenue into real-time Looker Studio reports.' }
    ],
    idealFor: 'Companies spending on ads whose sales teams take >30 minutes to follow up with leads.',
    ctaText: 'Automate Lead Pipeline',
    seoTitle: 'Marketing Automation & WhatsApp API Consultant | Arunkumar Sathishkumar',
    seoDescription: 'Set up 2-minute speed-to-lead WhatsApp automation, CRM routing, and custom webhook pipelines with Arunkumar Sathishkumar.',
    targetKeywords: ['WhatsApp marketing automation India', 'speed to lead CRM automation', 'AiSensy Wati consultant', 'LeadSquared integration expert']
  }
]
