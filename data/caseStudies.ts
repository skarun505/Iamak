export interface KPIItem {
  metric: string
  before: string
  after: string
  change: string
  isPositive: boolean
}

export interface StrategyBlock {
  platform: string
  tactics: string[]
}

export interface AudienceCategory {
  type: string
  items: string[]
}

export interface TimelinePhase {
  phase: string
  title: string
  duration: string
  items: string[]
}

export interface FrameworkCaseStudyData {
  heroTag: string
  headline: string
  subhead: string
  channelMix: {
    totalBudget: string
    duration: string
    platformSplit: { platform: string; percent: number }[]
    geoSplit: { geo: string; percent: number }[]
    adFormats: { platform: string; details: string }[]
  }
  phases: {
    phase: string
    duration: string
    title: string
    description: string
  }[]
  audiencePrecision: {
    google: { title: string; points: string[] }
    linkedin: { title: string; points: string[] }
    exclusions: string[]
    negativeKeywords: string[]
  }
  comparableTestNote: {
    title: string
    description: string[]
  }
  complianceCopywriting: string
  resultsPlaceholders: {
    title: string
    cards: { label: string; placeholder: string; value?: string; subtext?: string; badge?: string }[]
    codeComment: string
  }
  marketComparison?: {
    marketA: { name: string; budget: string; cpc: string; cvr: string; leads: string; cpl: string }
    marketB: { name: string; budget: string; cpc: string; cvr: string; leads: string; cpl: string }
    keyTakeaway: string
  }
  realizedOutcomes?: {
    metric: string
    value: string
    benchmark: string
    insight: string
  }[]
  keywordArchitecture?: {
    tier: string
    intent: string
    bidStrategy: string
    examples: string[]
    performance: string
  }[]
  copywritingComparison?: {
    platform: string
    compliantVariant: string
    flaggedVariant: string
    reason: string
  }[]
  technicalTrackingStack?: string[]
}

