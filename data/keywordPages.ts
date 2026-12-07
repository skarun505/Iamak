export interface KeywordPage {
  slug: string
  h1: string
  seoTitle: string
  seoDescription: string
  badge: string
  intro: string
  subPoints: string[]
  city: string
  service: string
  targetKeywords: string[]
}

export const keywordPages: KeywordPage[] = [
  // ── Bangalore ─────────────────────────────────────────────────────────────
  {
    slug: 'digital-marketing-freelancer-in-bangalore',
    h1: 'Digital Marketing Freelancer in Bangalore',
    seoTitle: 'Digital Marketing Freelancer in Bangalore | Arunkumar Sathishkumar',
    seoDescription:
      'Arunkumar Sathishkumar — freelance digital marketer in Bangalore with 5+ years managing ₹10.4Cr+ across Google Ads, Meta Ads & CRO for 56+ brands. Available for project sprints and monthly retainers.',
    badge: 'Bengaluru · Freelance',
    intro:
      'Looking for a freelance digital marketer in Bangalore who runs the full stack — not just someone who logs into Ads Manager and checks impressions? I\'m Arunkumar Sathishkumar, based in Bengaluru, and I\'ve spent the last 5+ years managing multi-crore ad budgets across Google Search, Meta, and YouTube for startups, D2C brands, EdTech companies, and real estate developers across Karnataka.',
    subPoints: [
      '₹10.4Cr+ total ad spend managed across platforms',
      '56+ brands across 22+ industries',
      'Google Search · PMax · Meta Advantage+ · YouTube',
      'Server-side GTM tracking and lead qualification systems',
      'Monthly retainer or project-based engagements',
    ],
    city: 'Bengaluru',
    service: 'Digital Marketing',
    targetKeywords: [
      'digital marketing freelancer bangalore',
      'freelance digital marketer bangalore',
      'digital marketing consultant bangalore',
      'digital marketer bengaluru',
      'Arunkumar Sathishkumar',
      'hire digital marketer bangalore',
    ],
  },
  {
    slug: 'performance-marketer-bangalore',
    h1: 'Performance Marketer in Bangalore',
    seoTitle: 'Performance Marketer in Bangalore | Arunkumar Sathishkumar',
    seoDescription:
      'Hire Arunkumar Sathishkumar — a performance marketer in Bangalore managing Google Ads, Meta Ads & full-funnel CRO with 5+ years of experience and ₹10.4Cr+ in ad spend across 56+ brands.',
    badge: 'Bengaluru · Performance Marketing',
    intro:
      'Performance marketing in Bangalore is crowded — everyone claims to drive leads. What separates results from reporting is the depth of tracking, campaign structure, and the follow-up system underneath. I\'m Arunkumar Sathishkumar, and I work with Bangalore-based brands to build acquisition systems that hold up beyond the first 30 days: STAG keyword architecture, first-party audience signals, server-side conversion tracking, and lead scoring in CRM.',
    subPoints: [
      'Google Search & Performance Max campaigns',
      'Meta Advantage+ Shopping & lead generation',
      'Server-side GTM + Meta Conversions API setup',
      'LeadSquared CRM integration and lead scoring',
      'CAC:LTV modeling and budget allocation frameworks',
    ],
    city: 'Bengaluru',
    service: 'Performance Marketing',
    targetKeywords: [
      'performance marketer bangalore',
      'performance marketing bangalore',
      'performance marketing specialist bangalore',
      'paid media expert bangalore',
      'Arunkumar Sathishkumar performance marketing',
    ],
  },
  {
    slug: 'google-ads-expert-bangalore',
    h1: 'Google Ads Expert in Bangalore',
    seoTitle: 'Google Ads Expert in Bangalore | Arunkumar Sathishkumar',
    seoDescription:
      'Arunkumar Sathishkumar — a Google Ads expert in Bangalore running Search, PMax, Shopping & YouTube campaigns. 5+ years, ₹10.4Cr+ managed, 56+ brands. Available for retainers & audits.',
    badge: 'Bengaluru · Google Ads',
    intro:
      'Most Google Ads accounts in Bangalore run on broad-match keywords, outdated bid strategies, and campaign structures built for convenience rather than conversion. I fix that. I\'m Arunkumar Sathishkumar, a Google Ads specialist based in Bengaluru, and I\'ve restructured and managed accounts from ₹50K to ₹5Cr/month — in EdTech, real estate, D2C, healthcare, and more — with a focus on single-theme ad groups, intent segmentation, and eliminating wasted spend at the keyword level.',
    subPoints: [
      'Search, Performance Max, Shopping & YouTube campaigns',
      'Single-Theme Ad Group (STAG) account architecture',
      'Negative keyword matrix to stop wasted spend',
      'Value-based bidding (tCPA / tROAS) calibration',
      'Weekly search term mining and negative expansion',
    ],
    city: 'Bengaluru',
    service: 'Google Ads',
    targetKeywords: [
      'google ads expert bangalore',
      'google ads specialist bangalore',
      'google ads consultant bangalore',
      'google adwords expert bangalore',
      'ppc expert bangalore',
      'Arunkumar Sathishkumar google ads',
    ],
  },
  {
    slug: 'meta-ads-specialist-bangalore',
    h1: 'Meta Ads Specialist in Bangalore',
    seoTitle: 'Meta Ads Specialist in Bangalore | Arunkumar Sathishkumar',
    seoDescription:
      'Arunkumar Sathishkumar — Meta Ads specialist in Bangalore. Facebook & Instagram advertising with Advantage+ campaigns, Conversions API, and creative testing frameworks for D2C, EdTech & real estate.',
    badge: 'Bengaluru · Meta Ads',
    intro:
      'Facebook and Instagram advertising in Bangalore has shifted heavily toward Advantage+ — and most advertisers are either not set up for it or running it wrong. I\'m Arunkumar Sathishkumar, a Meta Ads specialist in Bengaluru who builds campaigns with first-party data, server-side Conversions API tracking, and structured creative testing to keep CPAs stable as audiences saturate.',
    subPoints: [
      'Meta Advantage+ Shopping and Lead campaigns',
      'Facebook & Instagram creative strategy and testing',
      'Server-side Conversions API (CAPI) implementation',
      'Custom audience and lookalike segmentation',
      'Retargeting funnel architecture',
    ],
    city: 'Bengaluru',
    service: 'Meta Ads',
    targetKeywords: [
      'meta ads specialist bangalore',
      'facebook ads expert bangalore',
      'instagram ads specialist bangalore',
      'meta advertising consultant bangalore',
      'facebook ads consultant bangalore',
    ],
  },
  {
    slug: 'paid-media-consultant-bangalore',
    h1: 'Paid Media Consultant in Bangalore',
    seoTitle: 'Paid Media Consultant in Bangalore | Arunkumar Sathishkumar',
    seoDescription:
      'Arunkumar Sathishkumar — freelance paid media consultant in Bangalore. Google Ads, Meta Ads & YouTube managed together with server-side tracking and weekly reporting. ₹10.4Cr+ ad spend managed.',
    badge: 'Bengaluru · Paid Media',
    intro:
      'Running paid media across Google and Meta without a unified tracking and attribution layer means you\'re making budget decisions on bad data. I\'m Arunkumar Sathishkumar, a paid media consultant in Bangalore, and I manage cross-channel acquisition with server-side GTM, Conversions API, and consolidated reporting — so every rupee in your budget is accounted for and every shift in CPA is explainable.',
    subPoints: [
      'Cross-channel Google + Meta campaign management',
      'Unified attribution via server-side GTM + CAPI',
      'Weekly Looker Studio dashboard reporting',
      'Budget allocation and CPA/ROAS target-setting',
      'Full-funnel strategy from awareness to conversion',
    ],
    city: 'Bengaluru',
    service: 'Paid Media',
    targetKeywords: [
      'paid media consultant bangalore',
      'paid media specialist bangalore',
      'paid advertising consultant bangalore',
      'ppc consultant bangalore',
      'paid media manager bangalore',
    ],
  },
  {
    slug: 'lead-generation-expert-bangalore',
    h1: 'Lead Generation Expert in Bangalore',
    seoTitle: 'Lead Generation Expert in Bangalore | Arunkumar Sathishkumar',
    seoDescription:
      'Arunkumar Sathishkumar — lead generation specialist in Bangalore building Google Ads + Meta lead funnels with WhatsApp routing, CRM integration, and qualification scoring for EdTech & real estate.',
    badge: 'Bengaluru · Lead Generation',
    intro:
      'Getting leads is easy. Getting qualified leads that actually convert is the hard part — and it requires more than just a Lead Form. I\'m Arunkumar Sathishkumar, a lead generation expert in Bangalore who builds end-to-end acquisition funnels: high-intent keywords → pre-qualifying landing pages → sub-2-minute WhatsApp routing → CRM scoring in LeadSquared, so your inside sales team only talks to people who are ready to buy.',
    subPoints: [
      'High-intent keyword and Google LSA campaigns',
      'Multi-step qualifying landing pages',
      'Sub-2-minute WhatsApp lead routing automation',
      'LeadSquared CRM lead scoring integration',
      'Lead quality feedback loops with sales teams',
    ],
    city: 'Bengaluru',
    service: 'Lead Generation',
    targetKeywords: [
      'lead generation expert bangalore',
      'lead generation specialist bangalore',
      'b2b lead generation bangalore',
      'real estate lead generation bangalore',
      'edtech lead generation bangalore',
    ],
  },

  // ── Hyderabad ──────────────────────────────────────────────────────────────
  {
    slug: 'google-ads-consultant-hyderabad',
    h1: 'Google Ads Consultant in Hyderabad',
    seoTitle: 'Google Ads Consultant in Hyderabad | Arunkumar Sathishkumar',
    seoDescription:
      'Arunkumar Sathishkumar — Google Ads consultant serving Hyderabad brands remotely. Search, PMax & YouTube campaigns with 5+ years experience and ₹10.4Cr+ in ad spend managed.',
    badge: 'Hyderabad · Google Ads',
    intro:
      'Hyderabad has a fast-growing startup and enterprise ecosystem — and the paid search competition in EdTech, real estate, and IT services is intense. I\'m Arunkumar Sathishkumar, a Google Ads consultant who works with Hyderabad-based brands remotely, with experience across education, real estate, and SaaS verticals. I build the keyword architecture and negative keyword systems that keep your CPCs from being eaten by generic traffic.',
    subPoints: [
      'Google Search & PMax campaign strategy and management',
      'Industry-specific keyword frameworks for Hyderabad markets',
      'Negative keyword matrix and search term audits',
      'Conversion tracking via Google Tag Manager',
      'Remote engagement with weekly calls and live dashboards',
    ],
    city: 'Hyderabad',
    service: 'Google Ads',
    targetKeywords: [
      'google ads consultant hyderabad',
      'google ads expert hyderabad',
      'google ads specialist hyderabad',
      'ppc consultant hyderabad',
      'performance marketer hyderabad',
    ],
  },
  {
    slug: 'performance-marketing-consultant-hyderabad',
    h1: 'Performance Marketing Consultant in Hyderabad',
    seoTitle: 'Performance Marketing Consultant in Hyderabad | Arunkumar Sathishkumar',
    seoDescription:
      'Hire Arunkumar Sathishkumar as a performance marketing consultant for Hyderabad brands. Google Ads, Meta Ads & CRO — remote-first with proven results across 56+ brands and ₹10.4Cr+ ad spend.',
    badge: 'Hyderabad · Performance Marketing',
    intro:
      'I\'m Arunkumar Sathishkumar, a performance marketing consultant serving Hyderabad brands remotely. Over 5+ years I\'ve worked across EdTech, real estate, and D2C companies based in Telangana — managing Google Search, Meta, and YouTube campaigns with a focus on measurable outcomes: lower CPAs, higher lead quality, and attribution that actually reflects reality.',
    subPoints: [
      'Google Ads, Meta Ads & YouTube managed together',
      'Full-funnel strategy from acquisition to conversion',
      'CRM integration and lead quality measurement',
      'Weekly reporting and budget pacing',
      'Remote-first with async communication',
    ],
    city: 'Hyderabad',
    service: 'Performance Marketing',
    targetKeywords: [
      'performance marketing consultant hyderabad',
      'performance marketer hyderabad',
      'digital marketing consultant hyderabad',
      'paid media consultant hyderabad',
      'ppc expert hyderabad',
    ],
  },

  // ── Delhi NCR / Gurugram ───────────────────────────────────────────────────
  {
    slug: 'performance-marketing-consultant-delhi',
    h1: 'Performance Marketing Consultant in Delhi NCR',
    seoTitle: 'Performance Marketing Consultant Delhi NCR | Arunkumar Sathishkumar',
    seoDescription:
      'Arunkumar Sathishkumar — performance marketing consultant for Delhi NCR brands. Google Ads, Meta Ads & full-funnel CRO managed remotely with 5+ years experience across D2C, EdTech & real estate.',
    badge: 'Delhi NCR · Performance Marketing',
    intro:
      'Delhi NCR brands — from Gurugram SaaS startups to Noida EdTech companies — are spending heavily on paid media with thin attribution and inconsistent lead quality. I\'m Arunkumar Sathishkumar, a performance marketing consultant working remotely with Delhi NCR clients to build cleaner campaign structures, tighter conversion tracking, and faster lead routing to inside sales.',
    subPoints: [
      'Google Search, PMax, and Meta campaign management',
      'Server-side conversion tracking setup',
      'CRM lead routing and qualification workflows',
      'Budget allocation and ROAS/CPA modeling',
      'Remote with weekly video syncs and live dashboards',
    ],
    city: 'Delhi NCR',
    service: 'Performance Marketing',
    targetKeywords: [
      'performance marketing consultant delhi',
      'performance marketer delhi ncr',
      'google ads consultant delhi',
      'digital marketing consultant delhi ncr',
      'paid media specialist delhi',
    ],
  },
  {
    slug: 'paid-media-expert-gurugram',
    h1: 'Paid Media Expert in Gurugram',
    seoTitle: 'Paid Media Expert in Gurugram | Arunkumar Sathishkumar',
    seoDescription:
      'Arunkumar Sathishkumar — paid media expert serving Gurugram companies remotely. Google Ads & Meta Ads with full-funnel tracking and CRO for D2C, SaaS & real estate brands.',
    badge: 'Gurugram · Paid Media',
    intro:
      'Gurugram\'s D2C and SaaS ecosystem runs some of the most competitive paid media in India. I\'m Arunkumar Sathishkumar, and I help Gurugram-based companies tighten their paid channels — cutting wasted spend on non-converting search terms, improving Meta creative efficiency, and tying ad events back to real business outcomes through server-side tracking.',
    subPoints: [
      'Google Search & Shopping campaign management',
      'Meta Advantage+ and creative testing frameworks',
      'Server-side GTM and Conversions API implementation',
      'Weekly performance reviews and pacing reports',
      'D2C and SaaS-specific CPA/ROAS strategy',
    ],
    city: 'Gurugram',
    service: 'Paid Media',
    targetKeywords: [
      'paid media expert gurugram',
      'google ads consultant gurugram',
      'performance marketer gurugram',
      'digital marketing consultant gurugram',
      'ppc specialist gurugram',
    ],
  },

  // ── Chennai ────────────────────────────────────────────────────────────────
  {
    slug: 'google-ads-specialist-chennai',
    h1: 'Google Ads Specialist in Chennai',
    seoTitle: 'Google Ads Specialist in Chennai | Arunkumar Sathishkumar',
    seoDescription:
      'Arunkumar Sathishkumar — Google Ads specialist serving Chennai brands remotely. Managed 56+ brands across Tamil Nadu with Search, PMax & Shopping campaigns. 5+ years, ₹10.4Cr+ ad spend.',
    badge: 'Chennai · Google Ads',
    intro:
      'I\'m Arunkumar Sathishkumar, a Google Ads specialist originally from Tamil Nadu, and I work with Chennai-based brands across education, real estate, healthcare, and retail. I know the Tamil Nadu market well — the search intent patterns, the competitive CPCs in education, and the creative preferences that convert in this region.',
    subPoints: [
      'Google Search & PMax campaigns for Chennai markets',
      'Tamil Nadu region-specific keyword strategy',
      'Education, real estate & healthcare vertical expertise',
      'Negative keyword management to reduce wasted spend',
      'Conversion tracking and performance reporting',
    ],
    city: 'Chennai',
    service: 'Google Ads',
    targetKeywords: [
      'google ads specialist chennai',
      'google ads consultant chennai',
      'ppc expert chennai',
      'performance marketer chennai',
      'digital marketing consultant chennai',
      'google ads expert tamil nadu',
    ],
  },
  {
    slug: 'digital-marketing-consultant-chennai',
    h1: 'Digital Marketing Consultant in Chennai',
    seoTitle: 'Digital Marketing Consultant in Chennai | Arunkumar Sathishkumar',
    seoDescription:
      'Arunkumar Sathishkumar — digital marketing consultant for Chennai businesses. Google Ads, Meta Ads & WhatsApp automation for education, real estate & D2C brands across Tamil Nadu.',
    badge: 'Chennai · Digital Marketing',
    intro:
      'Chennai businesses across education, real estate, and retail are investing more in digital — but the gap between ad spend and qualified pipeline remains wide. I\'m Arunkumar Sathishkumar, a digital marketing consultant working with Chennai brands to close that gap with better campaign structure, WhatsApp lead routing, and CRM integration that gives your sales team a real-time view of lead intent.',
    subPoints: [
      'Google Ads & Meta campaign strategy and management',
      'WhatsApp Business automation for instant lead routing',
      'CRM integration and lead qualification scoring',
      'Regional creative strategy for Tamil Nadu audiences',
      'Monthly reporting with actionable insights',
    ],
    city: 'Chennai',
    service: 'Digital Marketing',
    targetKeywords: [
      'digital marketing consultant chennai',
      'digital marketer chennai',
      'performance marketer chennai tamil nadu',
      'paid media consultant chennai',
      'facebook ads specialist chennai',
    ],
  },

  // ── Mumbai ─────────────────────────────────────────────────────────────────
  {
    slug: 'digital-marketing-consultant-mumbai',
    h1: 'Digital Marketing Consultant in Mumbai',
    seoTitle: 'Digital Marketing Consultant in Mumbai | Arunkumar Sathishkumar',
    seoDescription:
      'Arunkumar Sathishkumar — digital marketing consultant for Mumbai brands. Google Ads, Meta Ads & performance marketing with 5+ years and ₹10.4Cr+ in managed spend across D2C & real estate.',
    badge: 'Mumbai · Digital Marketing',
    intro:
      'Mumbai\'s D2C, real estate, and financial services sectors run some of the highest-stakes paid media campaigns in India. I\'m Arunkumar Sathishkumar, a digital marketing consultant working with Mumbai brands to bring structure, attribution clarity, and creative discipline to their paid channels — without bloated agency retainers.',
    subPoints: [
      'Google Ads and Meta Ads managed together',
      'D2C and real estate-specific campaign architecture',
      'Server-side conversion tracking and attribution',
      'Creative testing frameworks for Meta feeds and stories',
      'Transparent monthly reporting with full data access',
    ],
    city: 'Mumbai',
    service: 'Digital Marketing',
    targetKeywords: [
      'digital marketing consultant mumbai',
      'performance marketer mumbai',
      'google ads expert mumbai',
      'paid media specialist mumbai',
      'facebook ads consultant mumbai',
    ],
  },

  // ── Pan-India / Freelance ──────────────────────────────────────────────────
  {
    slug: 'freelance-performance-marketer-india',
    h1: 'Freelance Performance Marketer in India',
    seoTitle: 'Freelance Performance Marketer India | Arunkumar Sathishkumar',
    seoDescription:
      'Arunkumar Sathishkumar — freelance performance marketer based in Bangalore serving brands across India. Google Ads, Meta Ads & server-side CRO. 5+ years, ₹10.4Cr+ managed, 56+ brands.',
    badge: 'India · Freelance',
    intro:
      'I\'m Arunkumar Sathishkumar, a freelance performance marketer based in Bengaluru, working with brands across India — from funded EdTech startups in Noida to D2C brands in Mumbai and real estate developers in Hyderabad. Remote-first, async-friendly, and structured for accountability: live dashboards, weekly calls, and clear performance targets agreed upfront.',
    subPoints: [
      'Google Ads, Meta Ads & YouTube — all platforms',
      'Remote-first with Bangalore-based support',
      'Project sprints and monthly retainers available',
      'Full-funnel from acquisition to CRM conversion',
      '56+ brands across 22+ industries served',
    ],
    city: 'India (Remote)',
    service: 'Performance Marketing',
    targetKeywords: [
      'freelance performance marketer india',
      'freelance digital marketer india',
      'hire freelance performance marketer',
      'remote performance marketing consultant india',
      'independent performance marketer india',
    ],
  },
  {
    slug: 'ppc-expert-india',
    h1: 'PPC Expert in India',
    seoTitle: 'PPC Expert India | Arunkumar Sathishkumar — Google & Meta Ads',
    seoDescription:
      'Arunkumar Sathishkumar — PPC expert in India managing Google Ads, Meta Ads & YouTube campaigns. 5+ years, ₹10.4Cr+ managed across 56+ brands. Available for retainers & one-time audits.',
    badge: 'India · PPC',
    intro:
      'PPC in India is increasingly complex — broad-match creep, Advantage+ black boxes, rising CPCs, and attribution gaps across Google and Meta. I\'m Arunkumar Sathishkumar, a PPC expert who manages paid campaigns across both platforms with a systems-oriented approach: structured keyword hierarchies, creative testing, server-side tracking, and CRM-connected lead scoring.',
    subPoints: [
      'Google Search, PMax & Meta Advantage+ management',
      'Cross-platform budget allocation and ROAS modeling',
      'Single-Theme Ad Group architecture for Google Search',
      'Server-side GTM + Meta Conversions API for clean attribution',
      'Campaigns managed from ₹50K to ₹5Cr/month',
    ],
    city: 'India',
    service: 'PPC',
    targetKeywords: [
      'ppc expert india',
      'ppc specialist india',
      'google ads expert india',
      'pay per click consultant india',
      'paid search expert india',
    ],
  },

  // ── Vertical / Niche ──────────────────────────────────────────────────────
  {
    slug: 'edtech-performance-marketer',
    h1: 'EdTech Performance Marketer',
    seoTitle: 'EdTech Performance Marketer India | Arunkumar Sathishkumar',
    seoDescription:
      'Arunkumar Sathishkumar — EdTech performance marketer with deep experience in education lead generation, qualification funnels, CRM integration & WhatsApp routing. 5+ years, ₹5Cr+/month managed.',
    badge: 'EdTech · Specialist',
    intro:
      'EdTech paid media has a unique challenge: leads are cheap, but quality varies wildly, and the wrong CPA target destroys enrollment economics. I\'m Arunkumar Sathishkumar, and I\'ve spent years inside EdTech companies (UNext Learning / Manipal Group) managing ₹5Cr+/month in Google and Meta spend — with lead qualification funnels, LeadSquared CRM scoring, and WhatsApp routing that routes high-intent leads to counselors in under 2 minutes.',
    subPoints: [
      'Google Search & PMax for education-intent queries',
      'Meta lead generation with qualification pre-screens',
      'LeadSquared CRM integration and lifecycle automation',
      'Sub-2-minute WhatsApp routing for high-intent leads',
      'Enrollment-stage CAC tracking and ROAS modeling',
    ],
    city: 'India',
    service: 'EdTech Performance Marketing',
    targetKeywords: [
      'edtech performance marketer',
      'edtech digital marketing consultant',
      'education lead generation specialist india',
      'online education google ads expert',
      'edtech paid media consultant',
    ],
  },
  {
    slug: 'real-estate-google-ads-consultant',
    h1: 'Real Estate Google Ads Consultant',
    seoTitle: 'Real Estate Google Ads Consultant India | Arunkumar Sathishkumar',
    seoDescription:
      'Arunkumar Sathishkumar — real estate Google Ads consultant specializing in high-value property lead generation. Google Search, Local Service Ads, and Meta campaigns for real estate developers across India.',
    badge: 'Real Estate · Google Ads',
    intro:
      'Real estate Google Ads campaigns bleed money on generic searches: "2bhk flats", "apartments near me", "property in bangalore". Getting the keyword architecture right — intent segmentation, negative keyword matrices, and geo-specific ad groups — is what separates a ₹500 CPL from a ₹5,000 one. I\'m Arunkumar Sathishkumar, and I\'ve managed high-budget real estate campaigns for developers across Bangalore, Chennai, and Hyderabad.',
    subPoints: [
      'Project-specific keyword architecture and geo-targeting',
      'High-intent exact-match lead capture campaigns',
      'Google Local Service Ads for regional developers',
      'Meta Lead Ads with qualification pre-screens',
      'CRM integration to track lead-to-site-visit conversion',
    ],
    city: 'India',
    service: 'Real Estate Google Ads',
    targetKeywords: [
      'real estate google ads consultant india',
      'real estate ppc expert india',
      'property developer digital marketer',
      'real estate performance marketer bangalore',
      'real estate lead generation google ads',
    ],
  },
  {
    slug: 'ecommerce-google-ads-specialist',
    h1: 'E-Commerce Google Ads Specialist',
    seoTitle: 'E-Commerce Google Ads Specialist India | Arunkumar Sathishkumar',
    seoDescription:
      'Arunkumar Sathishkumar — e-commerce Google Ads specialist managing Shopping, PMax & Search for D2C brands across India. First-party signals, ROAS optimization & inventory-aligned campaign strategy.',
    badge: 'E-Commerce · Google Ads',
    intro:
      'E-commerce Google Ads needs a different playbook than lead generation — Shopping feed quality, PMax asset groups, inventory-aware bidding, and first-party customer match signals all matter. I\'m Arunkumar Sathishkumar, and I manage Google Shopping and Performance Max campaigns for D2C brands across India with a focus on sustainable ROAS — not just launch month numbers.',
    subPoints: [
      'Google Shopping and Performance Max campaign management',
      'Product feed optimization and custom labels',
      'First-party customer match and audience signals',
      'Seasonality and inventory-aware bid adjustments',
      'ROAS-positive scaling strategy for festive seasons',
    ],
    city: 'India',
    service: 'E-Commerce Google Ads',
    targetKeywords: [
      'ecommerce google ads specialist india',
      'google shopping ads expert india',
      'd2c performance marketer india',
      'performance max specialist india',
      'ecommerce ppc consultant india',
    ],
  },

  // ── Technical / Tool-Specific ─────────────────────────────────────────────
  {
    slug: 'server-side-tracking-gtm-india',
    h1: 'Server-Side GTM Tracking Consultant in India',
    seoTitle: 'Server-Side GTM Tracking Consultant India | Arunkumar Sathishkumar',
    seoDescription:
      'Arunkumar Sathishkumar — server-side GTM and Conversions API specialist in India. Fix iOS-broken attribution, improve Meta event match quality, and recover lost conversion data with sGTM setups.',
    badge: 'Technical · sGTM & CAPI',
    intro:
      'Client-side tracking is broken — iOS privacy changes and browser restrictions mean you\'re likely under-reporting 20–40% of your conversions in Meta and Google. I\'m Arunkumar Sathishkumar, and I set up server-side Google Tag Manager containers and Meta Conversions API to restore the event data your ad platforms need to optimize bidding correctly and attribute sales accurately.',
    subPoints: [
      'Server-side GTM container setup and configuration',
      'Meta Conversions API (CAPI) implementation',
      'Google Ads enhanced conversions via sGTM',
      'Meta event match quality score improvement',
      'First-party data layer architecture',
    ],
    city: 'India',
    service: 'Server-Side Tracking',
    targetKeywords: [
      'server side gtm consultant india',
      'server side tracking india',
      'meta conversions api setup india',
      'sgtm implementation bangalore',
      'google tag manager server side india',
    ],
  },
  {
    slug: 'whatsapp-marketing-automation-bangalore',
    h1: 'WhatsApp Marketing Automation — Bangalore',
    seoTitle: 'WhatsApp Marketing Automation Bangalore | Arunkumar Sathishkumar',
    seoDescription:
      'Arunkumar Sathishkumar — WhatsApp Business API automation consultant in Bangalore. Lead routing, drip sequences, CRM integration & qualification workflows for EdTech, real estate & D2C brands.',
    badge: 'Bengaluru · WhatsApp Automation',
    intro:
      'WhatsApp is where India\'s leads actually respond — but most businesses don\'t have a proper routing and follow-up system in place. I\'m Arunkumar Sathishkumar, and I build WhatsApp Business automation workflows that route new leads to the right counselor or sales rep in under 2 minutes, with CRM-connected drip sequences and intent-based follow-up scheduling.',
    subPoints: [
      'WhatsApp Business API setup and integration',
      'Automated lead routing to sales teams in under 2 minutes',
      'CRM-synced drip sequences and follow-up automation',
      'Lead qualification workflows via WhatsApp conversation',
      'Analytics and conversation-to-conversion tracking',
    ],
    city: 'Bengaluru',
    service: 'WhatsApp Automation',
    targetKeywords: [
      'whatsapp marketing automation bangalore',
      'whatsapp business api consultant bangalore',
      'whatsapp lead generation bangalore',
      'whatsapp crm integration india',
      'whatsapp automation marketing india',
    ],
  },

  // ── Audit CTA ─────────────────────────────────────────────────────────────
  {
    slug: 'stop-wasting-ad-spend',
    h1: 'Stop Wasting Ad Spend — Free Google Ads Audit',
    seoTitle: 'Stop Wasting Ad Spend | Free Google Ads Audit — Arunkumar Sathishkumar',
    seoDescription:
      'Is your Google Ads account burning budget on the wrong keywords? Arunkumar Sathishkumar offers a free 30-minute ad spend audit to find exactly where your money is going — and how to fix it.',
    badge: 'Free Audit · Google Ads',
    intro:
      'The average Google Ads account wastes 30–40% of its budget on searches that will never convert — broad-match bleed, competitor name traffic, and keyword cannibalization between campaigns. I\'m Arunkumar Sathishkumar, and I offer a free 30-minute account review to show you exactly where your ad spend is leaking and what a restructured account would look like.',
    subPoints: [
      'Search terms analysis — find what\'s eating your budget',
      'Match type audit — broad vs exact vs phrase bleed',
      'Keyword cannibalization check across campaigns',
      'Landing page to keyword relevance review',
      'Free 30-minute call — no pitch, just findings',
    ],
    city: 'India',
    service: 'Ad Spend Audit',
    targetKeywords: [
      'stop wasting ad spend',
      'google ads audit india',
      'free google ads audit bangalore',
      'google ads account review india',
      'wasted ad spend audit',
      'google ads budget waste fix',
    ],
  },

  // ── International ─────────────────────────────────────────────────────────
  {
    slug: 'digital-marketing-consultant-dubai-uae',
    h1: 'Digital Marketing Consultant — Dubai & UAE',
    seoTitle: 'Digital Marketing Consultant Dubai UAE | Arunkumar Sathishkumar',
    seoDescription:
      'Arunkumar Sathishkumar — digital marketing consultant for Dubai and UAE brands. Google Ads & Meta advertising tailored for the GCC market, with 5+ years India & UAE experience.',
    badge: 'Dubai · UAE',
    intro:
      'Dubai and the UAE have a unique paid media landscape — high-value consumer markets, premium CPCs, and audiences split between Arabic and English search intent. I\'m Arunkumar Sathishkumar, and I work with India-based brands expanding into the UAE as well as UAE-based companies looking for structured Google and Meta campaign management with proper attribution.',
    subPoints: [
      'Google Ads for UAE/GCC market search behavior',
      'Meta advertising with region-specific creative strategy',
      'Arabic and English keyword targeting',
      'Cross-currency budget and ROAS modeling (AED/INR)',
      'Remote engagement with UAE timezone-friendly calls',
    ],
    city: 'Dubai, UAE',
    service: 'Digital Marketing',
    targetKeywords: [
      'digital marketing consultant dubai',
      'digital marketing consultant uae',
      'google ads expert dubai',
      'performance marketer uae',
      'paid media consultant dubai',
      'indian digital marketer dubai',
    ],
  },
]
