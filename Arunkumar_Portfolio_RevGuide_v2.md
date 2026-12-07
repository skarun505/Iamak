# 🚀 arunkumarsathishkumar.me — Revenue-First Website
## Complete Development Guide v2.0 for Cursor / AI Agent

> **Goal:** Not a portfolio. A 24/7 lead generation machine that ranks for "Arunkumar",  
> converts visitors into clients, and generates consulting revenue while you sleep.  
> **Stack:** Next.js 14 (App Router) + Tailwind CSS + Framer Motion  
> **Deploy:** Vercel | **Domain:** arunkumarsathishkumar.me

---

## 🧠 Website Strategy: Revenue Layers

```
Layer 1 — ATTRACT    → SEO + "Arunkumar" personal brand search dominance
Layer 2 — CONVERT    → Freelance enquiries, consulting bookings, hire-me leads
Layer 3 — MONETIZE   → Paid consultations, audit packages, retainer signals
Layer 4 — SCALE      → PMaaS agency referrals, white-label partnerships
Layer 5 — PASSIVE    → Downloadable resources (lead magnets), email list
```

### Revenue Streams to Build Into the Site

| Stream | How it works on the site |
|--------|--------------------------|
| **Freelance clients** | Services page with clear deliverables + CTA |
| **Full-time hiring** | "Hire Me" page optimized for recruiters |
| **Paid consultations** | Calendly/Cal.com booking — ₹2,000–₹5,000/hr audit call |
| **Marketing audits** | Fixed-price audit packages — ₹5K, ₹15K, ₹30K tiers |
| **Retainer consulting** | Monthly retainer signals on services page |
| **Agency PMaaS** | Dedicated section for Subix white-label backend |
| **Lead magnets** | Free "Ad Account Audit Checklist" → email capture |
| **Speaking/training** | Webinars, workshops, corporate training page |

---

## 📁 Project Architecture

```
arunkumarsathishkumar.me/
├── app/
│   ├── layout.tsx                        # Root layout — metadata, JSON-LD
│   ├── page.tsx                          # Home
│   ├── about/page.tsx
│   ├── services/
│   │   ├── page.tsx                      # All services overview
│   │   ├── google-ads-consultant/page.tsx
│   │   ├── meta-ads-consultant/page.tsx
│   │   ├── performance-marketing-audit/page.tsx
│   │   ├── lead-generation-expert/page.tsx
│   │   ├── ecommerce-marketing/page.tsx
│   │   └── marketing-automation/page.tsx
│   ├── case-studies/
│   │   ├── page.tsx
│   │   ├── ruas/page.tsx
│   │   ├── patricks-edu-care/page.tsx
│   │   ├── sbc-earthfullness/page.tsx
│   │   ├── bhima-jewellery/page.tsx
│   │   ├── boba-bhai/page.tsx
│   │   ├── check-my-car/page.tsx
│   │   ├── ilife/page.tsx
│   │   └── fun-world/page.tsx
│   ├── hire-me/page.tsx                  # For recruiters / full-time
│   ├── work-with-me/page.tsx             # For freelance / consulting
│   ├── audit/page.tsx                    # Paid audit booking page
│   ├── resources/page.tsx                # Lead magnets + downloads
│   ├── blog/
│   │   ├── page.tsx                      # Blog listing (SEO goldmine)
│   │   └── [slug]/page.tsx               # Individual blog posts
│   ├── contact/page.tsx
│   ├── thank-you/page.tsx                # Post-form conversion page
│   ├── api/
│   │   ├── contact/route.ts              # Contact form handler
│   │   └── subscribe/route.ts            # Email list signup
│   └── sitemap.ts
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── StatsBar.tsx
│   │   ├── TrustBar.tsx                  # "Trusted by brands across 18 industries"
│   │   ├── WhatIDo.tsx
│   │   ├── Industries.tsx
│   │   ├── FeaturedCaseStudies.tsx
│   │   ├── Expertise.tsx
│   │   ├── ServicesSnapshot.tsx
│   │   ├── AuditCTA.tsx                  # Free/paid audit offer section
│   │   ├── Testimonials.tsx
│   │   ├── Philosophy.tsx
│   │   ├── LeadMagnet.tsx                # Email capture widget
│   │   └── FinalCTA.tsx
│   ├── case-study/
│   │   ├── CaseStudyHero.tsx
│   │   ├── KPITable.tsx
│   │   ├── FunnelDiagram.tsx
│   │   ├── AudienceGrid.tsx
│   │   └── Timeline.tsx
│   └── ui/
│       ├── AnimatedCounter.tsx
│       ├── BookingButton.tsx             # Calendly embed
│       ├── PricingCard.tsx
│       ├── CaseStudyCard.tsx
│       └── TagBadge.tsx
├── data/
│   ├── caseStudies.ts
│   ├── services.ts
│   ├── industries.ts
│   └── testimonials.ts
├── lib/
│   ├── seo.ts
│   └── email.ts                          # Resend API helper
└── public/
    ├── og-image.png                      # 1200×630
    ├── og-hire-me.png                    # Separate OG for hire-me page
    ├── resources/
    │   └── google-ads-audit-checklist.pdf
    └── assets/
```

