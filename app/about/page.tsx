import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import StatStrip from '@/components/ui/StatStrip'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Arunkumar Sathishkumar | Senior Paid Media Executive & Performance Marketer',
  description:
    '5+ years managing ₹10.4Cr+ across 56+ brands in 22+ industries. Career story, verifiable track record, and acquisition methodology of Arunkumar Sathishkumar across Bengaluru, Hyderabad, Delhi NCR, Gurugram, Chennai, and Mumbai.',
  alternates: {
    canonical: 'https://arunkumars.in/about',
  },
  keywords: [
    'Arunkumar Sathishkumar',
    'Arunkumar S',
    'Arunkumar',
    'Arun',
    'Arun Kumar',
    'performance marketer',
    'digital marketer',
    'digital marketing consultant',
    'performance marketing consultant Bangalore',
    'Google Ads specialist Hyderabad',
    'Meta Ads consultant Delhi NCR',
    'paid media lead Chennai Tamil Nadu',
    'growth marketing specialist Gurugram',
  ],
}

const milestones = [
  {
    year: 'Jun 2026 – Present',
    title: 'UNext Learning (Manipal Group)',
    desc: 'Assistant Manager – Marketing. Owning ₹5 CR+ monthly Google Ads and ₹40 L monthly Meta Ads budgets across online degrees, reducing junk leads by 20% via LeadSquared.',
  },
  {
    year: 'Jan 2026 – Jun 2026',
    title: 'Moshi Moshi',
    desc: 'Senior Paid Media Executive. Managed ₹1 CR+ monthly budget, generated 80,000+ cumulative leads, and reduced CPL from ₹6,250 to ₹485.',
  },
  {
    year: 'Jun 2025 – Jan 2026',
    title: 'Triomentor Edu Services',
    desc: 'Digital Marketing Executive. Managed high-volume lead gen across education and SaaS brands; built internal performance tracking tools with AI.',
  },
  {
    year: 'Nov 2023 – Jan 2025',
    title: 'Green Nest Properties',
    desc: 'Digital Marketing Executive → Manager. Promoted to Manager within months; owned paid search and social campaigns for premium real estate.',
  },
  {
    year: 'Jan 2021 – Oct 2023',
    title: 'Independent Paid Media Consultant',
    desc: 'Delivered ROI-focused Google & Meta ad solutions for 10+ companies across EdTech, Real Estate, E-commerce, Healthcare, and SaaS.',
  },
]

const reasons = [
  {
    title: 'I actually maintain negative keyword lists',
    desc: 'By hand, not just once at setup. It is the least glamorous part of the job and the one most agencies skip.',
  },
  {
    title: 'Tracking that survives iOS and ad blockers',
    desc: 'Server-side GA4, GTM, and Meta CAPI, so you are not making budget decisions on half the data.',
  },
  {
    title: 'Leads get called back fast',
    desc: 'WhatsApp and CRM wired together so a hot lead does not sit for a day before someone follows up.',
  },
  {
    title: 'Creative that keeps moving',
    desc: 'A steady testing cadence so an ad account is not still running last quarter\'s winning hook.',
  },
  {
    title: 'I report what changed, not what looked good',
    desc: 'Dashboards built around revenue and cost per acquisition, not impressions.',
  },
  {
    title: 'Range across categories',
    desc: 'Higher ed, real estate, D2C, automotive, F&B — enough variety to know what actually transfers.',
  },
]

export default function AboutPage() {
  return (
    <div className="pt-28 pb-16 sm:pt-36 sm:pb-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-14 sm:space-y-24">
      <div className="border-b border-border pb-16">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative w-14 h-14 rounded-full overflow-hidden bg-surface shrink-0">
            <Image
              src="/images/arunkumar.png"
              alt="Arunkumar Sathishkumar — Senior Paid Media Executive & Performance Marketer based in Bengaluru"
              width={56}
              height={56}
              className="w-full h-full object-cover"
              priority
            />
          </div>
          <div className="text-sm text-text-muted">Bengaluru, Karnataka</div>
        </div>

        <h1 className="text-4xl sm:text-5xl font-heading text-text-primary leading-tight mb-5">
          Five years of learning what actually moves the number.
        </h1>

        <p className="text-base sm:text-lg text-text-muted leading-relaxed mb-4 max-w-2xl">
          I'm Arunkumar Sathishkumar, a paid media specialist based in Bengaluru. Over the
          last five years I've worked with 56+ brands across 22+ industries, mostly on the
          same underlying problem: turning ad spend into pipeline that holds up under scrutiny.
        </p>
        <p className="text-sm text-text-muted leading-relaxed max-w-2xl mb-10">
          That means server-side tracking, tight search structure, and creative testing on one
          side, and fast, unglamorous follow-up systems on the other. Neither half works without
          the other.
        </p>

        <StatStrip ids={['spend', 'brands', 'industries', 'cpl']} />
      </div>

      <div className="space-y-8">
        <h2 className="text-2xl font-heading text-text-primary">How I got here</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {milestones.map((m) => (
            <div key={m.year} className="border-t border-border pt-4">
              <span className="text-xs font-mono text-accent">{m.year}</span>
              <h3 className="text-sm font-heading text-text-primary mt-2 mb-1.5">
                {m.title}
              </h3>
              <p className="text-xs text-text-muted leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        <h2 className="text-2xl font-heading text-text-primary">
          Why people keep working with me
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
          {reasons.map((item) => (
            <div key={item.title}>
              <h3 className="text-sm font-heading text-text-primary mb-1.5">{item.title}</h3>
              <p className="text-sm text-text-muted leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-border pt-10">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-5 py-3 bg-text-primary text-bg text-sm font-medium rounded-md hover:opacity-90 transition-opacity"
        >
          <span>Get in touch</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  )
}
