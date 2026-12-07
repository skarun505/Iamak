import Hero from '@/components/home/Hero'
import TrustBar from '@/components/home/TrustBar'
import WhatIDo from '@/components/home/WhatIDo'
import FeaturedCaseStudies from '@/components/home/FeaturedCaseStudies'
import RoiCalculator from '@/components/ui/RoiCalculator'
import Testimonials from '@/components/home/Testimonials'
import Philosophy from '@/components/home/Philosophy'
import ServicesSnapshot from '@/components/home/ServicesSnapshot'
import AeoFaqSection from '@/components/ui/AeoFaqSection'
import FinalCTA from '@/components/home/FinalCTA'

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <WhatIDo />
      <FeaturedCaseStudies />
      <section className="py-14 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <RoiCalculator />
      </section>
      <Testimonials />
      <Philosophy />
      <ServicesSnapshot />
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <AeoFaqSection />
      </section>
      <FinalCTA />
    </>
  )
}