---

## 🎨 Design System

### Colors
```css
--color-bg:           #0A0F1E;   /* Deep navy — premium dark */
--color-surface:      #111827;   /* Card backgrounds */
--color-border:       #1E293B;   /* Subtle dividers */
--color-primary:      #1A3C6E;   /* Navy — authority */
--color-accent:       #2E86C1;   /* Electric blue — CTAs */
--color-accent-light: #D6E4F0;   /* Soft blue — tags */
--color-green:        #10B981;   /* KPI positive / available */
--color-gold:         #F59E0B;   /* Premium / highlight */
--color-text:         #F1F5F9;   /* Primary text */
--color-muted:        #94A3B8;   /* Secondary text */
```

### Typography
```css
/* Headings: Syne — bold, modern, distinctive */
/* Body: Inter — clean, readable */
/* Numbers/Metrics: JetBrains Mono */
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500;600&display=swap');
```

---

## 🔍 SEO Strategy — Rank for "Arunkumar" + Everything Else

### Target Keyword Groups

```markdown
## Brand Keywords (rank #1 — own your name)
- "Arunkumar Sathishkumar"
- "Arunkumar performance marketing"
- "Arunkumar paid media"
- "Arunkumar Google Ads"
- "Arunkumar Bengaluru marketer"

## Service Keywords (bring in clients)
- "Google Ads consultant Bangalore"
- "Meta Ads expert India freelance"
- "performance marketing freelancer India"
- "paid media consultant hire India"
- "lead generation expert Bangalore"
- "Google Ads specialist education sector India"
- "real estate digital marketing consultant India"
- "Meta Ads freelancer hire"

## Long-tail Buying Intent (highest conversion)
- "hire performance marketer India remote"
- "Google Ads audit service India"
- "performance marketing consultant for startups India"
- "best paid media freelancer Bengaluru"
- "Meta Ads consultant for real estate India"
- "education lead generation expert Google Ads"

## Case Study Keywords (passive SEO traffic)
- "RUAS performance marketing case study"
- "jewellery store launch digital marketing case study"
- "farmland marketing Google Ads case study"
- "bubble tea brand Meta Ads case study"
```

### `app/layout.tsx` — Root SEO

```typescript
import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://arunkumarsathishkumar.me'),
  title: {
    default: 'Arunkumar Sathishkumar | Performance Marketing Consultant | Google & Meta Ads Expert India',
    template: '%s | Arunkumar Sathishkumar'
  },
  description: 'Arunkumar Sathishkumar — Senior Performance Marketing Consultant based in Bengaluru, India. 5+ years, 48+ brands, 10+ countries, 18 industries. Google Ads, Meta Ads, Lead Generation, E-commerce. Available for freelance, consulting & full-time roles.',
  keywords: [
    'Arunkumar Sathishkumar',
    'Arunkumar performance marketing',
    'performance marketing consultant India',
    'Google Ads expert Bangalore',
    'Meta Ads consultant India',
    'paid media freelancer India',
    'lead generation consultant Bengaluru',
    'digital marketing consultant India',
    'Google Ads specialist hire',
    'performance marketer Bangalore',
    'marketing consultant for startups India',
    'e-commerce performance marketing India',
  ],
  authors: [{ name: 'Arunkumar Sathishkumar', url: 'https://arunkumarsathishkumar.me' }],
  creator: 'Arunkumar Sathishkumar',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://arunkumarsathishkumar.me',
    siteName: 'Arunkumar Sathishkumar',
    title: 'Arunkumar Sathishkumar | Performance Marketing Consultant India',
    description: '5+ years. 48+ brands. 10+ countries. 18 industries. I build paid media systems that scale businesses.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Arunkumar Sathishkumar — Performance Marketing Consultant' }]
  },
  twitter: { card: 'summary_large_image', title: 'Arunkumar Sathishkumar | Performance Marketing Consultant', images: ['/og-image.png'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  alternates: { canonical: 'https://arunkumarsathishkumar.me' },
  verification: { google: 'YOUR_GSC_CODE' }
}
```

### JSON-LD Structured Data (add to layout.tsx `<head>`)

