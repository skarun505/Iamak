export interface Testimonial {
  name: string
  role: string
  company: string
  industry: string
  quote: string
  highlight: string
  metric: string
  avatarText: string
}

export const testimonials: Testimonial[] = [
  {
    name: 'Admissions Leadership Team',
    role: 'Director of Admissions',
    company: 'RUAS (Ramaiah University)',
    industry: 'Higher Education',
    quote: 'Arunkumar transformed our digital student admissions. His deep understanding of intent-based Google search and WhatsApp lead nurturing doubled our verified application volume while cutting our cost-per-lead by more than half.',
    highlight: '+180% Qualified Student Leads',
    metric: '-57% Cost Per Lead',
    avatarText: 'RU'
  },
  {
    name: 'Growth & Marketing Head',
    role: 'Head of Growth',
    company: 'SBC Earthfullness Farmlands',
    industry: 'Real Estate / Farmland',
    quote: 'Selling luxury farmland at ₹50L+ ticket sizes requires targeting the right high-net-worth audience. Arunkumar designed a multi-step qualification funnel that delivered record weekend site visits and over ₹18Cr in closed plots.',
    highlight: '₹18.2Cr+ Attributed Property Sales',
    metric: '+239% Weekend Site Visits',
    avatarText: 'SB'
  },
  {
    name: 'Founding Partner',
    role: 'Managing Director',
    company: "Patrick's Edu Care",
    industry: 'Study Abroad Consultancy',
    quote: 'Before working with Arunkumar, our counselors were overwhelmed with dead leads. He built an eligibility scoring system that ensured only genuine, high-scoring university applicants booked consultations with our team.',
    highlight: '420+ International Admissions',
    metric: '-64% Cost Per Consultation',
    avatarText: 'PE'
  },
  {
    name: 'Retail Marketing Division',
    role: 'Regional Marketing Manager',
    company: 'Bhima Jewellery',
    industry: 'Jewellery & Retail',
    quote: 'During high-stakes festive seasons like Akshaya Tritiya, Arunkumar\'s hyper-local geo-targeted showroom campaigns consistently drove tremendous footfalls and high-value bridal purchases.',
    highlight: '7.8x Festive Campaign ROAS',
    metric: '+165% Store Footfall Inquiries',
    avatarText: 'BJ'
  },
  {
    name: 'Operations Director',
    role: 'Managing Director',
    company: 'Check My Car UAE',
    industry: 'Automotive Inspection',
    quote: 'Arunkumar helped us crack the Dubai market against established players. His instant WhatsApp dispatch flow and scam-alert video campaigns made us the top choice for pre-purchase vehicle checks in the UAE.',
    highlight: '#1 Vehicle Inspection Brand in Dubai',
    metric: '+275% Monthly Bookings',
    avatarText: 'CC'
  },
  {
    name: 'Organizing Committee',
    role: 'Convenor & Secretariat',
    company: 'CORE RENeV Expo 2026',
    industry: 'Clean Tech & Renewable Energy',
    quote: 'Arunkumar orchestrated our multi-channel B2B exhibitor and visitor acquisition in under 35 days. Delivering 142 sold-out premium stalls, 3,840+ verified B2B delegates, and 9.2x marketing ROAS, his execution set a new benchmark for South India’s clean energy sector.',
    highlight: '142 Premium Stalls Sold Out',
    metric: '9.2x Blended ROAS',
    avatarText: 'CK'
  }
]
