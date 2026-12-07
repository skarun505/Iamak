import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { servicesData } from '@/data/services'
import PricingCard from '@/components/ui/PricingCard'
import BookingButton from '@/components/ui/BookingButton'
import { ArrowLeft, CheckCircle2, Clock, ShieldCheck } from 'lucide-react'

interface ServiceDetailPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  return servicesData.map((s) => ({
    slug: s.slug,
  }))
}

export async function generateMetadata({ params }: ServiceDetailPageProps): Promise<Metadata> {
  const service = servicesData.find((s) => s.slug === params.slug)
  if (!service) return {}

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    keywords: service.targetKeywords,
    alternates: {
      canonical: `https://arunkumars.in/services/${service.slug}`,
    },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `https://arunkumars.in/services/${service.slug}`,
      images: ['/og-image.png'],
    },
  }
}

export default function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const service = servicesData.find((s) => s.slug === params.slug)
  if (!service) notFound()

  return (
    <article className="pt-28 pb-16 sm:pt-36 sm:pb-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              '@context': 'https://schema.org',
              '@type': 'Service',
              name: service.title,
              serviceType: service.subtitle,
              description: service.description,
              provider: {
                '@type': 'Person',
                name: 'Arunkumar Sathishkumar',
                url: 'https://arunkumars.in',
              },
              areaServed: {
                '@type': 'Country',
                name: 'India',
              },
              offers: {
                '@type': 'Offer',
                price: service.priceStarting.replace(/[^0-9]/g, '') || '15000',
                priceCurrency: 'INR',
              },
            },
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: 'https://arunkumars.in',
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Services',
                  item: 'https://arunkumars.in/services',
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: service.title,
                  item: `https://arunkumars.in/services/${service.slug}`,
                },
              ],
            },
          ]),
        }}
      />

      <Link
        href="/services"
        className="inline-flex items-center gap-2 text-xs font-semibold text-text-muted hover:text-accent transition-colors mb-8"
      >
        <ArrowLeft size={14} />
        <span>Back to All Services</span>
      </Link>

      <header className="max-w-3xl mb-12 space-y-4">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-accent border border-blue-100">
            {service.badge}
          </span>
          <span className="text-xs font-mono font-medium text-emerald-600">
            {service.priceStarting}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-text-primary leading-tight">
          {service.title}
        </h1>
        <p className="text-base sm:text-lg text-text-muted leading-relaxed">
          {service.subtitle} — {service.description}
        </p>
        <div className="pt-3 flex flex-wrap items-center gap-4">
          <BookingButton label="Book a Discovery Call" />
          <Link
            href={`/contact?service=${service.id}`}
            className="px-5 py-2.5 rounded-full bg-white border border-slate-200 hover:border-blue-300 text-xs font-semibold text-text-primary hover:text-accent transition-all shadow-sm"
          >
            Request Custom Proposal
          </Link>
        </div>
      </header>

      {/* Deliverables & Process 2-Column Card */}
      <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-card mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-text-primary">
              What You Get Every Sprint
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.deliverables.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-text-primary leading-snug"
                >
                  <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 text-xs text-text-muted flex items-start gap-2.5">
              <ShieldCheck size={16} className="text-accent shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-text-primary">Best For: </span>
                {service.idealFor}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-5">
            <h2 className="text-sm uppercase font-mono font-semibold tracking-wider text-text-subtle flex items-center gap-2">
              <Clock size={14} />
              <span>Execution Cadence</span>
            </h2>
            <div className="space-y-4">
              {service.process.map((step) => (
                <div key={step.step} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-lg bg-white border border-slate-200 text-accent font-mono text-[11px] font-bold flex items-center justify-center shrink-0 shadow-2xs">
                    {step.step}
                  </span>
                  <div>
                    <div className="text-xs font-bold text-text-primary">{step.title}</div>
                    <div className="text-[11px] text-text-muted leading-relaxed mt-0.5">
                      {step.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {service.packages && service.packages.length > 0 && (
        <div className="mb-16 space-y-8">
          <div>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-accent block mb-1">
              Transparent Pricing
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary">
              Monthly Retainer Packages
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {service.packages.map((pkg) => (
              <PricingCard
                key={pkg.name}
                name={pkg.name}
                price={pkg.price}
                period={pkg.period}
                description={pkg.best}
                includes={pkg.includes}
                highlighted={pkg.highlighted}
                ctaText="Get started"
                ctaHref={`/contact?service=${service.slug}&plan=${pkg.name.toLowerCase()}`}
              />
            ))}
          </div>
        </div>
      )}

      <div className="p-8 sm:p-12 rounded-3xl bg-slate-50 border border-slate-200/90 text-center max-w-4xl mx-auto space-y-4">
        <h3 className="text-2xl font-heading font-bold text-text-primary">
          Want this for your account?
        </h3>
        <p className="text-sm text-text-muted leading-relaxed max-w-md mx-auto">
          Let's talk through what's running today and where budget is currently leaking.
        </p>
        <div className="pt-2 flex justify-center">
          <BookingButton label="Book a Strategy Call" />
        </div>
      </div>
    </article>
  )
}