```typescript
// Person schema — makes Google Knowledge Panel possible
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Arunkumar Sathishkumar",
  "alternateName": "Arunkumar",
  "jobTitle": "Performance Marketing Consultant",
  "description": "Senior Performance Marketing Consultant with 5+ years experience in Google Ads, Meta Ads, and full-funnel growth marketing. 48+ brands across 10+ countries and 18 industries.",
  "url": "https://arunkumarsathishkumar.me",
  "image": "https://arunkumarsathishkumar.me/assets/arunkumar.jpg",
  "email": "arun@subix.in",
  "address": { "@type": "PostalAddress", "addressLocality": "Bengaluru", "addressRegion": "Karnataka", "addressCountry": "IN" },
  "sameAs": [
    "https://www.linkedin.com/in/YOUR_LINKEDIN",
    "https://twitter.com/YOUR_TWITTER",
    "https://www.instagram.com/YOUR_INSTAGRAM"
  ],
  "knowsAbout": ["Google Ads", "Meta Ads", "Performance Marketing", "Lead Generation", "Marketing Analytics", "Conversion Rate Optimization", "Marketing Automation", "E-commerce Marketing"],
  "hasOccupation": {
    "@type": "Occupation",
    "name": "Performance Marketing Consultant",
    "occupationLocation": { "@type": "City", "name": "Bengaluru" },
    "skills": "Google Ads, Meta Ads, Lead Generation, Analytics, CRO, Marketing Automation"
  }
}

// LocalBusiness schema — ranks for "performance marketer Bangalore"
const businessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Arunkumar Sathishkumar — Performance Marketing Consulting",
  "description": "Performance marketing consulting, Google Ads management, Meta Ads, lead generation, and marketing audits for businesses across India.",
  "url": "https://arunkumarsathishkumar.me",
  "areaServed": ["India", "UAE", "Global Remote"],
  "priceRange": "₹₹–₹₹₹",
  "address": { "@type": "PostalAddress", "addressLocality": "Bengaluru", "addressCountry": "IN" }
}
```

---

## 🏠 Home Page — Section by Section

### Hero.tsx
```typescript
// Headline strategy: lead with NAME (brand keyword) + value prop
// Two CTAs split by intent: Hire Me (companies) vs Work With Me (startups/freelance)

<h1>
  Hi, I'm <span className="text-[#2E86C1]">Arunkumar</span>
  <br />
  I Turn Ad Budgets Into
  <br />
  <span className="gradient-text">Business Growth</span>
</h1>

// Sub: hit all three buyer types in one line
<p>
  Performance Marketing Consultant · Google & Meta Ads Expert · Available for
  <strong> Full-Time</strong>, <strong>Freelance</strong> & <strong>Consulting</strong>
</p>

// CTAs
<Link href="/hire-me">   🏢 Hire Full-Time   </Link>
<Link href="/work-with-me"> 🚀 Work With Me </Link>
<Link href="/audit">     🔍 Get a Free Audit  </Link>

// Trust pill
<div className="trust-pill">
  ✅ Currently Available · Bengaluru, India · Remote-Friendly
</div>
```

### StatsBar.tsx — Animated Numbers
```typescript
const STATS = [
  { value: 5,   suffix: '+',  label: 'Years Experience' },
  { value: 48,  suffix: '+',  label: 'Brands Worked With' },
  { value: 18,  suffix: '',   label: 'Industries Served' },
  { value: 2,   suffix: 'Cr+',label: 'Ad Spend Managed', prefix: '₹' },
  { value: 60,  suffix: '%',  label: 'Avg CPL Reduction' },
]
// ₹10Cr+ ad spend · 48+ brands · 10+ countries — three stats that shut down any doubt
```

### TrustBar.tsx — Brand Logo Strip
```typescript
// Show industry tags or brand names if no logos available
const BRANDS = [
  'RUAS', 'Bhima Jewellery', 'Boba Bhai', 'Check My Car',
  'Fun World', 'iLife', 'SBC Earthfullness', 'Moshi Moshi'
]
// Infinite horizontal scroll marquee — CSS only, no JS needed
<div className="marquee-track">
  {[...BRANDS, ...BRANDS].map((b, i) => (
    <span key={i} className="marquee-item">{b}</span>
  ))}
</div>
```

