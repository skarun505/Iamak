# 🚀 Arunkumar Sathishkumar — Personal Portfolio Website
## Complete Development Guide for Cursor / AI Agent

> **Stack:** Next.js 14 (App Router) + Tailwind CSS + Framer Motion + shadcn/ui  
> **Deploy:** Vercel (Free tier)  
> **Domain:** arunkumarsathishkumar.me (or arunkumarsathishkumar.com)  
> **Goal:** Rank on Google. Convert every visitor — recruiter, founder, or brand — into a hire or a client.

---

## 📁 Project Architecture

```
arunkumar-portfolio/
├── app/
│   ├── layout.tsx                  # Root layout — metadata, fonts, OG
│   ├── page.tsx                    # Home (Hero + all sections)
│   ├── case-studies/
│   │   ├── page.tsx                # All case studies listing
│   │   ├── ruas/page.tsx
│   │   ├── patricks-edu-care/page.tsx
│   │   ├── sbc-earthfullness/page.tsx
│   │   ├── bhima-jewellery/page.tsx
│   │   ├── boba-bhai/page.tsx
│   │   ├── check-my-car/page.tsx
│   │   ├── ilife/page.tsx
│   │   └── fun-world/page.tsx
│   ├── about/page.tsx
│   ├── services/page.tsx
│   ├── contact/page.tsx
│   └── sitemap.ts                  # Auto sitemap for SEO
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── StatsBar.tsx
│   │   ├── WhatIDo.tsx
│   │   ├── Industries.tsx
│   │   ├── FeaturedCaseStudies.tsx
│   │   ├── Expertise.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Philosophy.tsx
│   │   └── CTABanner.tsx
│   ├── case-study/
│   │   ├── CaseStudyHero.tsx
│   │   ├── KPITable.tsx
│   │   ├── FunnelDiagram.tsx
│   │   ├── AudienceGrid.tsx
│   │   └── Timeline.tsx
│   └── ui/
│       ├── AnimatedCounter.tsx
│       ├── IndustryCard.tsx
│       ├── CaseStudyCard.tsx
│       └── TagBadge.tsx
├── data/
│   ├── caseStudies.ts              # All 8 case studies structured data
│   ├── industries.ts               # 18 industries + icons
│   ├── expertise.ts                # Skills / tools data
│   └── testimonials.ts
├── lib/
│   └── seo.ts                      # Shared metadata generator
├── public/
│   ├── og-image.png                # 1200x630 OG card
│   ├── favicon.ico
│   └── assets/
│       └── brands/                 # Brand logos (if available)
├── styles/
│   └── globals.css
├── tailwind.config.ts
└── next.config.js
```

---

## 🎨 Design System

### Color Palette
```css
/* Primary — Navy Authority */
--color-primary:     #1A3C6E;   /* Main navy — trust, authority */
--color-primary-dark:#0F2548;   /* Darker navy — hover states */

/* Accent — Electric Blue */
--color-accent:      #2E86C1;   /* CTAs, highlights, links */
--color-accent-light:#D6E4F0;   /* Soft accent backgrounds */

/* Surface */
--color-bg:          #0A0F1E;   /* Dark mode background */
--color-surface:     #111827;   /* Cards, sections */
--color-border:      #1E293B;   /* Subtle borders */

/* Text */
--color-text:        #F1F5F9;   /* Primary text */
--color-muted:       #94A3B8;   /* Secondary text */

/* Success / Impact */
--color-green:       #10B981;   /* Positive KPI improvements */
--color-red:         #EF4444;   /* Cost reductions (good) */
--color-gold:        #F59E0B;   /* Highlights, badges */
```

### Typography
```css
/* Use Google Fonts */
/* Headings: Syne (bold, modern, stands out) */
/* Body: Inter (clean, readable) */
/* Mono: JetBrains Mono (for code/metrics) */

@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;600&display=swap');

h1, h2, h3 { font-family: 'Syne', sans-serif; }
body         { font-family: 'Inter', sans-serif; }
.metric      { font-family: 'JetBrains Mono', monospace; }
```

### Motion Config (Framer Motion)
```typescript
// lib/motion.ts
export const fadeUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

export const staggerContainer = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.12 } }
}

export const slideIn = (dir: 'left' | 'right') => ({
  hidden:  { opacity: 0, x: dir === 'left' ? -60 : 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } }
})
```

