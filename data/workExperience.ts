export interface WorkExperience {
  company: string
  parentCompany?: string
  role: string
  employmentType: string
  period: string
  location: string
  workModel: string
  budgetManaged?: string
  highlights: string[]
}

export const workExperienceData: WorkExperience[] = [
  {
    company: 'UNext Learning Pvt Ltd',
    parentCompany: 'Manipal Group',
    role: 'Assistant Manager – Marketing',
    employmentType: 'Full-time',
    period: 'Jun 2026 – Present',
    location: 'Bengaluru, Karnataka',
    workModel: 'On-site',
    budgetManaged: '₹5 CR+ monthly Google Ads & ₹40 L monthly Meta Ads',
    highlights: [
      'Own and manage a ₹5 CR+ monthly Google Ads budget and ₹40 L monthly Meta Ads budget for high-volume EdTech lead generation across online degree and upskilling programs.',
      'Reduced junk leads by 20% within 25 days of onboarding through tighter audience exclusions, lead form qualification layers, keyword refinement, and placement-level pruning.',
      'Manage the complete lead lifecycle in LeadSquared CRM — lead scoring, source-level attribution, automated lead distribution to counsellor teams, and funnel-stage tracking from enquiry to enrolment.',
      'Plan and execute full-funnel campaigns across Search, Performance Max, YouTube, Demand Gen, and Meta Advantage+, aligned to admission cycles and intake deadlines.',
      'Collaborate with admissions and inside-sales teams to close the feedback loop between lead quality signals in CRM and in-platform bidding and targeting decisions.',
      'Build daily and weekly performance dashboards tracking CPL, lead-to-enrolment conversion, and channel-wise ROI for leadership reviews.',
      'Run continuous A/B tests on ad creatives, landing pages, and lead forms to improve conversion rates while protecting lead quality at scale.',
    ],
  },
  {
    company: 'Moshi Moshi',
    role: 'Senior Paid Media Executive',
    employmentType: 'Full-time',
    period: 'Jan 2026 – Jun 2026',
    location: 'Bengaluru, Karnataka',
    workModel: 'On-site',
    budgetManaged: '₹1 CR+ monthly ad budget',
    highlights: [
      'Architected and managed end-to-end paid media campaigns across Google Ads and Meta Ads for multiple brand verticals, consistently delivering above-benchmark ROAS.',
      'Owned and optimised a ₹1 CR+ monthly ad budget, ensuring efficient allocation across campaigns and channels based on real-time performance data.',
      'Drove 80,000+ cumulative leads through strategic audience segmentation, lookalike targeting, and continuous A/B testing of creatives and landing pages.',
      'Reduced Cost Per Lead from ₹6,250 to ₹485 through rapid iteration on bidding strategies, ad copy, and funnel optimisation within weeks of onboarding.',
      'Led campaign planning, brief creation, and performance reviews with cross-functional teams including creative, product, and sales.',
      'Built comprehensive performance dashboards and weekly reporting frameworks, enabling data-driven decisions for senior stakeholders.',
      'Introduced and implemented new ad formats including Performance Max and Advantage+ campaigns, improving overall campaign efficiency.',
    ],
  },
  {
    company: 'Triomentor Edu Services Private Limited',
    role: 'Digital Marketing Executive',
    employmentType: 'Full-time',
    period: 'Jun 2025 – Jan 2026',
    location: 'Bengaluru, Karnataka',
    workModel: 'On-site',
    highlights: [
      'Managed end-to-end paid media operations for multiple education and SaaS brands, overseeing campaign lifecycle from strategy to reporting.',
      'Planned and executed high-volume lead generation campaigns on Google Ads and Meta Ads, consistently hitting monthly lead targets.',
      'Supported SaaS product GTM strategy including demos, customer walkthroughs, and onboarding flows — bridging marketing and product teams.',
      'Built mini SaaS tools and internal performance tracking websites using Cursor, Tray, and Google Antigravity to streamline campaign monitoring.',
      'Delivered campaign optimisation reports with actionable insights, contributing to measurable business growth across key accounts.',
    ],
  },
  {
    company: 'NP Ventures',
    role: 'Digital Marketing & Operations Executive',
    employmentType: 'Full-time',
    period: 'Feb 2025 – Jun 2025',
    location: 'Erode, Tamil Nadu',
    workModel: 'Remote',
    highlights: [
      'Managed paid media campaigns alongside operational responsibilities, supporting lead generation, tracking, and performance reporting.',
      'Coordinated workflows between marketing and operations teams, improving campaign-to-conversion pipeline efficiency.',
      'Assisted in building scalable internal processes for campaign tracking and client reporting.',
    ],
  },
  {
    company: 'Green Nest Properties',
    role: 'Digital Marketing Executive → Digital Marketing Manager',
    employmentType: 'Full-time',
    period: 'Nov 2023 – Jan 2025',
    location: 'Coimbatore, Tamil Nadu',
    workModel: 'On-site',
    highlights: [
      'Promoted from Executive to Manager within the first few months based on measurable performance ownership and leadership.',
      'Planned and executed paid digital campaigns for real estate projects across Google Ads and Meta Ads for property lead generation.',
      'Worked closely with sales teams to align lead quality expectations, improving lead-to-site-visit conversion rates.',
      'Owned end-to-end paid campaign execution and delivered detailed performance reporting to leadership.',
    ],
  },
  {
    company: 'Freelance Paid Media Consultant',
    role: 'Independent Paid Media Consultant',
    employmentType: 'Independent / Contract',
    period: 'Jan 2021 – Oct 2023',
    location: 'Remote',
    workModel: 'Remote',
    highlights: [
      'Delivered Google Ads and Meta Ads solutions for 10+ startups and companies across EdTech, Real Estate, Healthcare, E-commerce, Retail, Finance, Hospitality, Logistics, Manufacturing, SaaS, and Services.',
      'Built and optimised full-funnel paid media campaigns, managing client budgets and delivering ROI-focused outcomes.',
      'Managed end-to-end client communication, campaign strategy, budget planning, and performance reporting independently.',
      'Gained deep multi-industry expertise adapting paid media strategies to diverse audience profiles and business models.',
    ],
  },
]