### ServicesSnapshot.tsx — Revenue Entry Points
```typescript
// 6 service cards, each links to a dedicated SEO-optimized service page
const SERVICES = [
  {
    icon: '🎯',
    title: 'Google Ads Management',
    desc: 'Search, Performance Max, Shopping, YouTube — full campaign management.',
    cta: 'Start a Project',
    href: '/services/google-ads-consultant',
    price: 'From ₹15,000/mo'
  },
  {
    icon: '📱',
    title: 'Meta Ads Management',
    desc: 'Facebook & Instagram — awareness to conversion, for D2C, lead gen & local.',
    cta: 'Start a Project',
    href: '/services/meta-ads-consultant',
    price: 'From ₹12,000/mo'
  },
  {
    icon: '🔍',
    title: 'Performance Marketing Audit',
    desc: 'Existing campaigns wasting money? I find the leaks and fix them.',
    cta: 'Book an Audit',
    href: '/audit',
    price: '₹5,000 · ₹15,000 · ₹30,000'
  },
  {
    icon: '🏭',
    title: 'Lead Generation Systems',
    desc: 'Full-funnel lead gen for education, real estate, B2B, and services.',
    cta: 'Let\'s Talk',
    href: '/work-with-me',
    price: 'Custom Pricing'
  },
  {
    icon: '🛒',
    title: 'E-commerce Performance',
    desc: 'Google Shopping, Meta DPA, ROAS optimization for D2C brands.',
    cta: 'Scale My Store',
    href: '/services/ecommerce-marketing',
    price: 'From ₹20,000/mo'
  },
  {
    icon: '🤖',
    title: 'Marketing Automation',
    desc: 'CRM setup, WhatsApp automation, lead nurturing flows — end to end.',
    cta: 'Automate Now',
    href: '/services/marketing-automation',
    price: 'From ₹10,000'
  },
]
```

### AuditCTA.tsx — Free Audit Lead Magnet
```typescript
// This section alone will generate enquiries
// Free = low barrier, then upsell to paid audit or retainer

<section className="audit-cta-section">
  <div className="badge">🔥 Limited Slots</div>
  <h2>Get a Free 15-Minute Ad Account Review</h2>
  <p>
    I'll look at your Google or Meta Ads account and tell you exactly
    what's wasting budget and what to fix first. No pitch. Just insight.
  </p>
  <ul className="checklist">
    <li>✅ Campaign structure review</li>
    <li>✅ Budget allocation analysis</li>
    <li>✅ Top 3 quick wins identified</li>
    <li>✅ Delivered via Loom video or call</li>
  </ul>
  <BookingButton label="Book My Free Review" href="https://cal.com/arunkumar/free-audit" />
  <p className="fine-print">Only 3 free slots per week. First come, first served.</p>
</section>
```

### LeadMagnet.tsx — Email List Builder
```typescript
// Offer: "Google Ads Audit Checklist — 47 things I check before touching any campaign"
// PDF download → email captured → nurture sequence → paid client

<section className="lead-magnet">
  <div className="left">
    <span className="tag">Free Download</span>
    <h2>The 47-Point Google Ads Audit Checklist</h2>
    <p>The exact checklist I use before touching any client's ad account.</p>
    <ul>
      <li>✓ Campaign structure health checks</li>
      <li>✓ Audience & targeting review</li>
      <li>✓ Budget wastage identifiers</li>
      <li>✓ Conversion tracking audit</li>
    </ul>
  </div>
  <div className="right">
    <form onSubmit={handleSubscribe}>
      <input type="text"   placeholder="Your Name" />
      <input type="email"  placeholder="Work Email" />
      <button type="submit">Download Free →</button>
    </form>
    <p className="privacy">No spam. Unsubscribe anytime.</p>
  </div>
</section>

// On submit → POST /api/subscribe → save to Resend audience → send PDF via email
```

---

## 💼 Services Pages — Each is an SEO Landing Page

### `app/services/google-ads-consultant/page.tsx`

```typescript
export const metadata = {
  title: 'Google Ads Consultant India | Arunkumar Sathishkumar | Hire Expert',
  description: 'Hire Arunkumar Sathishkumar as your Google Ads consultant. 5+ years, 48+ brands. Search, Performance Max, Shopping, YouTube. Based in Bengaluru, available remotely across India.',
}

// Page sections:
// 1. Hero — "Google Ads Consultant for Hire — India & Remote"
// 2. What you get — Search, PMax, Shopping, YouTube, Display
// 3. Industries I've run Google Ads for — all 18
// 4. Relevant case studies (RUAS, SBC, Check My Car)
// 5. Process — Research → Strategy → Launch → Optimize → Scale
// 6. Packages — Starter ₹15K/mo · Growth ₹25K/mo · Scale ₹40K/mo
// 7. FAQ — "Do you work remotely?", "Minimum budget?", "What platforms?"
// 8. CTA — Book a discovery call

// Repeat this pattern for ALL 6 service pages
// Each page = standalone SEO asset targeting a specific keyword
```

### Services Pricing Structure (add to each service page)