---

## 🏗️ Section-by-Section Build Guide

---

### 1. `app/layout.tsx` — Root Layout + Global SEO

```typescript
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://arunkumarsathishkumar.me'),
  title: {
    default: 'Arunkumar Sathishkumar | Performance Marketing Expert | Google & Meta Ads Specialist',
    template: '%s | Arunkumar Sathishkumar'
  },
  description: 'Senior Paid Media Executive with 5+ years experience. Google Ads, Meta Ads, Lead Generation, E-commerce marketing. 33+ brands, 18 industries. Based in Bengaluru, India.',
  keywords: [
    'performance marketing', 'Google Ads specialist India', 'Meta Ads expert Bangalore',
    'paid media executive', 'lead generation expert', 'digital marketing consultant India',
    'performance marketer Bengaluru', 'Google Ads freelancer India', 'Meta Ads freelancer',
    'Arunkumar Sathishkumar', 'paid media consultant', 'e-commerce marketing expert'
  ],
  authors: [{ name: 'Arunkumar Sathishkumar', url: 'https://arunkumarsathishkumar.me' }],
  creator: 'Arunkumar Sathishkumar',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://arunkumarsathishkumar.me',
    siteName: 'Arunkumar Sathishkumar',
    title: 'Arunkumar Sathishkumar | Performance Marketing Expert',
    description: '5+ years. 33+ brands. 18 industries. I build paid media systems that scale.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Arunkumar Sathishkumar Portfolio' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arunkumar Sathishkumar | Performance Marketing Expert',
    description: '5+ years. 33+ brands. 18 industries.',
    images: ['/og-image.png']
  },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 }
  },
  verification: {
    google: 'YOUR_GSC_VERIFICATION_CODE'  // Add after deploying
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* JSON-LD Structured Data */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "name": "Arunkumar Sathishkumar",
          "jobTitle": "Senior Paid Media Executive & Performance Marketing Strategist",
          "description": "Performance Marketing expert with 5+ years experience across Google Ads, Meta Ads, and growth marketing. 33+ brands across 18 industries.",
          "url": "https://arunkumarsathishkumar.me",
          "sameAs": [
            "https://www.linkedin.com/in/YOUR_LINKEDIN",
            "https://twitter.com/YOUR_TWITTER"
          ],
          "address": { "@type": "PostalAddress", "addressLocality": "Bengaluru", "addressCountry": "IN" },
          "knowsAbout": ["Google Ads", "Meta Ads", "Performance Marketing", "Lead Generation", "Marketing Analytics", "Marketing Automation"]
        })}} />
      </head>
      <body className="bg-[#0A0F1E] text-[#F1F5F9] antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
```

---

### 2. `components/layout/Navbar.tsx`