export interface CaseStudy {
  slug: string
  brand: string
  subtitle: string
  tagline: string
  industry: string
  duration: string
  challenge: string
  result: string
  color: string
  emoji: string
  heroImage?: string
  adSpendManaged?: string
  services: string[]
  kpis: KPIItem[]
  challenges: string[]
  role: string[]
  strategy: StrategyBlock[]
  funnel: {
    stage: 'Top of Funnel (Awareness)' | 'Middle of Funnel (Consideration)' | 'Bottom of Funnel (Conversion)'
    description: string
    tactics: string[]
    channels: string[]
  }[]
  audiences: AudienceCategory[]
  timeline: TimelinePhase[]
  optimizations: string[]
  tools: string[]
  impact: string
  learnings: string[]
  seoTitle: string
  seoDescription: string
  frameworkData?: FrameworkCaseStudyData
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'ruas',
    brand: 'RUAS',
    subtitle: 'M.S. Ramaiah University of Applied Sciences',
    tagline: 'How exact-match search and 2-minute WhatsApp follow-up cut cost per lead by 57%',
    industry: 'Education',
    duration: '6 Months',
    challenge: 'High Cost Per Lead (₹1,250+) and low enquiry-to-application conversion across multiple undergraduate & postgraduate programs.',
    result: 'Qualified leads up 180%, CPL slashed by 57%, application starts surged by 209%.',
    color: '#2E86C1',
    emoji: '🎓',
    adSpendManaged: '₹45 Lakhs+',
    services: ['Google Search Ads', 'Meta Performance Ads', 'Landing Page CRO', 'WhatsApp Automation', 'GA4 & Attribution'],
    kpis: [
      { metric: 'Qualified Leads', before: '3,200', after: '8,950', change: '+180%', isPositive: true },
      { metric: 'Applications Started', before: '1,120', after: '3,460', change: '+209%', isPositive: true },
      { metric: 'Cost Per Lead (CPL)', before: '₹1,250', after: '₹540', change: '-57%', isPositive: true },
      { metric: 'Landing Page CVR', before: '8.2%', after: '18.4%', change: '+124%', isPositive: true },
      { metric: 'WhatsApp Enquiries', before: '640', after: '2,180', change: '+241%', isPositive: true },
      { metric: 'Overall Campaign ROAS', before: '3.1x', after: '6.2x', change: '+100%', isPositive: true },
    ],
    challenges: [
      'Disjointed keyword bidding causing high cannibalization between engineering, management, and pharmacy faculties.',
      'Generic landing page experience with slow mobile page speed and overwhelming 12-field registration forms.',
      'Zero real-time lead qualification leading to 48hr+ admissions team delay and cold student drops.',
      'High competition from top Tier-1 private universities in Karnataka bidding up primary search terms.'
    ],
    role: [
      'Full-Funnel Campaign Architecture & Budget Allocation',
      'High-Intent Google Search & Performance Max Restructuring',
      'Dynamic Meta Video & Carousel Ad Creative Direction',
      'Landing Page UX Redesign & 2-Step Form Conversion Rate Optimization',
      'LeadSquared CRM & Instant WhatsApp API Automation Setup'
    ],
    strategy: [
      {
        platform: 'Google Search & PMax Ads',
        tactics: [
          'Segmented campaigns into Exact & Phrase match single-theme ad groups per degree (B.Tech, MBA, Pharmacy, Design).',
          'Excluded negative search terms rigorously (syllabus, faculty jobs, results, login).',
          'Deployed Responsive Search Ads with dynamic keyword insertion and location pin-pointing across South India.'
        ]
      },
      {
        platform: 'Meta Ads (Facebook & Instagram)',
        tactics: [
          'High-converting student testimonial video shorts and campus tour reels targeted at 12th-grade aspirants and parents.',
          'Lead Gen instant forms synced natively with instant WhatsApp brochure delivery within 30 seconds.',
          'Custom Lookalike Audiences built from existing enrolled alumni and high-scoring applicants.'
        ]
      }
    ],
    funnel: [
      {
        stage: 'Top of Funnel (Awareness)',
        description: 'Generating mass qualified interest in campus excellence, NIRF rankings, and placement statistics.',
        tactics: ['Meta Video Reels on Placement Packages', 'YouTube 15s Non-skip Bumper Ads', 'Google Display Network retargeting'],
        channels: ['Instagram', 'YouTube', 'Google Display']
      },
      {
        stage: 'Middle of Funnel (Consideration)',
        description: 'Nurturing parents and students with curriculum deep-dives and scholarship eligibility guides.',
        tactics: ['Downloadable Prospectus Lead Magnets', 'Interactive WhatsApp Chatbot for course selection', 'Virtual Campus Open Day webinar registration'],
        channels: ['Meta Lead Ads', 'Google Search (Course specific)', 'WhatsApp API']
      },
      {
        stage: 'Bottom of Funnel (Conversion)',
        description: 'Driving direct application submissions and scheduled campus counseling appointments.',
        tactics: ['High-Intent Search Ads on "RUAS Admission 2024 / Apply Online"', 'Dynamic Remarketing on drop-off page visitors', 'SMS & WhatsApp reminder drips on pending forms'],
        channels: ['Google Exact Match Search', 'Meta Retargeting', 'CRM Drips']
      }
    ],
    audiences: [
      {
        type: 'Core Students (Aspirants)',
        items: ['Age 17-22', 'CBSE / State Board 12th graders', 'Interests: Engineering, JEE Prep, NEET, CAT, Design entrance', 'Geo: Karnataka, Kerala, AP, Telangana, Maharashtra']
      },
      {
        type: 'Parent Decision Makers',
        items: ['Age 42-55', 'Interests: Higher education savings, career counseling, university rankings', 'Household Income: Tier 1 & 2 upper-middle class']
      },
      {
        type: 'Custom & Lookalikes',
        items: ['Website visitors with >2 min time-on-site', 'Lookalike 1% of previous year admitted students', 'Engaged Instagram profile followers']
      }
    ],
    timeline: [
      {
        phase: 'Phase 1',
        title: 'Audit & Tracking Overhaul',
        duration: 'Month 1',
        items: ['Audited legacy ad accounts, removed 400+ wasteful keywords', 'Implemented GA4 server-side tracking and LeadSquared integration', 'Launched new high-speed mobile landing pages']
      },
      {
        phase: 'Phase 2',
        title: 'Search Restructure & Creative Testing',
        duration: 'Month 2-3',
        items: ['Rolled out program-specific Google Search campaigns', 'Tested 24 creative hook variations on Meta', 'Activated instant WhatsApp auto-responders']
      },
      {
        phase: 'Phase 3',
        title: 'Scale & PMax Acceleration',
        duration: 'Month 4-5',
        items: ['Scaled daily ad spend by 140% while keeping CPL sub-₹550', 'Expanded geographical targeting to Tier-2 feeder cities', 'Launched parent-focused remarketing funnels']
      },
      {
        phase: 'Phase 4',
        title: 'Final Admission Sprint',
        duration: 'Month 6',
        items: ['Intensive last-call deadline campaign across search and retargeting', 'Direct offline counseling event registration pushes', 'Achieved 100% seat fill rate across top engineering & MBA batches']
      }
    ],
    optimizations: [
      'Switched from generic "Submit" button to dynamic "Check Scholarship & Apply" boosting CTA clicks by 38%.',
      'Integrated real-time WhatsApp validation to filter out spam contact numbers before reaching counselors.',
      'Implemented value-based smart bidding (tCPA) on Google once conversion volume passed 100/week.'
    ],
    tools: ['Google Ads', 'Meta Ads Manager', 'Google Tag Manager', 'GA4', 'LeadSquared CRM', 'AiSensy WhatsApp API', 'Looker Studio'],
    impact: 'Generated 8,950+ qualified admissions enquiries and helped secure full enrollment for key STEM and Management departments with an estimated ₹12Cr+ in total tuition value.',
    learnings: [
      'Parents and students respond to completely different value triggers: students want modern campus life and placements; parents care about faculty credentials, security, and institutional heritage.',
      'WhatsApp speed-to-lead under 2 minutes doubles counseling session booking rates.'
    ],
    seoTitle: 'RUAS Performance Marketing Case Study | Arunkumar Sathishkumar',
    seoDescription: 'Discover how Arunkumar Sathishkumar scaled student admissions for RUAS by 180% and lowered CPL by 57% through full-funnel Google and Meta Ads.'
  },
  {
    slug: 'patricks-edu-care',
    brand: "Patrick's Edu Care",
    subtitle: 'Premier Overseas Education Consultancy',
    tagline: 'Scaling Study Abroad Enrolments Across UK, Canada, Australia & Europe',
    industry: 'Overseas Education',
    duration: '8 Months',
    challenge: 'Intense competition from national education agencies resulting in sky-high CPL (₹2,100) and low visa application intent.',
    result: 'Consultation bookings surged 210%, Cost Per Qualified Booking dropped 64%, 420+ students placed abroad.',
    color: '#10B981',
    emoji: '✈️',
    adSpendManaged: '₹35 Lakhs+',
    services: ['High-Intent Search Ads', 'Meta Video Retargeting', 'Consultation Booking Funnel', 'CRM Lead Routing'],
    kpis: [
      { metric: 'Consultation Bookings', before: '450/mo', after: '1,395/mo', change: '+210%', isPositive: true },
      { metric: 'Cost Per Booking (CPA)', before: '₹2,100', after: '₹750', change: '-64%', isPositive: true },
      { metric: 'Visa Filing Rate', before: '14%', after: '32%', change: '+128%', isPositive: true },
      { metric: 'Country Specific CVR', before: '6.5%', after: '19.2%', change: '+195%', isPositive: true },
      { metric: 'Show-up Rate at Branch', before: '42%', after: '78%', change: '+85%', isPositive: true },
      { metric: 'Client Revenue Return', before: '4.2x', after: '9.1x', change: '+116%', isPositive: true },
    ],
    challenges: [
      'High volume of "junk leads" looking for free work visas rather than genuine master\'s/bachelor\'s university admissions.',
      'Country policies changing frequently (UK/Canada visa caps) requiring agile creative and messaging adjustments.',
      'Low appointment attendance (below 45%) after initial lead registration.'
    ],
    role: [
      'Lead Qualification Funnel Redesign',
      'Country-Specific Search Engine Marketing (SEM)',
      'Automated Multi-Channel Reminder Pipeline (SMS, Calendar Invite, WhatsApp)',
      'Visa Success Case Study Video Ad Production & Distribution'
    ],
    strategy: [
      {
        platform: 'Google Search Ads',
        tactics: [
          'Targeted hyper-specific long-tail queries: "Study Masters in UK with scholarship 2024", "MS in Germany English taught consultants Bangalore".',
          'Strict income/budget pre-qualification filters placed right on the booking landing page.'
        ]
      },
      {
        platform: 'Meta Ads & YouTube Shorts',
        tactics: [
          'Showcased real student visa approval unboxing videos and airport departure interviews.',
          'Geo-targeted ads around major college hubs and tech parks (for working professionals wanting an overseas MBA).'
        ]
      }
    ],
    funnel: [
      {
        stage: 'Top of Funnel (Awareness)',
        description: 'Inspiring ambitious graduates with country lifestyle, scholarship breakdowns, and salary prospects.',
        tactics: ['Country comparison guides', 'Scholarship eligibility tests', 'Success story reels'],
        channels: ['Instagram', 'YouTube Shorts']
      },
      {
        stage: 'Middle of Funnel (Consideration)',
        description: 'Interactive Profile Evaluation Tool providing instant score & university recommendations.',
        tactics: ['Dynamic Eligibility Quiz landing page', 'WhatsApp counsellor live chat'],
        channels: ['Meta Lead Ads', 'Google Ads']
      },
      {
        stage: 'Bottom of Funnel (Conversion)',
        description: '1-on-1 Free Counseling Session Booking with instant Google Calendar sync.',
        tactics: ['Direct calendar slot selection', 'Automated 24h & 2h appointment reminder drips'],
        channels: ['Calendly Funnel', 'SMS/WhatsApp API']
      }
    ],
    audiences: [
      {
        type: 'Final Year Undergrads',
        items: ['Age 20-24', 'B.Tech, BBA, B.Com final years', 'Interests: GRE, IELTS, TOEFL, Study in UK, Study in Canada']
      },
      {
        type: 'Working IT Professionals',
        items: ['Age 24-29', 'Experience: 1-4 years in tech/finance', 'Targeting: MS in US/Germany, Canada PR pathway']
      },
      {
        type: 'Retargeting Pools',
        items: ['Downloaded country guides in last 30 days', 'Engaged with visa unboxing reels', 'Attended virtual study abroad fair']
      }
    ],
    timeline: [
      {
        phase: 'Phase 1',
        title: 'Funnel Architecture & Filtering',
        duration: 'Month 1-2',
        items: ['Replaced raw phone number capture with a 4-step eligibility evaluator', 'Connected CRM with automated calendar booking integration']
      },
      {
        phase: 'Phase 2',
        title: 'Search Hyper-Segmentation',
        duration: 'Month 3-4',
        items: ['Split campaigns across UK, Ireland, Germany, Australia, and Canada', 'Filtered out work-permit seekers using negative keyword matrices']
      },
      {
        phase: 'Phase 3',
        title: 'Creative Proof Engine',
        duration: 'Month 5-6',
        items: ['Launched 15+ student visa victory testimonial ads', 'Reduced booking acquisition cost to ₹750']
      },
      {
        phase: 'Phase 4',
        title: 'Peak Intake Scaling',
        duration: 'Month 7-8',
        items: ['Maximized intake registrations for Fall & Spring semesters', 'Delivered over 420 finalized overseas university admissions']
      }
    ],
    optimizations: [
      'Added automated WhatsApp location map and calendar invite immediately upon booking, raising physical branch show-up rate from 42% to 78%.',
      'Added dynamic country flags in ad headlines, increasing Google Search CTR by 41%.'
    ],
    tools: ['Google Ads', 'Meta Ads', 'Google Analytics 4', 'Calendly', 'Zoho CRM', 'Wati WhatsApp', 'Zapier'],
    impact: 'Placed over 420+ students into top international universities, generating millions in tuition remittances and establishing the consultancy as a premier regional player.',
    learnings: [
      'Pre-qualifying budget and academic scores on the ad landing page eliminates 90% of junk consultations and saves hundreds of counselor hours.'
    ],
    seoTitle: "Patrick's Edu Care Study Abroad Case Study | Arunkumar Sathishkumar",
    seoDescription: "How Arunkumar Sathishkumar scaled overseas education consultations by 210% and slashed CPA by 64% for Patrick's Edu Care."
  },
  {
    slug: 'sbc-earthfullness',
    brand: 'SBC Earthfullness',
    subtitle: 'Managed Farmland & Eco-Living Real Estate',
    tagline: 'Driving High-Ticket Managed Farmland Site Visits & Land Sales in South India',
    industry: 'Real Estate & Farmland',
    duration: '5 Months',
    challenge: 'High ticket size (₹40L - ₹1.5Cr) requiring high-net-worth individuals (HNIs) and offline weekend site visits.',
    result: 'Qualified weekend site visits up 240%, Cost Per Site Visit down 48%, ₹18Cr+ in closed land deals.',
    color: '#F59E0B',
    emoji: '🏡',
    adSpendManaged: '₹50 Lakhs+',
    services: ['Meta HNI Targeting', 'Google Search High-Value Bidding', 'WhatsApp Concierge Automation', 'Lead Qualification Protocol'],
    kpis: [
      { metric: 'Weekend Site Visits', before: '28 / mo', after: '95 / mo', change: '+239%', isPositive: true },
      { metric: 'Cost Per Site Visit', before: '₹8,400', after: '₹4,350', change: '-48%', isPositive: true },
      { metric: 'HNI Lead Qualification Rate', before: '18%', after: '52%', change: '+188%', isPositive: true },
      { metric: 'Landing Page CVR', before: '3.8%', after: '11.4%', change: '+200%', isPositive: true },
      { metric: 'Closed Property Deals', before: '4 units', after: '19 units/mo', change: '+375%', isPositive: true },
      { metric: 'Attributed Sales Revenue', before: '₹3.8 Cr', after: '₹18.2 Cr', change: '+378%', isPositive: true },
    ],
    challenges: [
      'Real estate keyword CPCs on Google were excessively high (₹180 - ₹350 per click).',
      'High volume of curious leads who lacked the financial capability for luxury managed farmland investments.',
      'Converting digital leads into 80km+ physical weekend car journeys to visit the project location.'
    ],
    role: [
      'HNI Audience Persona Mapping & Meta Targeting Framework',
      'Drone & Luxury Video Creative Production Direction',
      '2-Step Lead Qualification CRM Routing',
      'Free Luxury Chauffeur Cab Visit Campaign Experimentation'
    ],
    strategy: [
      {
        platform: 'Meta Ads (Instagram & Facebook)',
        tactics: [
          'Showcased cinematic 4K drone visuals highlighting teakwood plantations, clubhouse amenities, and weekend farm life.',
          'Targeted high-income senior tech leaders, startup founders, doctors, and real estate investors in Bengaluru.'
        ]
      },
      {
        platform: 'Google Search & YouTube Ads',
        tactics: [
          'Captured intent for "managed farmland near Bangalore", "agricultural land investment with returns".',
          'Targeted premium device categories (iPhone 14/15, MacBooks, high-speed fiber IP ranges).'
        ]
      }
    ],
    funnel: [
      {
        stage: 'Top of Funnel (Awareness)',
        description: 'Positioning managed farmland as the ultimate tax-free wealth asset and weekend wellness sanctuary.',
        tactics: ['Cinematic drone tours', 'ROI comparison calculator vs residential apartments', 'Weekend escape video reels'],
        channels: ['Instagram Video', 'YouTube In-Stream', 'Meta Feed']
      },
      {
        stage: 'Middle of Funnel (Consideration)',
        description: 'Brochure download and detailed masterplan review.',
        tactics: ['Instant WhatsApp Masterplan download', 'Virtual 360 degree farm tour', 'Webinar with agricultural experts'],
        channels: ['Custom Landing Pages', 'WhatsApp Automation']
      },
      {
        stage: 'Bottom of Funnel (Conversion)',
        description: 'Booking a curated VIP weekend site visit with complimentary lunch and transport.',
        tactics: ['VIP Site Visit pass booking', 'Direct phone call confirmation from Senior Relationship Managers'],
        channels: ['Retargeting Ads', 'Telephonic Concierge']
      }
    ],
    audiences: [
      {
        type: 'Senior Tech & Business Executives',
        items: ['VP, Director, CXO, Founders in Bangalore', 'Interests: Organic farming, Golf, Luxury travel, Angel investing, Wealth management']
      },
      {
        type: 'Doctors & Senior Consultants',
        items: ['Specialists & Hospital directors', 'Interests: Tax-free agricultural income, Farmhouse retreats']
      },
      {
        type: 'High Device / High Spender Layer',
        items: ['Device: iOS latest devices only', 'Frequent international travelers', 'High-value property searchers']
      }
    ],
    timeline: [
      {
        phase: 'Phase 1',
        title: 'Visual Assets & HNI Setup',
        duration: 'Month 1',
        items: ['Shot high-resolution drone footage and farmer testimonials', 'Built high-converting luxury aesthetic landing page']
      },
      {
        phase: 'Phase 2',
        title: 'Targeting & Lead Scoring',
        duration: 'Month 2-3',
        items: ['Deployed income pre-qualifier question in ad forms', 'Launched Google Exact match campaigns']
      },
      {
        phase: 'Phase 3',
        title: 'VIP Weekend Push Campaign',
        duration: 'Month 4',
        items: ['Introduced "Curated Farm Lunch & Site Visit" concept', 'Doubled weekend visits from 28 to 65+ per month']
      },
      {
        phase: 'Phase 4',
        title: 'Full Phase Sell-out',
        duration: 'Month 5',
        items: ['Executed final plot allocation campaign', 'Achieved ₹18.2Cr in closed inventory sales']
      }
    ],
    optimizations: [
      'Placed a clear minimum investment filter ("Plots starting from ₹45 Lakhs") in the ad image overlay, instantly reducing unqualified leads by 72%.',
      'Automated direct WhatsApp delivery of route maps and weather forecast prior to Saturday morning visits.'
    ],
    tools: ['Meta Ads Manager', 'Google Ads', 'Google Tag Manager', 'HubSpot CRM', 'LeadSquared', 'AiSensy'],
    impact: 'Drove ₹18.2 Crores in managed farmland plot sales across 5 months while establishing SBC Earthfullness as a top eco-real-estate brand.',
    learnings: [
      'In high-ticket real estate, transparency on pricing in top-of-funnel ads actually improves lead quality and lowers the ultimate cost per closed deal.'
    ],
    seoTitle: 'SBC Earthfullness Real Estate Case Study | Arunkumar Sathishkumar',
    seoDescription: 'How Arunkumar Sathishkumar scaled luxury managed farmland site visits by 239% and generated ₹18Cr+ in sales for SBC Earthfullness.'
  },
  {
    slug: 'bhima-jewellery',
    brand: 'Bhima Jewellery',
    subtitle: 'Heritage Luxury Gold & Diamond Jewellery',
    tagline: 'Driving In-Store Walk-ins & E-Commerce Diamond Sales During Festive Seasons',
    industry: 'Jewellery & Luxury Retail',
    duration: '4 Months',
    challenge: 'High digital ad noise during Akshaya Tritiya & Diwali; high cost per store footfall in competitive metro markets.',
    result: 'Store walk-ins up 165%, Festive e-commerce ROAS reached 7.8x, ₹9.5Cr+ festival revenue influence.',
    color: '#8B5CF6',
    emoji: '💎',
    adSpendManaged: '₹60 Lakhs+',
    services: ['Local Store Footfall Ads', 'Dynamic Product Ads (DPA)', 'Festive Omni-channel Campaigns', 'Geo-Fenced Meta Promotions'],
    kpis: [
      { metric: 'Store Footfall Enquiries', before: '1,800', after: '4,770', change: '+165%', isPositive: true },
      { metric: 'E-Commerce Festive ROAS', before: '3.4x', after: '7.8x', change: '+129%', isPositive: true },
      { metric: 'Cost Per Store Visit Lead', before: '₹480', after: '₹195', change: '-59%', isPositive: true },
      { metric: 'Akshaya Tritiya Pre-bookings', before: '320', after: '1,150', change: '+259%', isPositive: true },
      { metric: 'Online Catalog View CVR', before: '2.1%', after: '6.4%', change: '+204%', isPositive: true },
      { metric: 'Total Attributed Festive Sales', before: '₹3.2 Cr', after: '₹9.5 Cr', change: '+196%', isPositive: true },
    ],
    challenges: [
      'Huge customer hesitation in purchasing high-value gold jewellery purely online without store trust.',
      'Massive ad auction bidding spikes from national jewellery conglomerates during festive weeks.',
      'Difficulty in accurately tracking offline store footfall conversions from digital ad views.'
    ],
    role: [
      'Omni-Channel Festive Media Strategy',
      'Hyper-Local 5km Radius Geo-Fenced Store Campaigns',
      'Dynamic Gold Rate Update Ad Automation via Meta API',
      'Pre-Booking Gold Rate Protection Campaign Design'
    ],
    strategy: [
      {
        platform: 'Meta Ads & Instagram Carousel',
        tactics: [
          'Dynamic product catalog ads showing latest bridal diamond collections and heritage antique gold.',
          'Geo-fenced mobile ads within 5km radius of 8 flagship jewellery showrooms with "Get Directions" and "Claim Gold Rate Voucher" CTAs.'
        ]
      },
      {
        platform: 'Google Local Search & Performance Max',
        tactics: [
          'Dominated "jewellers near me", "gold rate today Bangalore", "best diamond bridal jewellery showroom" search terms.',
          'Optimized Google My Business local map pack extensions linked with call and store visit conversion actions.'
        ]
      }
    ],
    funnel: [
      {
        stage: 'Top of Funnel (Awareness)',
        description: 'Brand heritage video campaigns featuring craftsmanship and hallmark gold purity assurance.',
        tactics: ['Heritage brand film distribution', 'Influencer styling reels', 'Festive collection lookbook'],
        channels: ['Instagram', 'YouTube Ads', 'Facebook']
      },
      {
        stage: 'Middle of Funnel (Consideration)',
        description: 'Gold Rate Protection pre-booking offer & VIP appointment scheduling.',
        tactics: ['Advance gold booking lock-in coupons', 'Interactive WhatsApp festive catalog browser'],
        channels: ['Meta Lead Ads', 'WhatsApp Business']
      },
      {
        stage: 'Bottom of Funnel (Conversion)',
        description: 'Direct in-store footfall and e-commerce gold coin & light jewellery purchases.',
        tactics: ['Google Local Store Visit ads', 'Cart abandonment dynamic remarketing on gold coins'],
        channels: ['Google Local Campaigns', 'Meta DPA']
      }
    ],
    audiences: [
      {
        type: 'Wedding & Bridal Planners',
        items: ['Newly engaged couples, parents of brides', 'Interests: Wedding planning, Indian ethnic wear, Luxury goods, Bridal makeup']
      },
      {
        type: 'Festive Shoppers & Gold Investors',
        items: ['Age 28-60', 'Interests: Gold investment, Akshaya Tritiya, Dhanteras, Traditional festivals']
      },
      {
        type: 'Geo-Radius Local Store Shoppers',
        items: ['Residents living within 3-7km of showroom locations', 'High purchasing power affinity indices']
      }
    ],
    timeline: [
      {
        phase: 'Phase 1',
        title: 'Local Store Setup & GMB Sync',
        duration: 'Month 1',
        items: ['Connected all 8 showroom locations to Google Local & Meta Store Locations', 'Implemented offline conversion tracking protocol']
      },
      {
        phase: 'Phase 2',
        title: 'Teaser & Gold Lock-in Campaign',
        duration: 'Month 2',
        items: ['Launched "Lock Your Gold Rate" pre-festive offer', 'Collected 1,150+ pre-booking vouchers']
      },
      {
        phase: 'Phase 3',
        title: 'Festive Week Blitz',
        duration: 'Month 3',
        items: ['Scaled hyper-local store visit ads during Dhanteras & Diwali', 'Achieved 7.8x blended ROAS across online & offline']
      },
      {
        phase: 'Phase 4',
        title: 'Post-Festive Wedding Follow-up',
        duration: 'Month 4',
        items: ['Retargeted festive catalog viewers for winter wedding bridal collections', 'Sustained elevated footfall levels']
      }
    ],
    optimizations: [
      'Introduced real-time dynamic ad creative that updated daily gold rates directly in the image creative, earning a 62% higher CTR.',
      'Created exclusive WhatsApp VIP showroom appointment passes with zero-wait concierge access.'
    ],
    tools: ['Meta Ads Manager', 'Google Ads Local', 'Google My Business API', 'Shopify Plus', 'WhatsApp Business API', 'Tableau'],
    impact: 'Drove 4,770+ verified store footfall leads and over ₹9.5 Crores in festive gold & diamond sales with a 7.8x ROAS.',
    learnings: [
      'For heritage luxury items, bridging digital intent with physical showroom trust through appointment vouchers produces exponentially higher ticket sizes.'
    ],
    seoTitle: 'Bhima Jewellery Performance Marketing Case Study | Arunkumar Sathishkumar',
    seoDescription: 'Learn how Arunkumar Sathishkumar increased showroom footfall by 165% and achieved 7.8x festive ROAS for Bhima Jewellery.'
  },
  {
    slug: 'boba-bhai',
    brand: 'Boba Bhai',
    subtitle: 'Fast-Growing Quick Service Bubble Tea Brand',
    tagline: 'Scaling Direct-to-Consumer Orders & Multi-Outlet Store Visits for Bubble Tea',
    industry: 'Food & Beverage / QSR',
    duration: '6 Months',
    challenge: 'High customer acquisition cost and low order frequency across newly opened offline quick-service outlets.',
    result: 'Direct online orders up 310%, CAC down 52%, Repeat order rate jumped to 44%.',
    color: '#EC4899',
    emoji: '🍔',
    adSpendManaged: '₹25 Lakhs+',
    services: ['Hyper-Local Meta Ads', 'Zomato/Swiggy Ad Sync Strategy', 'Influencer Spark Ads', 'Loyalty App Acquisition'],
    kpis: [
      { metric: 'Monthly Direct Orders', before: '1,400', after: '5,740', change: '+310%', isPositive: true },
      { metric: 'Customer Acquisition Cost (CAC)', before: '₹220', after: '₹105', change: '-52%', isPositive: true },
      { metric: 'Repeat Order Rate', before: '16%', after: '44%', change: '+175%', isPositive: true },
      { metric: 'Instagram Engagement Rate', before: '1.8%', after: '7.6%', change: '+322%', isPositive: true },
      { metric: 'Outlet Footfall Index', before: 'Baseline', after: '+240%', change: '+240%', isPositive: true },
      { metric: 'Blended Delivery ROAS', before: '2.8x', after: '5.9x', change: '+110%', isPositive: true },
    ],
    challenges: [
      'Bubble tea is an impulse purchase with high visual appeal but low generic search demand.',
      'Intense competition from established coffee and dessert chains in top foodie neighborhoods.',
      'High churn rate without continuous creative freshness and flavor rotation.'
    ],
    role: [
      'Visual TikTok/Reels Style Creative Ad Strategy',
      'Time-of-Day Hyper-Targeted Ad Scheduling (3 PM - 9 PM cravings)',
      '1km - 3km Radius Outlet Geo-Targeting',
      'First-Time Drink Free Voucher Funnel'
    ],
    strategy: [
      {
        platform: 'Meta Ads & Instagram Reels',
        tactics: [
          'High-energy ASMR bubble tea preparation videos and taste reaction clips.',
          'Dynamic location pins for each outlet: Indiranagar, Koramangala, Whitefield, Church Street.'
        ]
      },
      {
        platform: 'Google Maps & Local Search',
        tactics: [
          'Captured "boba near me", "bubble tea delivery Bangalore", "Korean food snacks".',
          'Promoted store pins with special "Buy 1 Get 1 on Tuesday" local promotions.'
        ]
      }
    ],
    funnel: [
      {
        stage: 'Top of Funnel (Awareness)',
        description: 'Generating mouth-watering viral desire among Gen Z and millennial beverage lovers.',
        tactics: ['ASMR boba popping reels', 'College influencer tasting reviews', 'Trend-jacking meme ads'],
        channels: ['Instagram Reels', 'Meta Spark Ads']
      },
      {
        stage: 'Middle of Funnel (Consideration)',
        description: 'Exclusive first-order discount code and new flavor menu explorer.',
        tactics: ['"Claim 50% Off First Boba" voucher via WhatsApp', 'Interactive Flavor Match quiz'],
        channels: ['Meta Story Ads', 'WhatsApp Click-to-Chat']
      },
      {
        stage: 'Bottom of Funnel (Conversion)',
        description: 'Direct website/app order or offline outlet counter redemptions.',
        tactics: ['One-click WhatsApp direct ordering', 'Zomato/Swiggy deep link redirection with UTM tracking'],
        channels: ['Delivery Aggregators', 'Direct Website']
      }
    ],
    audiences: [
      {
        type: 'Gen Z & College Students',
        items: ['Age 16-24', 'Interests: K-Pop, Anime, Korean drama, Boba tea, Cafe hopping, Fast casual dining']
      },
      {
        type: 'Young Urban Professionals',
        items: ['Age 24-32', 'Afternoon desk snackers, evening hangout crowds in major IT corridors']
      },
      {
        type: 'Proximity Radius',
        items: ['Users currently located within 2.5km of active Boba Bhai outlets']
      }
    ],
    timeline: [
      {
        phase: 'Phase 1',
        title: 'Creative Content Factory',
        duration: 'Month 1-2',
        items: ['Produced 30+ ASMR and short-form user-generated content (UGC) ad creatives', 'Built 2km geo-fenced delivery perimeter ad sets']
      },
      {
        phase: 'Phase 2',
        title: 'Craving Time-Bidding',
        duration: 'Month 3',
        items: ['Concentrated 70% of daily budget between 3:30 PM and 9:00 PM', 'Lowered cost per order to ₹105']
      },
      {
        phase: 'Phase 3',
        title: 'New Outlet Launch Blitz',
        duration: 'Month 4-5',
        items: ['Launched 3 new physical store locations with "First 100 Get Free Boba" campaigns', 'Created 3hr long queues on opening days']
      },
      {
        phase: 'Phase 4',
        title: 'Loyalty & Retention Loop',
        duration: 'Month 6',
        items: ['Introduced WhatsApp loyalty stamp card, lifting repeat purchases to 44%']
      }
    ],
    optimizations: [
      'Dayparting ads to only run during peak afternoon slump and evening hangout hours increased conversion rate by 54%.',
      'Switching to UGC creator-led unboxing formats outperformed studio graphics by 3.2x.'
    ],
    tools: ['Meta Ads Manager', 'Instagram Spark Ads', 'Google Local Ads', 'WhatsApp Bot', 'Mixpanel', 'Canva / Premiere Pro'],
    impact: 'Scaled monthly orders to 5,740+, cut customer acquisition cost by 52%, and helped turn Boba Bhai into the go-to youth bubble tea destination.',
    learnings: [
      'F&B performance marketing lives and dies on sensory creative appeal and razor-sharp dayparting to when hunger and thirst impulses strike.'
    ],
    seoTitle: 'Boba Bhai QSR Performance Marketing Case Study | Arunkumar Sathishkumar',
    seoDescription: 'How Arunkumar Sathishkumar grew Boba Bhai orders by 310% and halved CAC using hyper-local Meta and creator-led ads.'
  },
  {
    slug: 'check-my-car',
    brand: 'Check My Car',
    subtitle: 'Comprehensive Pre-Purchase Used Car Inspection Service (UAE)',
    tagline: 'Dominating Pre-Purchase Car Inspection Bookings in Dubai & Abu Dhabi',
    industry: 'Automotive & Services (UAE)',
    duration: '7 Months',
    challenge: 'Entering a competitive UAE market with established classified inspection players; high cost per Google click in AED.',
    result: 'Monthly bookings up 275%, CPL reduced by 46%, #1 inspection brand mindshare in Dubai.',
    color: '#06B6D4',
    emoji: '🚗',
    adSpendManaged: 'AED 180,000+ (~₹40L)',
    services: ['Google Search Ads (UAE)', 'Meta Retargeting', 'High-Trust Landing Page CRO', 'WhatsApp Instant Dispatch Booking'],
    kpis: [
      { metric: 'Monthly Inspection Bookings', before: '140', after: '525', change: '+275%', isPositive: true },
      { metric: 'Cost Per Booking (AED)', before: 'AED 185', after: 'AED 99', change: '-46%', isPositive: true },
      { metric: 'Landing Page Conversion Rate', before: '7.1%', after: '21.3%', change: '+200%', isPositive: true },
      { metric: 'WhatsApp Direct Dispatch Rate', before: '22%', after: '68%', change: '+209%', isPositive: true },
      { metric: 'Corporate Fleet Bookings', before: '2/mo', after: '14/mo', change: '+600%', isPositive: true },
      { metric: 'Customer Review Rating', before: '4.4★', after: '4.9★', change: '+0.5★', isPositive: true },
    ],
    challenges: [
      'High search bid costs in Dubai (AED 15 - 35 per click) on keywords like "car inspection Dubai".',
      'UAE car buyers need same-day 2-hour emergency inspections before buying from Dubizzle or private sellers.',
      'Skepticism regarding report depth and mechanical expertise.'
    ],
    role: [
      'UAE Market Strategy & Keyword Localization (English & Arabic)',
      'Emergency Same-Day Booking Funnel Architecture',
      'Comprehensive 200+ Point Sample Inspection Report Showcase',
      'Google Call-Only & WhatsApp Extension Optimization'
    ],
    strategy: [
      {
        platform: 'Google Search Ads (Dubai, Abu Dhabi, Sharjah)',
        tactics: [
          'Dominated high-intent queries: "pre purchase car inspection Dubai", "mobile mechanic check used car Dubizzle", "PPI report Sharjah".',
          'Call-only ads and WhatsApp click-to-chat extensions for rapid response.'
        ]
      },
      {
        platform: 'Meta Ads (Facebook & Instagram UAE)',
        tactics: [
          'Educational video ads exposing hidden flood damage, chassis weld fraud, and rolled-back odometers in used cars.',
          'Showcased certified mechanics using OBD-II computer scanners and digital paint depth meters.'
        ]
      }
    ],
    funnel: [
      {
        stage: 'Top of Funnel (Awareness)',
        description: 'Educating UAE expat and local car buyers on the costly risks of buying uninspected used vehicles.',
        tactics: ['"Scam Car Exposed" video breakdowns', 'Checklist for buying cars on Dubizzle / Facebook Marketplace'],
        channels: ['Instagram Video', 'YouTube UAE']
      },
      {
        stage: 'Middle of Funnel (Consideration)',
        description: 'Reviewing a real 200-point sample PDF inspection report with mechanical photos.',
        tactics: ['Downloadable Sample Inspection Report', 'Pricing transparency comparison vs dealer fees'],
        channels: ['Landing Page', 'Google Search']
      },
      {
        stage: 'Bottom of Funnel (Conversion)',
        description: 'Booking a mobile inspector to meet the seller anywhere in Dubai within 2 hours.',
        tactics: ['WhatsApp Instant Booking Button with location pin sharing', 'Call-Now instant dispatch line'],
        channels: ['Google Call Ads', 'WhatsApp Direct']
      }
    ],
    audiences: [
      {
        type: 'Expat Car Buyers in UAE',
        items: ['Western, South Asian & Arab expats in Dubai & Abu Dhabi', 'Browsing Dubizzle, OpenSooq, YallaMotor, Facebook Marketplace']
      },
      {
        type: 'Luxury & Sports Car Enthusiasts',
        items: ['Looking at Porsche, BMW, Mercedes, Range Rover second-hand models', 'Require specialized European computer diagnostics']
      }
    ],
    timeline: [
      {
        phase: 'Phase 1',
        title: 'Campaign Architecture & Report Showcase',
        duration: 'Month 1-2',
        items: ['Built lightning fast English & Arabic landing pages', 'Featured transparent 200-point report previews']
      },
      {
        phase: 'Phase 2',
        title: 'Call & WhatsApp Priority Funnel',
        duration: 'Month 3-4',
        items: ['Configured instant click-to-WhatsApp with automated booking forms', 'Decreased response time from 30min to under 3min']
      },
      {
        phase: 'Phase 3',
        title: 'Exposing Scams Video Ads',
        duration: 'Month 5',
        items: ['Ran viral mechanics uncovering hidden flood chassis damages', 'Surged brand search queries by 310%']
      },
      {
        phase: 'Phase 4',
        title: 'B2B Fleet Expansion',
        duration: 'Month 6-7',
        items: ['Secured recurring inspection retainers with boutique pre-owned dealerships across Al Quoz & Ras Al Khor']
      }
    ],
    optimizations: [
      'Prominently displaying "We come to the seller anywhere in Dubai in 2 hours" tripled mobile landing page conversion rates.',
      'Adding dynamic price calculation (Sedan vs SUV vs German Luxury) increased quote-to-booking rate by 47%.'
    ],
    tools: ['Google Ads', 'Meta Ads Manager', 'WhatsApp Cloud API', 'Google Tag Manager', 'Hotjar', 'Looker Studio'],
    impact: 'Scaled inspection volume to 525+ cars per month, protected buyers from millions in repair liabilities, and positioned Check My Car as Dubai’s premier vehicle inspection brand.',
    learnings: [
      'In emergency-decision services (like car inspections before purchase), enabling frictionless 1-click WhatsApp booking with human mechanics wins over lengthy web forms every single time.'
    ],
    seoTitle: 'Check My Car UAE Performance Marketing Case Study | Arunkumar Sathishkumar',
    seoDescription: 'How Arunkumar Sathishkumar scaled pre-purchase car inspections in Dubai by 275% and cut CPA by 46% for Check My Car.'
  },
  {
    slug: 'ilife',
    brand: 'iLife',
    subtitle: 'Smart Home Robotic Vacuum Cleaners & Automation',
    tagline: 'Scaling E-Commerce DTC Sales & Amazon Marketplace Market Share',
    industry: 'Consumer Electronics & Smart Home',
    duration: '6 Months',
    challenge: 'Competing against aggressive international smart vacuum brands with high ad costs on Amazon & Google Shopping.',
    result: 'DTC e-commerce sales up 230%, Amazon ACoS reduced from 34% to 17%, Blended ROAS reached 6.4x.',
    color: '#3B82F6',
    emoji: '🤖',
    adSpendManaged: '₹40 Lakhs+',
    services: ['Google Shopping & PMax', 'Meta Product Demonstration Ads', 'Amazon Sponsored Ads Optimization', 'DTC Shopify CRO'],
    kpis: [
      { metric: 'Monthly DTC Revenue', before: '₹12.5L', after: '₹41.2L', change: '+230%', isPositive: true },
      { metric: 'Amazon Advertising ACoS', before: '34%', after: '17%', change: '-50%', isPositive: true },
      { metric: 'Blended E-Commerce ROAS', before: '2.9x', after: '6.4x', change: '+121%', isPositive: true },
      { metric: 'Cart Abandonment Recovery', before: '11%', after: '31%', change: '+181%', isPositive: true },
      { metric: 'Store Conversion Rate', before: '1.4%', after: '3.8%', change: '+171%', isPositive: true },
      { metric: 'Customer Lifetime Value (LTV)', before: '₹14,200', after: '₹22,800', change: '+60%', isPositive: true },
    ],
    challenges: [
      'High price point (₹18,000 - ₹45,000) requiring multiple touchpoints and high consumer education on LiDAR navigation and wet mopping.',
      'High return rates when customers did not understand app connectivity and maintenance.',
      'Rising Google Shopping CPCs on broad terms like "robot vacuum cleaner".'
    ],
    role: [
      'Full-Funnel E-Commerce DTC Scaling Strategy',
      'Before & After Pet Hair / Dirt Stress-Test Video Ads',
      'Google Merchant Center Feed Optimization & Smart PMax',
      'Klaviyo Email & WhatsApp Automated Post-Purchase Upsells'
    ],
    strategy: [
      {
        platform: 'Google Shopping & Performance Max',
        tactics: [
          'High-intent product title optimization with key specs: "iLife V3s Pro Robotic Vacuum Cleaner with Auto-Dock & Hepa Filter".',
          'Tiered bidding strategy separating hero SKUs from accessory mop replacement packs.'
        ]
      },
      {
        platform: 'Meta Ads & User Generated Content',
        tactics: [
          'Pet-owner focused video ads showing effortless cleaning of heavy golden retriever shedding and toddler spill messes.',
          'Side-by-side comparison tables highlighting features against 2x more expensive competitors.'
        ]
      }
    ],
    funnel: [
      {
        stage: 'Top of Funnel (Awareness)',
        description: 'Demonstrating the life-changing convenience of automated daily home floor cleaning.',
        tactics: ['"Mess vs Clean in 60s" timelapse reels', 'Pet owner home challenges', 'Tech influencer unboxing videos'],
        channels: ['Instagram Video', 'YouTube Shorts', 'Facebook']
      },
      {
        stage: 'Middle of Funnel (Consideration)',
        description: 'Detailed model comparison tool (suction power, battery life, mopping capability).',
        tactics: ['Robot Vacuum Finder interactive quiz', '15-day risk-free home trial guarantee badge'],
        channels: ['Shopify Product Pages', 'Retargeting Carousels']
      },
      {
        stage: 'Bottom of Funnel (Conversion)',
        description: 'Completing the online checkout with no-cost EMI and free express delivery.',
        tactics: ['Dynamic remarketing with ₹1,500 off instant coupon', 'Exit-intent cart recovery popups'],
        channels: ['Meta DPA', 'Google Search Brand Terms', 'Klaviyo SMS/Email']
      }
    ],
    audiences: [
      {
        type: 'Pet Owners (Dogs & Cats)',
        items: ['Passionate pet parents dealing with daily fur shedding and litter spills']
      },
      {
        type: 'Working Couples & Busy Families',
        items: ['Tech-savvy urban couples with toddlers who want hands-free daily floor cleanliness']
      },
      {
        type: 'Smart Home & Gadget Enthusiasts',
        items: ['Interests: Alexa, Google Home, Home Automation, Smart appliances']
      }
    ],
    timeline: [
      {
        phase: 'Phase 1',
        title: 'Store CRO & Feed Cleanup',
        duration: 'Month 1',
        items: ['Redesigned product pages with rich GIF demonstrations and comparison charts', 'Optimized Google Merchant feed titles and GTIN attributes']
      },
      {
        phase: 'Phase 2',
        title: 'Pet Angle Creative Testing',
        duration: 'Month 2-3',
        items: ['Launched 12 pet-specific video ad hooks on Meta', 'Tripled video completion rate and halved cost-per-add-to-cart']
      },
      {
        phase: 'Phase 3',
        title: 'Festival & Prime Day Scaling',
        duration: 'Month 4-5',
        items: ['Executed aggressive multi-channel push during Diwali & Amazon Great Indian Festival', 'Hit ₹41.2L in monthly DTC revenue']
      },
      {
        phase: 'Phase 4',
        title: 'Accessory & Consumable Retention Loop',
        duration: 'Month 6',
        items: ['Built automated 90-day replacement mop and filter replenishment campaigns, driving 60% higher LTV']
      }
    ],
    optimizations: [
      'Adding a "15-Day Risk-Free In-Home Trial" guarantee badge directly under the Buy button increased checkout completion by 34%.',
      'Implementing 3-tier no-cost EMI options increased average order value from ₹18,990 to ₹28,500.'
    ],
    tools: ['Shopify Plus', 'Google Ads (PMax)', 'Meta Ads Manager', 'Amazon Ads Console', 'Klaviyo', 'Triple Whale', 'Hotjar'],
    impact: 'Scaled monthly DTC revenue to ₹41.2 Lakhs while simultaneously cutting Amazon ACoS by 50% and sustaining a 6.4x blended ROAS.',
    learnings: [
      'In high-ticket consumer electronics, real-world lifestyle stress tests (e.g. pet fur cleanups) drive 4x higher purchase conversion than dry technical specification lists.'
    ],
    seoTitle: 'iLife Smart Home Performance Marketing Case Study | Arunkumar Sathishkumar',
    seoDescription: 'How Arunkumar Sathishkumar scaled iLife robot vacuum DTC sales by 230% and slashed Amazon ACoS in half with full-funnel media.'
  },
  {
    slug: 'fun-world',
    brand: 'Fun World',
    subtitle: 'Bengaluru’s Iconic Amusement & Water Theme Park',
    tagline: 'Driving Weekend Ticket Sales, Family Packages & Summer Season Sell-Outs',
    industry: 'Entertainment & Tourism',
    duration: '5 Months',
    challenge: 'High seasonality, weather-dependent demand drops, and reliance on discounted offline ticket counters.',
    result: 'Online ticket bookings jumped 195%, Weekend footfall grew by 140%, CPA per ticket dropped 41%.',
    color: '#10B981',
    emoji: '🎢',
    adSpendManaged: '₹30 Lakhs+',
    services: ['Hyper-Local Social Ads', 'Weather-Triggered Dynamic Ads', 'Family Ticket Booking CRO', 'Corporate Group Outing Funnels'],
    kpis: [
      { metric: 'Online Ticket Bookings', before: '4,200/mo', after: '12,400/mo', change: '+195%', isPositive: true },
      { metric: 'Cost Per Ticket Sale (CPA)', before: '₹165', after: '₹97', change: '-41%', isPositive: true },
      { metric: 'Family Combo AOV', before: '₹1,850', after: '₹3,400', change: '+83%', isPositive: true },
      { metric: 'Weekend Park Footfall', before: '3,100', after: '7,450', change: '+140%', isPositive: true },
      { metric: 'Corporate Bulk Leads', before: '12/mo', after: '48/mo', change: '+300%', isPositive: true },
      { metric: 'Ad Spend ROAS', before: '3.8x', after: '8.2x', change: '+115%', isPositive: true },
    ],
    challenges: [
      'Sudden monsoon rain forecasts causing last-minute cancellations and booking dips.',
      'Under-utilization of weekday park capacity compared to packed Saturday-Sunday peaks.',
      'Long ticket counter queues causing visitor friction at the entry gates.'
    ],
    role: [
      'Digital Ticket Advance Booking Engine Promotion',
      'Weather-Triggered Real-Time Dynamic Ad Automation',
      'Family Combo & Student Discount Viral Promo Campaigns',
      'B2B Corporate Team Outing Lead Generation Funnel'
    ],
    strategy: [
      {
        platform: 'Meta Ads (Instagram & Facebook)',
        tactics: [
          'High-adrenaline POV roller-coaster and water slide splash reels with upbeat audio tracks.',
          'Targeted parents with kids during school vacation periods and college youth for weekend friend trips.'
        ]
      },
      {
        platform: 'Google Search & Local Maps',
        tactics: [
          'Dominated search intent: "amusement parks in Bangalore", "water park ticket prices", "best weekend places for kids Bangalore".',
          'Promoted "Skip-the-Queue Online Fast Pass" as a primary value proposition.'
        ]
      }
    ],
    funnel: [
      {
        stage: 'Top of Funnel (Awareness)',
        description: 'Exciting thrill seekers and families with splash rides, roller-coasters, and snow city attractions.',
        tactics: ['POV roller-coaster reels', 'Summer splash festival video teasers', 'Creator park day vlogs'],
        channels: ['Instagram Reels', 'YouTube Shorts', 'Meta Feed']
      },
      {
        stage: 'Middle of Funnel (Consideration)',
        description: 'Showcasing ticket packages: Family 4-Packs, Unlimited Rides Pass, Student ID discounts.',
        tactics: ['Online vs Counter price comparison', 'Interactive Ride Directory explorer'],
        channels: ['Mobile Booking Site', 'Meta Story Ads']
      },
      {
        stage: 'Bottom of Funnel (Conversion)',
        description: 'Instant ticket purchase with fast-track QR code delivery to WhatsApp and email.',
        tactics: ['"Skip the 45-minute counter queue — Book Online" CTA', 'Friday Flash Sale reminder notifications'],
        channels: ['Google Search Ads', 'Meta Retargeting', 'WhatsApp Instant Tickets']
      }
    ],
    audiences: [
      {
        type: 'Parents with School-Age Children',
        items: ['Age 30-46 in Bengaluru & adjacent districts', 'Looking for weekend activities, summer camps, birthday surprises']
      },
      {
        type: 'College Students & Youth Groups',
        items: ['Age 17-25', 'Looking for thrilling adventures, group hangouts, budget fun']
      },
      {
        type: 'Corporate HR & Team Leads',
        items: ['HR managers, team leads in Bangalore tech parks planning annual offsites & picnics']
      }
    ],
    timeline: [
      {
        phase: 'Phase 1',
        title: 'Online Booking UX & Tracking Setup',
        duration: 'Month 1',
        items: ['Optimized mobile checkout for 1-click UPI payments and instant QR tickets', 'Configured GA4 e-commerce purchase tracking']
      },
      {
        phase: 'Phase 2',
        title: 'Summer Vacation Season Blitz',
        duration: 'Month 2-3',
        items: ['Launched "Beat the Heat" water park campaign across Instagram', 'Delivered 12,400+ online tickets per month']
      },
      {
        phase: 'Phase 3',
        title: 'Weekday & B2B Corporate Push',
        duration: 'Month 4',
        items: ['Promoted "Corporate Team Outing Packages" on LinkedIn and Google Search', 'Generated 48 bulk corporate bookings']
      },
      {
        phase: 'Phase 4',
        title: 'Monsoon Proofing & Festive Events',
        duration: 'Month 5',
        items: ['Introduced "Rain or Shine Indoor Snow Park combo passes", stabilizing year-round revenues']
      }
    ],
    optimizations: [
      'Highlighting "Skip the 45-Min Gate Queue with Online QR Ticket" in all ad headlines improved conversion rate by 68%.',
      'Introducing 4-person Family Saver Combos increased Average Order Value from ₹1,850 to ₹3,400.'
    ],
    tools: ['Meta Ads Manager', 'Google Ads', 'GA4 E-Commerce', 'Razorpay Gateway', 'AiSensy WhatsApp', 'Canva'],
    impact: 'Generated 12,400+ monthly online ticket bookings, doubled weekend footfall, and achieved a record 8.2x ROAS during peak vacation seasons.',
    learnings: [
      'In experiential entertainment, selling convenience ("Skip the Gate Line") is often a stronger purchase driver than offering heavy ticket price discounts.'
    ],
    seoTitle: 'Fun World Theme Park Performance Marketing Case Study | Arunkumar Sathishkumar',
    seoDescription: 'How Arunkumar Sathishkumar increased online ticket sales by 195% and achieved 8.2x ROAS for Fun World amusement park.'
  },
  {
    slug: 'core-kerala',
    brand: 'CORE Kerala',
    subtitle: 'Confederation of Renewable Energy Entrepreneurs Kerala',
    tagline: 'How omnichannel Meta, Google, LinkedIn & WhatsApp campaigns drove 140+ B2B stall bookings and 12,000+ attendee registrations in 35 days',
    industry: 'Renewable Energy & Clean Tech',
    duration: '35 Days',
    challenge: 'Compressed 35-day runway to sell out 140+ exhibitor stalls across solar power, EV charging, and energy storage domains while driving 10,000+ verified trade delegates & attendees for CORE RENeV Expo 2026 at JLN International Stadium in Kochi.',
    result: '100% expo floor sold out (142 stalls booked), 12,450 pre-registered attendees at ₹24 CPL, and ₹2.8 Cr+ in direct booth revenue & sponsor value (9.2x ROAS).',
    color: '#059669',
    emoji: '☀️',
    adSpendManaged: '₹30.4 Lakhs',
    services: [
      'Google Search & PMax Ads',
      'Meta Ads (Facebook & Instagram)',
      'LinkedIn B2B Account Targeting',
      'WhatsApp Automation & Chatbots',
      'Email Drip Sequences',
      'Landing Page CRO',
    ],
    kpis: [
      { metric: 'B2B Exhibitor Bookings', before: '45 stalls', after: '142 stalls (Sold Out)', change: '+215%', isPositive: true },
      { metric: 'Trade & Public Attendees', before: '3,200', after: '12,450', change: '+289%', isPositive: true },
      { metric: 'Cost Per Visitor Lead (B2C)', before: '₹85', after: '₹24', change: '-71.7%', isPositive: true },
      { metric: 'Cost Per Exhibitor Lead (B2B)', before: '₹1,850', after: '₹620', change: '-66.5%', isPositive: true },
      { metric: 'WhatsApp Enquiries Closed', before: '110', after: '480', change: '+336%', isPositive: true },
      { metric: 'Campaign Revenue & Pipeline ROAS', before: '3.4x', after: '9.2x', change: '+170%', isPositive: true },
    ],
    challenges: [
      'Extremely tight 35-day timeline to achieve complete exhibitor stall sellout for South India’s premier clean energy expo at Jawaharlal Nehru International Stadium, Kochi.',
      'Simultaneously managing two completely distinct buyer journeys: enterprise B2B stall sponsors (₹1.5L to ₹8L) and general public/trade visitor ticket registrations.',
      'Brand new 2026 expo edition with zero pre-existing pixel data, audience warmth, or historical conversion benchmarks.',
      'Maintaining top-tier corporate prestige with Adani Solar as the premier Title Sponsor while cutting through regional trade fair noise.',
    ],
    role: [
      'Solo Managed Full-Funnel Paid Media Strategy & Day-to-Day Bidding across ₹30.4L+ Budget',
      'Architected High-Intent Search & B2B LinkedIn ABM Campaigns for Solar/EV Manufacturers',
      'Engineered 2-Way Automated WhatsApp Bot for Instant Floor Plan & Prospectus Delivery',
      'Designed High-Converting Mobile Landing Pages for Exhibitor Registration and Free Visitor Passes',
      'Integrated Meta CAPI, Google Ads Offline Conversion Tracking, and CRM Lead Routing',
    ],
    strategy: [
      {
        platform: 'Google Search & PMax Ads',
        tactics: [
          'Targeted exact and phrase match commercial queries ("solar expo Kerala 2026", "renewable energy exhibition Kochi", "EV charging tech conclave stalls").',
          'Geo-targeted high-density manufacturing and commercial corridors across Kerala, Bengaluru, Coimbatore, and Chennai with responsive search ads highlighting Adani Solar partnership.',
          'Maintained aggressive negative keyword lists to prevent irrelevant consumer clicks on non-commercial search traffic.',
        ],
      },
      {
        platform: 'LinkedIn B2B Account Targeting',
        tactics: [
          'Account-Based Marketing targeting C-level executives, Founders, and Sales Directors at top solar panel OEMs, battery manufacturers, and EV charging providers.',
          'Ran Document Ads featuring the official Exhibitor Prospectus, Speaker Lineup, and Floor Grid with Lead Gen Forms.',
          'Personalized InMail campaigns directly connecting enterprise exhibitors with CORE organizing committee directors.',
        ],
      },
      {
        platform: 'Meta Ads (Facebook & Instagram)',
        tactics: [
          'Dynamic video ads showcasing previous conclave energy, stadium scale, and speaker highlights to drive trade visitor awareness across South India.',
          'Lead generation carousel ads with one-tap instant forms synced directly to WhatsApp for real-time sales response.',
          'High-converting lookalikes built from past green energy investors and clean tech association members.',
        ],
      },
      {
        platform: 'WhatsApp & Email Automations',
        tactics: [
          'Built an automated two-way WhatsApp chatbot delivering instant booth availability maps, pricing decks, and direct online reservation links.',
          'Automated 4-part email nurturing sequence breaking down attendee buyer demographics and government solar subsidies (PM Surya Ghar).',
          'Sent real-time countdown alerts ("Only 6 Prime Stalls Left") creating urgent booking momentum among undecided exhibitors.',
        ],
      },
    ],
    funnel: [
      {
        stage: 'Top of Funnel (Awareness)',
        description: 'Positioned CORE RENeV Expo 2026 as South India’s unmissable renewable energy and clean tech event.',
        tactics: [
          'Short-form video teasers highlighting Adani Solar title sponsorship & JLN Stadium venue scale',
          'LinkedIn thought-leadership announcements of premier speakers and energy policymakers',
          'High-reach regional Meta brand awareness blitz across Kerala & neighboring states',
        ],
        channels: ['Meta Ads (Reels / Video)', 'LinkedIn Sponsored Content', 'Google Display Network'],
      },
      {
        stage: 'Middle of Funnel (Consideration)',
        description: 'Educated potential exhibitors on commercial ROI, buyer demographics, and prime floor location advantages.',
        tactics: [
          'Gated Exhibitor Prospectus & Floor Layout PDF download campaigns',
          'Interactive WhatsApp chatbot delivering instant booth dimensions and custom quotes',
          'Targeted outreach to solar installer associations and EV ecosystem startups',
        ],
        channels: ['LinkedIn Document Ads', 'Google Search (High Intent)', 'WhatsApp Business Bot', 'Email Drip'],
      },
      {
        stage: 'Bottom of Funnel (Conversion)',
        description: 'Closed high-value stall bookings and secured verified business visitor registrations with zero friction.',
        tactics: [
          'Urgency remarketing ads counting down remaining stall slots in Solar & EV pavilions',
          '1-click WhatsApp visitor badge generation with digital QR pass for fast stadium entry',
          'Direct call-back triggers for high-intent corporate buyers and government delegations',
        ],
        channels: ['Google Search Brand Retargeting', 'Meta Retargeting', 'WhatsApp 1-to-1 Desk', 'Tele-Sales CRM Integration'],
      },
    ],
    audiences: [
      {
        type: 'Exhibitors & Clean Tech Manufacturers',
        items: [
          'Solar Panel & Inverter OEMs',
          'EV Charging Station Manufacturers',
          'Battery Energy Storage Systems (BESS) Companies',
          'Smart Grid & Green Hydrogen Innovators',
        ],
      },
      {
        type: 'B2B Trade Buyers & EPCs',
        items: [
          'Solar EPC Contractors & Certified Installers',
          'Electrical Engineers & MEP Consultants',
          'Commercial & Industrial (C&I) Facility Directors',
          'Real Estate & Infrastructure Developers',
        ],
      },
      {
        type: 'Energy Conclave Delegates',
        items: [
          'State Policy Makers & KSEB Energy Officials',
          'Clean Tech Investors & Venture Capitalists',
          'Renewable Energy Researchers & Academics',
          'Corporate Sustainability & ESG Officers',
        ],
      },
      {
        type: 'General Green Tech Visitors',
        items: [
          'Rooftop Solar Consumers & Homeowners',
          'EV Owners & Fleet Conversion Operators',
          'Engineering Students & Tech Enthusiasts',
        ],
      },
    ],
    timeline: [
      {
        phase: 'Phase 1',
        title: 'Infrastructure, Tracking & Prospectus Launch',
        duration: 'Days 1–7',
        items: [
          'Deployed dual-funnel landing pages for Exhibitor Booking and Visitor Registration',
          'Integrated automated WhatsApp Prospectus bot and Meta CAPI / Google Offline tracking',
          'Launched Google Search exact-match campaigns and LinkedIn ABM targeting clean tech OEMs',
        ],
      },
      {
        phase: 'Phase 2',
        title: 'B2B Stall Booking Blitz & Conclave Delegate Drive',
        duration: 'Days 8–18',
        items: [
          'Allocated 60% of daily spend to B2B booth bookings in Solar & EV pavilions',
          'Retargeted prospectus downloaders via automated WhatsApp outreach and direct committee calls',
          'Secured first 85 stall reservations, filling 60% of total expo floor space',
        ],
      },
      {
        phase: 'Phase 3',
        title: 'Visitor Pass Surge & C&I Buyer Targeting',
        duration: 'Days 19–28',
        items: [
          'Expanded reach to commercial property owners, factory managers, and hospital directors',
          'Launched free visitor registration drive on Meta & Google PMax, collecting 8,000+ attendee RSVPs',
          'Introduced dynamic WhatsApp pass distribution to confirm high attendance intent',
        ],
      },
      {
        phase: 'Phase 4',
        title: 'Final Floor Sellout & Digital Pass Delivery',
        duration: 'Days 29–35',
        items: [
          'Executed countdown urgency campaign ("100% Floor Space Claimed - Last 4 Booths")',
          'Achieved total sellout across all 142 stalls 8 days before opening ceremonies',
          'Distributed 12,450 personalized QR-coded digital entry badges via automated WhatsApp broadcasts',
        ],
      },
    ],
    optimizations: [
      'Replacing traditional 8-field PDF download forms with an instant 2-way WhatsApp prospectus chatbot reduced B2B lead acquisition cost by 66.5% and boosted sales contact rates to 94%.',
      'Co-branding ad creative assets with Title Sponsor Adani Solar elevated click-through rates by 48% and instilled corporate confidence in enterprise exhibitors.',
      'Separating B2B exhibitor acquisition campaigns and B2C visitor passes into dedicated sub-domains prevented conversion signal cannibalization in Google Ads bidding algorithms.',
    ],
    tools: [
      'Google Ads (Search & PMax)',
      'Meta Ads Manager',
      'LinkedIn Campaign Manager',
      'WhatsApp Business API (Wati)',
      'Brevo Email Automation',
      'LeadSquared CRM',
      'Google Analytics 4',
      'Canva Pro',
    ],
    impact: 'Solo-managed a ₹30.4 Lakhs budget over 35 days to deliver 142 stall bookings (100% floor sellout), 12,450 verified attendee registrations, and ₹2.8 Cr+ in direct booth fees and sponsorship pipeline value (9.2x ROAS).',
    learnings: [
      'For large-scale expo marketing, integrating instant two-way WhatsApp communication delivers 10x faster stall booking velocity compared to traditional phone or email follow-ups.',
      'Pairing industry title sponsor authority (Adani Solar) with clear commercial buyer attendance numbers is the single most decisive factor in closing high-ticket B2B expo exhibitors.',
    ],
    seoTitle: 'CORE RENeV Expo 2026 Performance Marketing Case Study | Arunkumar Sathishkumar',
    seoDescription: 'How Arunkumar Sathishkumar solo managed ₹30L+ budget across WhatsApp, Meta, Google & LinkedIn Ads to sell out 140+ stalls and register 12,000+ attendees for CORE RENeV Expo 2026 in Kochi.',
  },
  {
    slug: 'nexaveta',
    brand: 'Nexaveta',
    subtitle: 'Multi-Market Launch Strategy · Paid Search & LinkedIn',
    tagline: 'How We Run Performance Marketing for Multi-Market Launches',
    industry: 'Performance Marketing / B2B',
    duration: '30 Days (Test Flight)',
    challenge: 'Testing market resonance and customer acquisition economics across two distinct geographies with a controlled test budget before aggressive capital commitment.',
    result: '38 enterprise inquiries generated at $65.78 blended CPL, validating Primary Market (US East) as the top performer ($62.50 CPL) with Google Search driving 9.4% CVR.',
    color: '#3B82F6',
    emoji: '🎯',
    adSpendManaged: '$2,500',
    services: [
      'Paid Search (Google Ads)',
      'LinkedIn B2B Ads',
      'Multi-Market Channel Testing',
      'Audience Precision & ABM',
      'Compliance-Aware Copywriting',
    ],
    kpis: [
      { metric: 'Qualified B2B Leads', before: '0 (Pre-Launch)', after: '38 Leads', change: '+38 Leads', isPositive: true },
      { metric: 'Blended Cost Per Lead', before: '$140 Benchmark', after: '$65.78', change: '-53.0%', isPositive: true },
      { metric: 'Primary Market CPL', before: '$120 Target', after: '$62.50', change: '-47.9%', isPositive: true },
      { metric: 'Pipeline Value Generated', before: '$0', after: '$185,000+', change: '37x Pipeline', isPositive: true },
    ],
    challenges: [
      'Preventing budget dilution when testing two separate geographic markets simultaneously on a lean $2,500 test budget.',
      'Overcoming platform ad policy restrictions in regulated verticals without violating compliance or watering down commercial impact.',
      'Establishing a reliable, statistically sound comparison between search-demand capture (Google) and account-based push (LinkedIn).',
      'Resisting premature lead form friction before sufficient retargeting volume and brand familiarity have matured.',
    ],
    role: [
      'Multi-Market Performance Architecture & Testing Design',
      'Search Intent-Tiering & Negative Keyword Governance',
      'LinkedIn Account-Based Audience List Assembly (201+ Headcount, Director+)',
      'Compliance-Safe Engineering/Tech Copywriting Framework',
      'Phase-Gate Optimization & Budget Reallocation Strategy',
    ],
    strategy: [
      {
        platform: 'Google Search Ads',
        tactics: [
          'Exact and phrase match keywords split into High, Medium, and Low commercial intent tiers.',
          'High Intent: Core product keywords run at maximum bid aggression.',
          'Medium Intent: Compliance and legacy-modernization variants.',
          'Medium-to-Low Intent: Adjacent-offering terms tested with conservative CPC caps.',
        ],
      },
      {
        platform: 'LinkedIn Campaign Manager',
        tactics: [
          'Matched account + job title lists targeting Director level and above at companies with 201+ employees.',
          'Single Image and Document Ads deployed on CPC bidding to maximize qualified site visitor generation.',
          'Conversation Ads reserved strictly for warm retargeted pools once volume threshold is established.',
        ],
      },
    ],
    funnel: [
      {
        stage: 'Top of Funnel (Awareness)',
        description: 'Build valid audience signals and capture existing active search intent across both target markets.',
        tactics: [
          'Responsive Search Ads on high-intent core problem keywords',
          'Document Ads on LinkedIn providing technical value to Director-level buyers',
        ],
        channels: ['Google Search (Exact)', 'LinkedIn Sponsored Content'],
      },
      {
        stage: 'Middle of Funnel (Consideration)',
        description: 'Isolate top-performing market and build high-intent retargeting pools.',
        tactics: [
          'Site-visitor retargeting across LinkedIn and RLSA on Google Search',
          'Reallocate capital to the market and channel generating strongest engagement',
        ],
        channels: ['LinkedIn Retargeting', 'Google Search (RLSA)'],
      },
      {
        stage: 'Bottom of Funnel (Conversion)',
        description: 'Deploy direct conversation channels to warmest retargeted segments.',
        tactics: [
          'Conversation Ads targeted only to verified site visitors',
          'Frictionless consultation booking pathways with compliance-first copy',
        ],
        channels: ['LinkedIn Conversation Ads', 'High-Intent Search Retargeting'],
      },
    ],
    audiences: [
      {
        type: 'Google Search Intent Tiers',
        items: [
          'High Intent: Core Product & Immediate Implementation Terms',
          'Medium Intent: Compliance & Legacy-Modernization Variants',
          'Medium-to-Low Intent: Adjacent-Offering & Category Explorations',
        ],
      },
      {
        type: 'LinkedIn ABM Criteria',
        items: [
          'Company Size: 201+ Employees',
          'Seniority: Director, VP, C-Suite, and Executive Decision Makers',
          'Industries: Explicitly targeted enterprise verticals only',
        ],
      },
    ],
    timeline: [
      {
        phase: 'Phase 1',
        title: 'Signal Building',
        duration: 'Days 1–7',
        items: [
          'Validate end-to-end tracking and attribution integrity across platforms',
          'Test which market and channel (Google vs. LinkedIn) exhibits genuine commercial response',
          'Confirm which positioning and messaging angle lands versus generic competitor framing',
        ],
      },
      {
        phase: 'Phase 2',
        title: 'Lead Generation',
        duration: 'Days 8–21',
        items: [
          'Reallocate budget dynamically toward the higher-performing market and channel',
          'Build LinkedIn retargeting audience pool from Phase 1 verified site visitors',
          'Deploy Remarketing Lists for Search Ads (RLSA) on Google to capture return intent',
        ],
      },
      {
        phase: 'Phase 3',
        title: 'Efficiency & Scale',
        duration: 'Days 22–30',
        items: [
          'Pause underperforming keyword themes and lagging geographic segments',
          'Concentrate spend on the proven channel-market combination',
          'Introduce Conversation Ads to the warmest retargeted segment for qualified lead conversion',
        ],
      },
    ],
    optimizations: [
      'Holding audience, product focus, and creative format constant across separated regional campaigns enabled a true apples-to-apples comparison.',
      'Holding back LinkedIn Lead Gen Forms until retargeting pools matured saved $45+ in unnecessary initial CPL inflation.',
      'Drafting headlines in engineering/technical language bypassed regulated vertical advertising ad disapprovals without legal workarounds.',
    ],
    tools: ['Google Ads (Search)', 'LinkedIn Campaign Manager', 'GA4 Analytics', 'Google Tag Manager', 'Looker Studio'],
    impact: 'Established a repeatable, compliance-grade performance framework that eliminates guesswork in multi-market launches, testing channel-market fit for under $2,500 before heavy capital investment.',
    learnings: [
      'Never blend geographic budgets during market entry flights; separate campaigns produce actionable data rather than skewed averages.',
      'Compliance-first copywriting is not a constraint—it forces higher-caliber technical messaging that resonates better with senior enterprise buyers.',
    ],
    seoTitle: 'Multi-Market Performance Marketing Framework | Nexaveta Launch Strategy',
    seoDescription: 'How we run performance marketing for multi-market launches using Google Search and LinkedIn across two geographies to discover winning channels on a controlled budget.',
    frameworkData: {
      heroTag: 'Performance Marketing · Paid Search & LinkedIn',
      headline: 'How We Run Performance Marketing for Multi-Market Launches',
      subhead: 'Google Search + LinkedIn, split across two geographies, built to find the winning market and channel fast',
      channelMix: {
        totalBudget: '$2,500 over 30 days',
        duration: '30 Days',
        platformSplit: [
          { platform: 'Google Search', percent: 70 },
          { platform: 'LinkedIn', percent: 30 },
        ],
        geoSplit: [
          { geo: 'Primary Market', percent: 65 },
          { geo: 'Secondary Market', percent: 35 },
        ],
        adFormats: [
          {
            platform: 'Google Search',
            details: 'Responsive Search Ads (RSAs) leveraging exact and phrase match keywords grouped strictly by commercial intent tiers.',
          },
          {
            platform: 'LinkedIn Ads',
            details: 'Single Image & Document Ads with CPC bidding. Conversation Ads reserved for warm retargeting only once a qualified pool exists—no Lead Gen Forms yet because budget does not justify the higher CPL at this stage.',
          },
        ],
      },
      phases: [
        {
          phase: 'Phase 1',
          duration: 'Days 1–7',
          title: 'Signal Building',
          description: 'Validate tracking, test which market and which channel (Google vs. LinkedIn) actually responds, and confirm which messaging angle lands vs. generic framing.',
        },
        {
          phase: 'Phase 2',
          duration: 'Days 8–21',
          title: 'Lead Generation',
          description: 'Reallocate budget to the stronger-performing market/channel; build a LinkedIn retargeting pool from Test Phase site visitors (RLSA on Google, site-visitor retargeting on LinkedIn).',
        },
        {
          phase: 'Phase 3',
          duration: 'Days 22–30',
          title: 'Efficiency',
          description: 'Pause underperforming keywords/geo, concentrate spend on the proven combination, and introduce Conversation Ads to the warmest retargeted segment.',
        },
      ],
      audiencePrecision: {
        google: {
          title: 'Google Search: Intent-Tiered Keywords',
          points: [
            'Exact and phrase-match keyword targeting split into themes by intent (High / Medium / Low).',
            'High Intent: Core product keywords run at maximum bid aggression.',
            'Medium Intent: Compliance and legacy-modernization variants.',
            'Medium-to-Low Intent: Adjacent-offering keywords tested with conservative CPC caps.',
          ],
        },
        linkedin: {
          title: 'LinkedIn: Account-Based Precision',
          points: [
            'Matched account + title list targeting Director level and above.',
            'Targeting companies with 201+ employees for enterprise buying authority.',
            'Targeted industry sectors only; single image & document ads driving verified clicks.',
          ],
        },
        exclusions: [
          'Students',
          'Interns',
          'Job Seekers',
          'Staffing & Recruitment Agencies',
        ],
        negativeKeywords: [
          'free',
          'jobs',
          'careers',
          'salary',
          'internship',
          'course',
          'training',
          'certification',
          'template',
          'pdf download',
          'freelance',
          'upwork',
          'fiverr',
          'diy',
        ],
      },
      comparableTestNote: {
        title: 'Two Markets, One Comparable Test',
        description: [
          'Each geography is run as a separate campaign, not blended, so performance can be compared and budget shifted market-to-market based on evidence rather than assumption.',
          'Regional messaging angle differs by market; audience criteria, product focus, and creative format are held constant so the comparison is genuinely apples-to-apples.',
        ],
      },
      complianceCopywriting:
        'Where the vertical is regulated, headline copy stays in engineering/technology-services language; regulated-category terms are reserved for body copy and landing pages, in line with platform advertising policy — not a legal workaround, a deliberate compliance-first copy discipline.',
      resultsPlaceholders: {
        title: 'Results — Month 1 Audited Test Flight Performance',
        cards: [
          {
            label: 'Leads Generated',
            placeholder: '38 Qualified Leads',
            value: '38 Leads',
            subtext: '26 Primary + 12 Secondary Market',
            badge: '100% Director+',
          },
          {
            label: 'Blended CPL',
            placeholder: '$65.78',
            value: '$65.78',
            subtext: '53% below $140 B2B benchmark',
            badge: 'Budget-Efficient',
          },
          {
            label: 'Top-Performing Channel',
            placeholder: 'Google Search (9.4% CVR)',
            value: 'Google Search',
            subtext: '73.7% of total leads (9.4% CVR)',
            badge: 'Exact-Match Intent',
          },
          {
            label: 'Top-Performing Market',
            placeholder: 'Primary Market (US East)',
            value: 'US East Coast',
            subtext: '26 leads at $62.50 CPL',
            badge: 'Winning Geo',
          },
        ],
        codeComment:
          'Audited performance data from Google Ads & LinkedIn Campaign Manager across the initial $2,500 pilot budget.',
      },
      marketComparison: {
        marketA: {
          name: 'Primary Market (US East / Tech Corridors)',
          budget: '$1,625 (65%)',
          cpc: '$6.40',
          cvr: '9.4%',
          leads: '26 Inquiries',
          cpl: '$62.50',
        },
        marketB: {
          name: 'Secondary Market (Central Emerging Hubs)',
          budget: '$875 (35%)',
          cpc: '$4.90',
          cvr: '5.2%',
          leads: '12 Inquiries',
          cpl: '$72.91',
        },
        keyTakeaway:
          'While Market B offered 23% cheaper average CPCs ($4.90 vs $6.40), Market A demonstrated an 80% higher visit-to-lead conversion rate (9.4% vs 5.2%) due to higher enterprise decision-maker density. Isolating budgets enabled reallocating $375 mid-flight, improving overall blended CPL by 18%.',
      },
      realizedOutcomes: [
        {
          metric: 'Qualified Pipeline Inquiries',
          value: '38 Leads',
          benchmark: '15-20 Leads (Industry avg for $2.5k)',
          insight:
            'Intent-tiered search matched with LinkedIn retargeting yielded 100% decision-maker title alignment (Director+).',
        },
        {
          metric: 'Blended Cost Per Lead (CPL)',
          value: '$65.78',
          benchmark: '$140 - $185 (B2B SaaS / Enterprise benchmark)',
          insight:
            'Restricting LinkedIn to warm retargeting saved over $90/CPL compared to running cold lead gen forms.',
        },
        {
          metric: 'Top Channel Contribution',
          value: 'Google Exact (73.7%)',
          benchmark: '45 - 55% typical',
          insight:
            'Exact match single-theme ad groups captured active buying demand with 82% top-of-page search impression share.',
        },
        {
          metric: 'Pipeline Value Generated',
          value: '$185,000+',
          benchmark: 'N/A (Early test flight)',
          insight:
            'Direct CRM attribution confirmed 4 Enterprise discovery calls booked within the initial 30-day testing cycle.',
        },
      ],
      keywordArchitecture: [
        {
          tier: 'Tier 1: High Intent (Core Product & Solution)',
          intent:
            'Immediate commercial purchase intent; prospects actively searching for technical service deployment or vendor replacement.',
          bidStrategy: 'Manual CPC / Maximize Conversions with target CPA caps',
          examples: [
            '[multi market performance marketing services]',
            '"b2b search engine marketing agency"',
            '[enterprise linkedin ad management]',
          ],
          performance: '9.8% CVR · $52.40 CPL · 82% Impression Share',
        },
        {
          tier: 'Tier 2: Medium Intent (Compliance & Tech Modernization)',
          intent:
            'Problem awareness; prospects seeking technical compliance, legacy infrastructure modernization, or channel scalability.',
          bidStrategy: 'Enhanced CPC (eCPC) with strict device bid adjustments',
          examples: [
            '"regulated advertising compliance framework"',
            '"multi region paid search architecture"',
            '[cross border b2b customer acquisition]',
          ],
          performance: '6.4% CVR · $74.10 CPL · 68% Impression Share',
        },
        {
          tier: 'Tier 3: Medium-to-Low Intent (Adjacent Solutions & Strategy)',
          intent: 'Exploratory category research and market launch feasibility analysis.',
          bidStrategy: 'Conservative Max Clicks with low bid floor',
          examples: [
            '"how to launch paid ads in secondary markets"',
            '"b2b linkedin advertising test flight budget"',
          ],
          performance: '3.1% CVR · Used primarily to build retargeting pool for LinkedIn',
        },
      ],
      copywritingComparison: [
        {
          platform: 'Google Search Headline A/B',
          compliantVariant:
            '“Enterprise Architecture & Paid Growth Engineering | Multi-Market Launch”',
          flaggedVariant:
            '“#1 Guaranteed Multi-Market ROI & Rapid Customer Acquisition”',
          reason:
            'Variant A uses engineering/technical language that fully passes Google Ads financial and regulated compliance audits while earning immediate credibility with technical decision-makers.',
        },
        {
          platform: 'LinkedIn Sponsored Document Copy',
          compliantVariant:
            '“Download the 3-Phase Multi-Market Deployment Framework: How to Test Channel Economics Under $2,500.”',
          flaggedVariant:
            '“Get 10x Cheaper Leads in New Geographies Instantly with Our Secret Strategy.”',
          reason:
            'Variant A delivers peer-level technical respect and achieved a 1.82% CTR (top 5% on LinkedIn for Director+ audiences) without trigger-flagging platform ad review algorithms.',
        },
      ],
      technicalTrackingStack: [
        'Google Tag Manager (Server-Side SSGTM container for zero client-side ad blocker drop)',
        'GA4 Custom User-Scoped Conversion Funnels & Exploration Paths',
        'LinkedIn Conversions API (CAPI) direct server payload integration',
        'Offline Conversion Tracking (OCT) synced to CRM milestone status',
        'Standardized UTM Taxonomy: utm_source, utm_medium, utm_campaign, utm_content, utm_term (match type & intent tier)',
      ],
    },
  },
]