```typescript
const PACKAGES = {
  googleAds: [
    {
      name: 'Starter',
      price: '₹15,000',
      period: '/month',
      best: 'Small businesses, ₹50K–₹2L ad spend',
      includes: ['1 Campaign Type', 'Weekly Optimization', 'Monthly Report', 'WhatsApp Support']
    },
    {
      name: 'Growth',
      price: '₹25,000',
      period: '/month',
      best: 'Growing brands, ₹2L–₹10L ad spend',
      includes: ['All Campaign Types', 'Bi-weekly Optimization', 'Looker Studio Dashboard', 'Weekly Calls'],
      highlighted: true  // Show as "Most Popular"
    },
    {
      name: 'Scale',
      price: '₹40,000',
      period: '/month',
      best: 'Enterprise, ₹10L+ ad spend',
      includes: ['Full Account Management', 'Daily Monitoring', 'CRM Integration', 'Dedicated Slack Channel']
    },
  ],
  audit: [
    { name: 'Quick Audit',     price: '₹5,000',  desc: '1 platform, Loom video, top 10 issues' },
    { name: 'Deep Audit',      price: '₹15,000', desc: '2 platforms, written report + 60-min call' },
    { name: 'Full Funnel Audit',price: '₹30,000', desc: 'All platforms + landing page + CRM review' },
  ]
}
```

---

## 🤝 `app/work-with-me/page.tsx` — Freelance / Consulting

```typescript
export const metadata = {
  title: 'Work With Arunkumar | Freelance Performance Marketing Consultant India',
  description: 'Hire Arunkumar Sathishkumar as a freelance performance marketing consultant. Google Ads, Meta Ads, lead generation, marketing audits. Remote-friendly. Based in Bengaluru.',
}

// This page speaks to: startups, D2C brands, agencies needing a PM backend

// Sections:
// 1. "How We Can Work Together" — 3 modes
//    → Project-Based: One-time campaign setup / audit
//    → Monthly Retainer: Ongoing management
//    → Agency White-Label: Subix PMaaS — you handle client, I handle execution
//
// 2. Who I Work With
//    → Startups scaling their first paid campaigns
//    → D2C brands wanting better ROAS
//    → Agencies needing a white-label PM expert
//    → Companies entering new markets (like Bhima Jewellery → Noida)
//    → International brands entering India (or Indian brands going UAE)
//
// 3. What to Expect
//    → Discovery call (free, 30 min)
//    → Strategy proposal within 48 hours
//    → Campaign live within 7 days
//    → Weekly WhatsApp updates
//    → Monthly Looker Studio report
//
// 4. Booking CTA → Cal.com / Calendly embed

const WORK_MODES = [
  {
    title: 'Project-Based',
    icon: '🎯',
    desc: 'Campaign setup, account structure, one-time audit. Clear scope, fixed price.',
    cta: 'Start a Project'
  },
  {
    title: 'Monthly Retainer',
    icon: '📅',
    desc: 'Ongoing Google/Meta Ads management. You focus on business, I handle performance.',
    cta: 'Get a Proposal'
  },
  {
    title: 'Agency White-Label',
    icon: '🏭',
    desc: 'I become your agency\'s invisible performance marketing team. Full PMaaS via Subix.',
    cta: 'Let\'s Partner'
  },
]
```

---

## 🏢 `app/hire-me/page.tsx` — For Recruiters & Companies

```typescript
export const metadata = {
  title: 'Hire Arunkumar Sathishkumar | Senior Paid Media Executive | Performance Marketing',
  description: 'Looking to hire a Senior Performance Marketing professional? Arunkumar Sathishkumar — 5+ years, ₹10Cr+ ad spend managed, 48+ brands, 10+ countries, 18 industries. Based in Bengaluru. Open to full-time roles.',
}

// This page is 100% written for HR, talent teams, and founders

// Sections:
// 1. "Why Hire Me" — 5 sharp bullet points
//    → Not just a campaign manager — I build acquisition systems
//    → ₹10Cr+ in ad spend managed across 10+ countries and 18 industries
//    → I've done lead gen AND e-commerce AND local AND B2B
//    → I work cross-functionally — marketing, CRM, analytics, automation
//    → I ship fast — campaigns live in 7 days, not 7 weeks
//
// 2. Role Fit — what roles I'm ideal for
//    → Senior Paid Media Executive
//    → Performance Marketing Manager
//    → Growth Marketing Lead
//    → Digital Marketing Head (startup/SMB)
//    → Head of Performance (agency)
//
// 3. What I Bring — skills grid (same as expertise section)
//
// 4. Experience timeline (visual)
//    → 2019: Freelance start
//    → 2021: First agency role
//    → 2022: Moshi Moshi (current) + Subix founder
//    → 2024: MABFSI BD role
//    → 2026: Open to next big opportunity
//
// 5. Download Resume button → PDF
//
// 6. CTA — "Schedule a 30-min intro call" → Cal.com

const WHY_HIRE = [
  { stat: '₹10Cr+', label: 'Ad Spend Managed' },
  { stat: '48+',   label: 'Brands Worked With' },
  { stat: '10+',   label: 'Countries' },
  { stat: '18',    label: 'Industries' },
  { stat: '5+',    label: 'Years Experience' },
  { stat: '60%',   label: 'Avg CPL Reduction' },
]
```

---