```typescript
'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_LINKS = [
  { label: 'Home',          href: '/' },
  { label: 'Case Studies',  href: '/case-studies' },
  { label: 'Services',      href: '/services' },
  { label: 'About',         href: '/about' },
  { label: 'Contact',       href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300
      ${scrolled ? 'bg-[#0A0F1E]/95 backdrop-blur border-b border-[#1E293B]' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="font-syne font-bold text-lg text-white">
          Arunkumar<span className="text-[#2E86C1]">.</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <Link key={link.href} href={link.href}
              className="text-sm text-[#94A3B8] hover:text-white transition-colors">
              {link.label}
            </Link>
          ))}
          <Link href="/contact"
            className="px-4 py-2 bg-[#2E86C1] text-white text-sm font-semibold rounded-full hover:bg-[#1A3C6E] transition-all">
            Hire Me
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
          <div className={`w-6 h-0.5 bg-white mb-1.5 transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <div className={`w-6 h-0.5 bg-white mb-1.5 transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <div className={`w-6 h-0.5 bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#111827] border-t border-[#1E293B] px-4 pb-4">
            {NAV_LINKS.map(link => (
              <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
                className="block py-3 text-[#94A3B8] hover:text-white border-b border-[#1E293B] text-sm">
                {link.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setMenuOpen(false)}
              className="mt-4 block text-center px-4 py-3 bg-[#2E86C1] text-white font-semibold rounded-full">
              Hire Me
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
```

---

### 3. `components/home/Hero.tsx` — The WOW First Screen

```typescript
'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, TrendingUp, Users, Briefcase } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">

      {/* Animated grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(30,41,59,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(30,41,59,0.4)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Blue glow blob */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#1A3C6E]/30 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">

        {/* Tag pill */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#1A3C6E]/40 border border-[#2E86C1]/30 rounded-full text-[#2E86C1] text-sm font-medium mb-6">
          <span className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse" />
          Open to Full-Time & Freelance Opportunities
        </motion.div>

        {/* Main Headline */}
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-syne font-bold leading-tight mb-6">
          I Turn Ad Budgets Into
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2E86C1] to-[#10B981]">
            Business Growth
          </span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="text-lg sm:text-xl text-[#94A3B8] max-w-3xl mx-auto mb-10 leading-relaxed">
          Senior Paid Media Executive with <strong className="text-white">5+ years</strong> building
          performance marketing systems across Google Ads, Meta Ads, and full-funnel growth.
          <br />
          <strong className="text-white">33+ brands · 18 industries · Bengaluru, India</strong>
        </motion.p>

        {/* CTAs */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link href="/case-studies"
            className="flex items-center gap-2 px-8 py-4 bg-[#2E86C1] hover:bg-[#1A3C6E] text-white font-semibold rounded-full transition-all hover:scale-105 text-base">
            View Case Studies <ArrowRight size={18} />
          </Link>
          <Link href="/contact"
            className="flex items-center gap-2 px-8 py-4 border border-[#2E86C1]/50 hover:border-[#2E86C1] text-white font-semibold rounded-full transition-all text-base">
            Let's Work Together
          </Link>
        </motion.div>

        {/* Mini stat pills */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4">
          {[
            { icon: TrendingUp, label: '5+ Years Experience' },
            { icon: Briefcase, label: '33+ Brands' },
            { icon: Users,     label: '18 Industries' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 px-4 py-2 bg-[#111827] border border-[#1E293B] rounded-full text-sm text-[#94A3B8]">
              <Icon size={14} className="text-[#2E86C1]" /> {label}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#94A3B8] text-xs">
        <span>Scroll</span>
        <div className="w-0.5 h-8 bg-gradient-to-b from-[#2E86C1] to-transparent" />
      </motion.div>
    </section>
  )
}
```

---

### 4. `components/home/StatsBar.tsx` — Animated Numbers

```typescript
'use client'
import { useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

const STATS = [
  { value: 5,    suffix: '+', label: 'Years Experience' },
  { value: 33,   suffix: '+', label: 'Brands Worked With' },
  { value: 18,   suffix: '',  label: 'Industries Served' },
  { value: 180,  suffix: '%', label: 'Avg Lead Improvement' },
  { value: 60,   suffix: '%', label: 'Avg CPL Reduction' },
]

function CountUp({ target, suffix }: { target: number, suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = target / 60
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target])

  return <span ref={ref} className="font-mono">{count}{suffix}</span>
}

export default function StatsBar() {
  return (
    <section className="py-16 border-y border-[#1E293B] bg-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-syne font-bold text-[#2E86C1] mb-1">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm text-[#94A3B8]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

---

### 5. `components/home/Industries.tsx` — 18 Industries Grid

```typescript
'use client'
import { motion } from 'framer-motion'

const INDUSTRIES = [
  { emoji: '🎓', name: 'Education',              brands: 'RUAS, Patricks, MABFSI, AIMS' },
  { emoji: '🏡', name: 'Real Estate & Farmland', brands: 'SBC Earthfullness, KK Luxura, Green Nest' },
  { emoji: '💎', name: 'Jewellery',              brands: 'Bhima Jewellery' },
  { emoji: '🍔', name: 'Food & Beverage',        brands: 'Boba Bhai, Papa Uni' },
  { emoji: '👗', name: 'Fashion & Lifestyle',    brands: 'Sarda, House of Handmade, Spaceline' },
  { emoji: '💻', name: 'IT & Technology',        brands: 'Pilloo, Zyra, Vyopa' },
  { emoji: '🤖', name: 'Consumer Electronics',   brands: 'iLife Robot Cleaners' },
  { emoji: '🏭', name: 'Manufacturing',          brands: 'Novatech, Velocitech' },
  { emoji: '🚗', name: 'Automotive',             brands: 'Check My Car (UAE)' },
  { emoji: '🎢', name: 'Entertainment',          brands: 'Fun World, Aquarium Paradise' },
  { emoji: '⚽', name: 'Sports',                 brands: 'BRPL' },
  { emoji: '❤️', name: 'NGO / Foundation',       brands: 'Param Foundation' },
  { emoji: '🩺', name: 'Healthcare',             brands: 'Medloogle' },
  { emoji: '✈️', name: 'Travel & Tourism',       brands: 'Menorah Holidays' },
  { emoji: '🏫', name: 'Schools & Institutions', brands: 'Krupanidhi Christ Convent' },
  { emoji: '💇', name: 'Hair Care',              brands: 'Ammaaura' },
  { emoji: '📦', name: 'Retail & Merchandise',   brands: 'School Badge' },
  { emoji: '🌸', name: 'Consumer Brands',        brands: 'Floral Brand' },
]

export default function Industries() {
  return (
    <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <p className="text-[#2E86C1] text-sm font-semibold uppercase tracking-widest mb-3">Portfolio Depth</p>
        <h2 className="text-3xl sm:text-5xl font-syne font-bold text-white mb-4">18 Industries. One Expert.</h2>
        <p className="text-[#94A3B8] max-w-2xl mx-auto">
          From education to entertainment, jewellery to agri-tech — I've built performance systems across categories most marketers never touch.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {INDUSTRIES.map((ind, i) => (
          <motion.div key={ind.name}
            initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ delay: i * 0.04 }}
            whileHover={{ scale: 1.05, borderColor: '#2E86C1' }}
            className="group p-4 bg-[#111827] border border-[#1E293B] rounded-2xl cursor-default transition-all hover:bg-[#1A3C6E]/20">
            <div className="text-2xl mb-2">{ind.emoji}</div>
            <div className="text-xs font-semibold text-white mb-1">{ind.name}</div>
            <div className="text-[10px] text-[#94A3B8] leading-tight opacity-0 group-hover:opacity-100 transition-opacity">{ind.brands}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
```

---

### 6. `data/caseStudies.ts` — Structured Data for All 8 Case Studies

```typescript
export interface CaseStudy {
  slug:             string
  brand:            string
  subtitle:         string
  tagline:          string
  industry:         string
  duration:         string
  challenge:        string   // One-line challenge (for cards)
  result:           string   // One-line result (for cards)
  color:            string   // Accent color per case study
  emoji:            string
  services:         string[]
  kpis: {
    metric:  string
    before:  string
    after:   string
    change:  string
    isPositive: boolean
  }[]
  challenges:       string[]
  role:             string[]
  strategy: { platform: string; tactics: string[] }[]
  funnel:           string[]
  audiences: { type: string; items: string[] }[]
  timeline: { phase: string; items: string[] }[]
  optimizations:    string[]
  tools:            string[]
  impact:           string
  learnings:        string[]
  seoTitle:         string
  seoDescription:   string
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'ruas',
    brand: 'RUAS',
    subtitle: 'M.S. Ramaiah University of Applied Sciences',
    tagline: 'Transforming Student Acquisition Through Data-Driven Performance Marketing',
    industry: 'Education',
    duration: '6 Months',
    challenge: 'High CPL and low-quality admissions enquiries across multiple programs',
    result: 'Qualified leads up 180%, CPL down 57%, applications up 209%',
    color: '#2E86C1',
    emoji: '🎓',
    services: ['Google Ads', 'Meta Ads', 'Lead Generation', 'Conversion Optimization', 'Analytics'],
    kpis: [
      { metric: 'Qualified Leads',          before: '3,200',  after: '8,950',  change: '+180%', isPositive: true },
      { metric: 'Applications Started',     before: '1,120',  after: '3,460',  change: '+209%', isPositive: true },
      { metric: 'Cost Per Lead',            before: '₹1,250', after: '₹540',   change: '-57%',  isPositive: true },
      { metric: 'Landing Page CVR',         before: '8.2%',   after: '18.4%',  change: '+124%', isPositive: true },
      { metric: 'WhatsApp Enquiries',       before: '640',    after: '2,180',  change: '+241%', isPositive: true },
      { metric: 'ROAS',                     before: '3.1x',   after: '6.2x',   change: '+100%', isPositive: true },
    ],
    // ... (full data from case_studies_data.js)
    seoTitle: 'RUAS Performance Marketing Case Study | Arunkumar Sathishkumar',
    seoDescription: 'How I increased RUAS qualified leads by 180% and reduced CPL by 57% using Google Ads and Meta Ads performance marketing.'
  },
  // ... repeat for all 8
]
```

---

### 7. `app/case-studies/[slug]/page.tsx` — Dynamic Case Study Page

```typescript
import { notFound } from 'next/navigation'
import { caseStudies } from '@/data/caseStudies'
import type { Metadata } from 'next'
import CaseStudyHero from '@/components/case-study/CaseStudyHero'
import KPITable from '@/components/case-study/KPITable'
import FunnelDiagram from '@/components/case-study/FunnelDiagram'

export async function generateStaticParams() {
  return caseStudies.map(cs => ({ slug: cs.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const cs = caseStudies.find(c => c.slug === params.slug)
  if (!cs) return {}
  return {
    title: cs.seoTitle,
    description: cs.seoDescription,
    openGraph: {
      title: cs.seoTitle,
      description: cs.seoDescription,
      type: 'article',
      authors: ['Arunkumar Sathishkumar'],
    }
  }
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const cs = caseStudies.find(c => c.slug === params.slug)
  if (!cs) notFound()

  return (
    <article className="pt-16">
      <CaseStudyHero cs={cs} />

      {/* KPI Dashboard */}
      <section className="py-20 px-4 sm:px-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-syne font-bold text-white mb-8">Performance Dashboard</h2>
        <KPITable kpis={cs.kpis} />
      </section>

      {/* Challenge */}
      <section className="py-12 px-4 sm:px-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-syne font-bold text-white mb-6">The Challenge</h2>
        <ul className="space-y-3">
          {cs.challenges.map((c, i) => (
            <li key={i} className="flex gap-3 text-[#94A3B8]">
              <span className="text-[#2E86C1] mt-1">→</span> {c}
            </li>
          ))}
        </ul>
      </section>

      {/* Strategy */}
      {/* Funnel */}
      {/* Audience */}
      {/* Timeline */}
      {/* Optimizations */}
      {/* Tools */}
      {/* Impact */}
      {/* Learnings */}

      {/* Next Case Study CTA */}
      <section className="py-20 text-center bg-[#111827] border-t border-[#1E293B]">
        <p className="text-[#94A3B8] mb-4">Convinced? Let's talk about your brand.</p>
        <a href="/contact" className="px-8 py-4 bg-[#2E86C1] text-white font-semibold rounded-full hover:bg-[#1A3C6E] transition-all">
          Work With Me →
        </a>
      </section>
    </article>
  )
}
```

---

### 8. `components/home/FeaturedCaseStudies.tsx`

```typescript
'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { caseStudies } from '@/data/caseStudies'

export default function FeaturedCaseStudies() {
  return (
    <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <p className="text-[#2E86C1] text-sm font-semibold uppercase tracking-widest mb-3">Proof of Work</p>
        <h2 className="text-3xl sm:text-5xl font-syne font-bold text-white mb-4">Case Studies</h2>
        <p className="text-[#94A3B8] max-w-2xl mx-auto">Real campaigns. Real brands. Real numbers.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {caseStudies.map((cs, i) => (
          <motion.div key={cs.slug}
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <Link href={`/case-studies/${cs.slug}`}
              className="group block h-full p-6 bg-[#111827] border border-[#1E293B] rounded-2xl hover:border-[#2E86C1]/50 transition-all hover:-translate-y-1">

              {/* Industry tag */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs px-3 py-1 bg-[#1A3C6E]/40 text-[#2E86C1] rounded-full font-medium">
                  {cs.emoji} {cs.industry}
                </span>
                <span className="text-xs text-[#94A3B8]">{cs.duration}</span>
              </div>

              {/* Brand */}
              <h3 className="text-xl font-syne font-bold text-white mb-1">{cs.brand}</h3>
              <p className="text-xs text-[#94A3B8] mb-4">{cs.subtitle}</p>

              {/* Top 2 KPIs */}
              <div className="grid grid-cols-2 gap-3 mb-5">
                {cs.kpis.slice(0, 2).map(kpi => (
                  <div key={kpi.metric} className="p-3 bg-[#0A0F1E] rounded-xl">
                    <div className="text-lg font-mono font-bold text-[#10B981]">{kpi.change}</div>
                    <div className="text-[10px] text-[#94A3B8]">{kpi.metric}</div>
                  </div>
                ))}
              </div>

              {/* Read more */}
              <div className="flex items-center gap-2 text-sm text-[#2E86C1] font-medium group-hover:gap-3 transition-all">
                Read Case Study <ArrowRight size={14} />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
```

---

### 9. `components/home/Expertise.tsx` — Skills Grid

```typescript
'use client'
import { motion } from 'framer-motion'

const EXPERTISE = [
  {
    category: 'Paid Media',
    color: '#2E86C1',
    skills: ['Google Search Ads', 'Performance Max', 'Meta Ads', 'YouTube Ads', 'LinkedIn Ads', 'Snapchat Ads', 'Display Campaigns', 'Demand Generation']
  },
  {
    category: 'Analytics & Tracking',
    color: '#10B981',
    skills: ['Google Analytics 4', 'Google Tag Manager', 'Looker Studio', 'Search Console', 'Microsoft Clarity', 'Attribution Modeling', 'Conversion Tracking']
  },
  {
    category: 'CRM & Automation',
    color: '#F59E0B',
    skills: ['LeadSquared', 'HubSpot', 'Zoho CRM', 'WhatsApp API', 'n8n', 'Zapier', 'Wati', 'AiSensy']
  },
  {
    category: 'Strategy',
    color: '#8B5CF6',
    skills: ['Funnel Architecture', 'Audience Strategy', 'Budget Planning', 'Creative Testing', 'CRO', 'Campaign Scaling', 'Competitor Analysis']
  },
]

export default function Expertise() {
  return (
    <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <p className="text-[#2E86C1] text-sm font-semibold uppercase tracking-widest mb-3">Capabilities</p>
        <h2 className="text-3xl sm:text-5xl font-syne font-bold text-white mb-4">Core Expertise</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {EXPERTISE.map((cat, i) => (
          <motion.div key={cat.category}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="p-6 bg-[#111827] border border-[#1E293B] rounded-2xl">
            <div className="w-8 h-1 rounded-full mb-4" style={{ backgroundColor: cat.color }} />
            <h3 className="text-base font-syne font-bold text-white mb-4">{cat.category}</h3>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map(skill => (
                <span key={skill} className="text-xs px-2 py-1 bg-[#0A0F1E] border border-[#1E293B] text-[#94A3B8] rounded-md">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
```

---

### 10. `app/contact/page.tsx` — Contact + Hire Me Page

```typescript
'use client'
import { useState } from 'react'
import { Mail, Linkedin, Phone, MapPin } from 'lucide-react'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '', type: 'fulltime' })
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Integrate with Resend / Formspree / EmailJS
    // POST to /api/contact
    setSent(true)
  }

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-syne font-bold text-white mb-4">Let's Build Something That Grows</h1>
        <p className="text-[#94A3B8] max-w-xl mx-auto">Whether you're hiring full-time or need a performance marketing partner — I'd love to hear from you.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-syne font-bold text-white mb-6">Get In Touch</h2>
            {[
              { icon: Mail,    label: 'Email',    value: 'arun@subix.in',       href: 'mailto:arun@subix.in' },
              { icon: Linkedin,label: 'LinkedIn', value: '/in/arunkumars',      href: 'https://linkedin.com/in/YOUR_HANDLE' },
              { icon: Phone,   label: 'WhatsApp', value: '+91 XXXXX XXXXX',     href: 'https://wa.me/91XXXXXXXXXX' },
              { icon: MapPin,  label: 'Location', value: 'Bengaluru, India',    href: '#' },
            ].map(({ icon: Icon, label, value, href }) => (
              <a key={label} href={href}
                className="flex items-center gap-4 p-4 bg-[#111827] border border-[#1E293B] rounded-xl hover:border-[#2E86C1]/50 transition-all mb-3">
                <div className="w-10 h-10 bg-[#1A3C6E]/40 rounded-lg flex items-center justify-center">
                  <Icon size={18} className="text-[#2E86C1]" />
                </div>
                <div>
                  <div className="text-xs text-[#94A3B8]">{label}</div>
                  <div className="text-sm text-white">{value}</div>
                </div>
              </a>
            ))}
          </div>

          {/* Availability */}
          <div className="p-6 bg-[#111827] border border-[#1E293B] rounded-2xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse" />
              <span className="text-sm font-semibold text-white">Currently Available</span>
            </div>
            <p className="text-sm text-[#94A3B8]">Open to full-time roles in performance marketing and freelance consulting engagements.</p>
          </div>
        </div>

        {/* Form */}
        <div className="p-8 bg-[#111827] border border-[#1E293B] rounded-2xl">
          {sent ? (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-xl font-syne font-bold text-white mb-2">Got it! I'll respond within 24 hours.</h3>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Enquiry Type Toggle */}
              <div className="flex gap-2 mb-6">
                {['fulltime', 'freelance', 'consulting'].map(type => (
                  <button key={type} type="button" onClick={() => setForm(f => ({ ...f, type }))}
                    className={`px-4 py-2 text-xs font-semibold rounded-full capitalize transition-all
                      ${form.type === type ? 'bg-[#2E86C1] text-white' : 'bg-[#0A0F1E] text-[#94A3B8] border border-[#1E293B]'}`}>
                    {type}
                  </button>
                ))}
              </div>

              {[
                { name: 'name',    placeholder: 'Your Name',       type: 'text' },
                { name: 'email',   placeholder: 'Email Address',   type: 'email' },
                { name: 'company', placeholder: 'Company / Brand', type: 'text' },
              ].map(field => (
                <input key={field.name} {...field}
                  value={form[field.name as keyof typeof form]}
                  onChange={e => setForm(f => ({ ...f, [field.name]: e.target.value }))}
                  className="w-full bg-[#0A0F1E] border border-[#1E293B] text-white placeholder-[#94A3B8] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2E86C1]"
                />
              ))}
              <textarea rows={4} placeholder="Tell me about your project or role..."
                value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                className="w-full bg-[#0A0F1E] border border-[#1E293B] text-white placeholder-[#94A3B8] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2E86C1] resize-none" />
              <button type="submit"
                className="w-full py-4 bg-[#2E86C1] hover:bg-[#1A3C6E] text-white font-semibold rounded-xl transition-all">
                Send Message →
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
```

---

## 📦 Package.json Dependencies

```json
{
  "dependencies": {
    "next": "14.2.0",
    "react": "^18",
    "react-dom": "^18",
    "framer-motion": "^11",
    "lucide-react": "^0.383.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.3.0"
  },
  "devDependencies": {
    "typescript": "^5",
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "tailwindcss": "^3.4.0",
    "postcss": "^8",
    "autoprefixer": "^10"
  }
}
```

---

## ⚙️ `tailwind.config.ts`

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        syne:  ['Syne', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        mono:  ['JetBrains Mono', 'monospace'],
      },
      colors: {
        navy:   '#1A3C6E',
        accent: '#2E86C1',
        surface:'#111827',
        bg:     '#0A0F1E',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}

export default config
```

---

## 🔍 SEO Checklist

```markdown
## Technical SEO
- [x] Next.js generateMetadata() on every page
- [x] JSON-LD Person schema on root layout
- [x] JSON-LD Article schema on each case study
- [x] Open Graph + Twitter card images (1200x630)
- [x] robots.txt — allow all
- [x] XML sitemap via app/sitemap.ts
- [x] Canonical URLs
- [x] next/image for all images (WebP + lazy)
- [x] Core Web Vitals optimized (SSG + static export)

## On-Page SEO (per case study)
- [x] Title: "[Brand] Performance Marketing Case Study | Arunkumar Sathishkumar"
- [x] Description: Includes brand + result stat + keywords
- [x] H1: Case study title
- [x] H2: Each section header
- [x] Alt text on all images
- [x] Internal links between case studies

## Target Keywords
- "performance marketer Bengaluru"
- "Google Ads specialist India freelance"
- "Meta Ads expert hire"
- "paid media consultant India"
- "lead generation expert Bangalore"
- "[brand name] case study" (per page)
```

---

## 🚀 Deployment Checklist

```bash
# 1. Init project
npx create-next-app@latest arunkumar-portfolio --typescript --tailwind --app

# 2. Install deps
npm install framer-motion lucide-react clsx tailwind-merge

# 3. Add Google Fonts to app/layout.tsx

# 4. Build data files (data/caseStudies.ts, data/industries.ts)

# 5. Build components section by section

# 6. Test mobile (Chrome DevTools → iPhone 14 Pro)

# 7. Run Lighthouse — target 95+ on all 4 metrics

# 8. Deploy to Vercel
npx vercel --prod

# 9. Add custom domain (arunkumarsathishkumar.me)
# 10. Submit sitemap to Google Search Console
# 11. Add Google Analytics 4 (gtag.js via next/script)
```

---

## 📱 Mobile-First Responsive Rules

```markdown
## Layout Breakpoints
- Base (mobile):   Single column, 16px padding
- sm (640px):      2-col grids begin
- md (768px):      Navbar goes horizontal
- lg (1024px):     3-col grids, side-by-side sections
- xl (1280px):     Max-width container kicks in (max-w-7xl)

## Mobile-Specific Attention
- Hero: Reduce headline to 36px on mobile
- Stats bar: 2x2 grid on mobile, 5-col on desktop
- Case study cards: Full width on mobile, 2-col on tablet, 3-col on desktop
- Industries grid: 2-col mobile → 3-col tablet → 6-col desktop
- Navbar: Hamburger menu with full-screen slide-down
- Touch targets: Minimum 44x44px on all interactive elements
- Font sizes: Never below 14px on body, 24px on mobile headings
```

---

## 🏠 Complete Page Map

| Page | URL | Purpose |
|------|-----|---------|
| Home | `/` | Hero, Stats, WhatIDo, Industries, Featured Case Studies, Expertise, Philosophy, CTA |
| Case Studies | `/case-studies` | All 8 listed with filters by industry |
| RUAS | `/case-studies/ruas` | Full case study page |
| Patricks Edu Care | `/case-studies/patricks-edu-care` | Full case study page |
| SBC Earthfullness | `/case-studies/sbc-earthfullness` | Full case study page |
| Bhima Jewellery | `/case-studies/bhima-jewellery` | Full case study page |
| Boba Bhai | `/case-studies/boba-bhai` | Full case study page |
| Check My Car | `/case-studies/check-my-car` | Full case study page |
| iLife | `/case-studies/ilife` | Full case study page |
| Fun World | `/case-studies/fun-world` | Full case study page |
| Services | `/services` | Detailed service breakdown with pricing signals |
| About | `/about` | Full story, timeline, philosophy, values |
| Contact | `/contact` | Hire Me form + availability status |

---

## 💡 WOW Factor Extras

```markdown
## Micro-Interactions to Add
1. Cursor glow effect (custom cursor on desktop)
2. Number counter animation when stats scroll into view
3. KPI table rows highlight on hover (green flash)
4. Case study cards tilt slightly on mouse move (react-tilt)
5. Industry cards show brand names on hover
6. "Currently Available" pulsing green dot in navbar
7. Smooth scroll between all anchor sections
8. Dark mode is default (already done — your audience is digital-first)

## Social Proof Additions
- LinkedIn recommendation quotes (ask 2-3 clients for quotes)
- Brand logos strip (if you have permission to display)
- "As seen working with" trust strip
- Total ad spend managed (e.g. "₹2Cr+ in ad spend managed")

## Performance Extras
- Static generation (SSG) for all pages — fastest possible load
- next/image for all images (WebP, lazy load, proper sizes)
- Bundle analyzer: next-bundle-analyzer to catch bloat
- Google PageSpeed target: 95+ mobile, 99 desktop
```

---

*Built for: Arunkumar Sathishkumar | arunkumarsathishkumar.me | Bengaluru, India*  
*Stack: Next.js 14 + Tailwind CSS + Framer Motion | Deploy: Vercel*