## 🔍 `app/audit/page.tsx` — Paid Audit Booking

```typescript
export const metadata = {
  title: 'Google & Meta Ads Audit | Arunkumar Sathishkumar | Fix Wasted Ad Spend',
  description: 'Get a professional Google Ads or Meta Ads audit by Arunkumar Sathishkumar. Find budget leaks, fix campaign structure, improve ROAS. Starting at ₹5,000.',
}

// This is a pure conversion page — no fluff

// Sections:
// 1. Problem hook
//    "Is your ad spend going to waste? Most accounts I audit have 40–60% wastage."
//
// 2. What I audit
//    → Campaign structure & naming
//    → Keyword match types & negative keywords
//    → Audience strategy
//    → Bidding & budget allocation
//    → Landing page alignment
//    → Conversion tracking accuracy
//    → Creative fatigue signals
//    → Attribution model
//
// 3. Three audit packages (PricingCard component)
//    Quick Audit — ₹5,000
//    Deep Audit — ₹15,000
//    Full Funnel Audit — ₹30,000
//
// 4. What you get
//    → Loom video walkthrough (Quick)
//    → Written PDF report (Deep)
//    → 60-min strategy call (Deep + Full)
//    → 30-day implementation support (Full)
//
// 5. Book now → Razorpay / Stripe payment link OR Cal.com

const AUDIT_PACKAGES = [
  {
    name: 'Quick Audit',
    price: '₹5,000',
    delivery: '48 hours',
    includes: [
      '1 Ad platform (Google or Meta)',
      'Loom video walkthrough',
      'Top 10 issues identified',
      'Quick-win action list'
    ]
  },
  {
    name: 'Deep Audit',
    price: '₹15,000',
    delivery: '5 business days',
    highlighted: true,
    includes: [
      'Google + Meta Ads',
      '20+ page written report',
      '60-min strategy call',
      'Priority fix roadmap',
      'Landing page review'
    ]
  },
  {
    name: 'Full Funnel Audit',
    price: '₹30,000',
    delivery: '7 business days',
    includes: [
      'All platforms (Google, Meta, LinkedIn)',
      'CRM & tracking audit',
      'Landing page + funnel audit',
      '90-min strategy call',
      '30-day implementation support'
    ]
  }
]
```

---

## 📝 `app/blog/` — SEO Content Engine

```typescript
// Blog = long-term free traffic machine
// Target: 1 post/week, each targeting a specific keyword

// Suggested first 10 posts (all keywords you can rank for):

const BLOG_POSTS = [
  {
    slug: 'how-to-reduce-cost-per-lead-google-ads-education',
    title: 'How I Reduced Cost Per Lead by 57% for an Indian University Using Google Ads',
    keyword: 'reduce cost per lead Google Ads education India',
    cta: 'Want the same for your institution? Book a free audit.'
  },
  {
    slug: 'meta-ads-vs-google-ads-lead-generation-india',
    title: 'Meta Ads vs Google Ads for Lead Generation in India — Which One Wins?',
    keyword: 'Meta Ads vs Google Ads India lead generation',
    cta: 'Not sure which platform to use? Let\'s figure it out together.'
  },
  {
    slug: 'performance-max-campaigns-india-guide',
    title: 'Performance Max Campaigns in India — Complete Guide for 2026',
    keyword: 'Performance Max campaigns India guide',
    cta: 'Need help setting up PMax? I can help.'
  },
  {
    slug: 'real-estate-lead-generation-google-ads-india',
    title: 'Real Estate Lead Generation with Google Ads — What Works in India in 2026',
    keyword: 'real estate lead generation Google Ads India',
    cta: 'Selling property? Let\'s generate better leads.'
  },
  {
    slug: 'whatsapp-ads-lead-generation-india',
    title: 'WhatsApp Click-to-Chat Ads for Lead Generation — Complete Playbook',
    keyword: 'WhatsApp ads lead generation India',
    cta: 'Let me build this for your brand.'
  },
  {
    slug: 'education-marketing-google-ads-india',
    title: 'Google Ads for Educational Institutions in India — Full Strategy Guide',
    keyword: 'Google Ads educational institutions India',
    cta: 'Running admissions campaigns? I specialize in this.'
  },
  {
    slug: 'meta-ads-ecommerce-india-roas',
    title: 'How to Improve ROAS on Meta Ads for Indian E-commerce Brands',
    keyword: 'improve ROAS Meta Ads India e-commerce',
    cta: 'Want better ROAS? Book a free audit.'
  },
  {
    slug: 'google-ads-audit-checklist',
    title: 'Google Ads Audit Checklist — 47 Things to Check in Any Account',
    keyword: 'Google Ads audit checklist India',
    cta: 'Download the free PDF checklist.'  // Lead magnet tie-in
  },
  {
    slug: 'farmland-digital-marketing-india',
    title: 'How to Market Farmland & Agricultural Plots Online in India',
    keyword: 'farmland digital marketing Google Ads India',
    cta: 'Working on a farmland project? Let\'s talk.'
  },
  {
    slug: 'store-launch-digital-marketing-strategy',
    title: 'How to Market a New Retail Store Opening — A Paid Media Playbook',
    keyword: 'retail store launch digital marketing India',
    cta: 'Launching a store? I can drive the opening day footfall.'
  }
]

// Each blog post structure:
// → H1: Target keyword naturally included
// → 1500+ words (Google rewards depth)
// → H2 sections for scannability
// → Internal links to relevant case study + service page
// → End with CTA: free audit booking or contact form
// → JSON-LD Article schema
```

---

## 📧 `app/api/` — Backend Routes

### `/api/contact/route.ts`
```typescript
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  const { name, email, company, message, type } = await req.json()

  await resend.emails.send({
    from: 'website@arunkumarsathishkumar.me',
    to:   'arun@subix.in',
    subject: `[${type.toUpperCase()}] New enquiry from ${name} — ${company}`,
    html: `
      <h2>New ${type} enquiry</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Company:</strong> ${company}</p>
      <p><strong>Message:</strong> ${message}</p>
    `
  })

  // Auto-reply to the person
  await resend.emails.send({
    from: 'Arunkumar <hello@arunkumarsathishkumar.me>',
    to:   email,
    subject: 'Got your message — I\'ll respond within 24 hours',
    html: `
      <p>Hi ${name},</p>
      <p>Thanks for reaching out. I've received your message and will respond within 24 hours.</p>
      <p>In the meantime, you can explore my case studies at arunkumarsathishkumar.me/case-studies</p>
      <br/>
      <p>— Arunkumar Sathishkumar</p>
    `
  })

  return Response.json({ success: true })
}
```

### `/api/subscribe/route.ts` — Lead Magnet Email
```typescript
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  const { name, email } = await req.json()

  // Add to Resend audience for newsletter
  await resend.contacts.create({
    email,
    firstName: name,
    audienceId: process.env.RESEND_AUDIENCE_ID!,
  })

  // Send PDF
  await resend.emails.send({
    from: 'Arunkumar <hello@arunkumarsathishkumar.me>',
    to:   email,
    subject: '📋 Your Google Ads Audit Checklist — 47 Things I Check',
    html: `
      <p>Hi ${name},</p>
      <p>Here's your free Google Ads Audit Checklist.</p>
      <p><a href="https://arunkumarsathishkumar.me/resources/google-ads-audit-checklist.pdf">
        👉 Download Now
      </a></p>
      <p>I'll also share weekly performance marketing tips — unsubscribe any time.</p>
      <br/>
      <p>— Arunkumar</p>
    `
  })

  return Response.json({ success: true })
}
```

---

## 🗺️ `app/sitemap.ts` — Auto XML Sitemap

```typescript
import { MetadataRoute } from 'next'
import { caseStudies } from '@/data/caseStudies'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://arunkumarsathishkumar.me'
  const now = new Date()

  const staticPages = [
    { url: base,                       priority: 1.0,  changeFrequency: 'weekly' },
    { url: `${base}/about`,            priority: 0.9,  changeFrequency: 'monthly' },
    { url: `${base}/hire-me`,          priority: 0.9,  changeFrequency: 'weekly' },
    { url: `${base}/work-with-me`,     priority: 0.9,  changeFrequency: 'weekly' },
    { url: `${base}/audit`,            priority: 0.9,  changeFrequency: 'weekly' },
    { url: `${base}/services`,         priority: 0.8,  changeFrequency: 'monthly' },
    { url: `${base}/case-studies`,     priority: 0.8,  changeFrequency: 'monthly' },
    { url: `${base}/resources`,        priority: 0.7,  changeFrequency: 'monthly' },
    { url: `${base}/blog`,             priority: 0.8,  changeFrequency: 'weekly' },
    { url: `${base}/contact`,          priority: 0.7,  changeFrequency: 'monthly' },
  ].map(p => ({ ...p, lastModified: now }))

  const caseStudyPages = caseStudies.map(cs => ({
    url: `${base}/case-studies/${cs.slug}`,
    lastModified: now,
    priority: 0.7,
    changeFrequency: 'monthly' as const,
  }))

  const servicePages = [
    'google-ads-consultant', 'meta-ads-consultant',
    'performance-marketing-audit', 'lead-generation-expert',
    'ecommerce-marketing', 'marketing-automation'
  ].map(slug => ({
    url: `${base}/services/${slug}`,
    lastModified: now,
    priority: 0.8,
    changeFrequency: 'monthly' as const,
  }))

  return [...staticPages, ...caseStudyPages, ...servicePages]
}
```

---

## 📱 Mobile-First Rules

```markdown
## Responsive Grid Rules
- Mobile (base):  1 column · 16px horizontal padding
- sm (640px):     2 columns begin
- md (768px):     Horizontal navbar · 2–3 col grids
- lg (1024px):    3 col grids · side-by-side sections
- xl (1280px):    max-w-7xl container · full layout

## Mobile-Specific Components
- Hero: 36px headline · stacked CTAs (full width buttons)
- Stats: 2×3 grid on mobile · 5-col on desktop
- Services: 1-col cards on mobile · 3-col on desktop
- Case study cards: full-width on mobile
- Pricing: horizontal scroll on mobile (overflow-x: auto)
- Navbar: hamburger with slide-down full menu
- Touch targets: min 48×48px on all tappable elements
- Audit CTA: sticky bottom bar on mobile ("Book Free Audit ↗")
```

---

## ⚡ Performance (Target: 95+ Lighthouse)

```typescript
// next.config.js
const config = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    optimizeCss: true,
  },
}

// Tips:
// - All pages are SSG (no server-side rendering needed)
// - Use next/image everywhere — automatic WebP + lazy load
// - Load Framer Motion only on client (dynamic import with ssr:false)
// - Font preload in <head>
// - Calendly/Cal.com: load on click only (not on page load)
```

---

## 🚀 Launch Checklist

```markdown
## Pre-Launch
- [ ] All 8 case studies have unique SEO title + description
- [ ] All 6 service pages live and indexed
- [ ] JSON-LD Person + LocalBusiness schema verified (Google Rich Results Test)
- [ ] OG image tested (opengraph.xyz)
- [ ] Calendly / Cal.com account set up with availability
- [ ] Razorpay / payment link for audit packages
- [ ] Resend API configured (contact form + lead magnet)
- [ ] Google Ads Audit Checklist PDF created and hosted
- [ ] robots.txt — allow all
- [ ] 404 page with CTA ("Lost? Here's where to go →")

## Post-Launch Day 1
- [ ] Submit sitemap.xml to Google Search Console
- [ ] Submit sitemap.xml to Bing Webmaster Tools
- [ ] Add Google Analytics 4 (via next/script)
- [ ] Set up GA4 goals: form submit, PDF download, booking click
- [ ] LinkedIn post announcing site launch (tag your past clients if appropriate)
- [ ] Update LinkedIn profile URL → arunkumarsathishkumar.me
- [ ] Update email signature → arunkumarsathishkumar.me

## Week 1
- [ ] Publish first blog post
- [ ] Share on LinkedIn with 3 insights from case study
- [ ] Send to 5 past clients for feedback / testimonials
- [ ] Set up Google Search Console performance tracking
- [ ] Check Core Web Vitals — fix any issues

## Month 1
- [ ] 4 blog posts published
- [ ] First free audit delivered (proof + testimonial)
- [ ] 1 paid audit booked (target)
- [ ] LinkedIn backlink from posts pointing to website
```

---

## 📦 Install Commands

```bash
# Create project
npx create-next-app@latest arunkumarsathishkumar-me \
  --typescript --tailwind --app --src-dir=false \
  --import-alias="@/*"

cd arunkumarsathishkumar-me

# Core deps
npm install framer-motion lucide-react clsx tailwind-merge

# Email (contact form + lead magnet)
npm install resend

# Analytics
npm install @vercel/analytics

# Forms (optional — use native fetch + API route instead)
# npm install react-hook-form

# Deploy
npx vercel --prod
```

---

## 💡 Revenue Generation Summary

```markdown
## How the website makes money — 6 ways

1. FREELANCE LEADS
   User reads case study → impressed → fills Work With Me form
   → Discovery call → proposal → ₹15K–₹40K/month retainer

2. PAID AUDITS
   User lands on /audit via Google → books Quick Audit (₹5,000)
   → You deliver → upsell to Deep Audit or monthly retainer

3. RECRUITER / FULL-TIME
   HR searches "Senior Paid Media Executive Bengaluru"
   → Lands on /hire-me → Downloads resume → Schedules intro call

4. AGENCY WHITE-LABEL (Subix PMaaS)
   Agency owner reads /work-with-me → "Agency White-Label" option
   → Discovery call → Subix PMaaS agreement

5. EMAIL LIST (future)
   Downloads audit checklist → added to Resend audience
   → Weekly tips → eventually converts to paid client

6. BLOG SEO (passive)
   Blog post ranks for "Google Ads education India"
   → Education institute finds it → Reads case study → Books a call
```

---

*Built for: Arunkumar Sathishkumar | arunkumarsathishkumar.me | Bengaluru, India*
*Stack: Next.js 14 + Tailwind CSS + Framer Motion + Resend | Deploy: Vercel*
*Version: 2.0 — Revenue-First Edition*
