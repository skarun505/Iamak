import { MetadataRoute } from 'next'
import { caseStudies } from '@/data/caseStudies'
import { servicesData } from '@/data/services'
import { blogPosts } from '@/data/blogPosts'
import { keywordPages } from '@/data/keywordPages'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://arunkumars.in'
  const now = new Date()

  const staticPages: MetadataRoute.Sitemap = [
    { url: base, priority: 1.0, changeFrequency: 'weekly' as const },
    { url: `${base}/hire-me`, priority: 0.95, changeFrequency: 'weekly' as const },
    { url: `${base}/work-with-me`, priority: 0.95, changeFrequency: 'weekly' as const },
    { url: `${base}/send-portfolio`, priority: 0.95, changeFrequency: 'weekly' as const },
    { url: `${base}/audit`, priority: 0.95, changeFrequency: 'weekly' as const },
    { url: `${base}/case-studies`, priority: 0.9, changeFrequency: 'weekly' as const },
    { url: `${base}/services`, priority: 0.85, changeFrequency: 'monthly' as const },
    { url: `${base}/resources`, priority: 0.8, changeFrequency: 'monthly' as const },
    { url: `${base}/blog`, priority: 0.85, changeFrequency: 'weekly' as const },
    { url: `${base}/about`, priority: 0.8, changeFrequency: 'monthly' as const },
    { url: `${base}/resume`, priority: 0.8, changeFrequency: 'monthly' as const },
    { url: `${base}/contact`, priority: 0.8, changeFrequency: 'monthly' as const },
  ].map((p) => ({ ...p, lastModified: now }))

  const caseStudyPages: MetadataRoute.Sitemap = caseStudies.map((cs) => ({
    url: `${base}/case-studies/${cs.slug}`,
    lastModified: now,
    priority: 0.85,
    changeFrequency: 'monthly' as const,
  }))

  const servicePages: MetadataRoute.Sitemap = servicesData.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: now,
    priority: 0.85,
    changeFrequency: 'monthly' as const,
  }))

  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: now,
    priority: 0.8,
    changeFrequency: 'monthly' as const,
  }))

  const keywordSlugPages: MetadataRoute.Sitemap = keywordPages.map((kp) => ({
    url: `${base}/${kp.slug}`,
    lastModified: now,
    priority: 0.85,
    changeFrequency: 'monthly' as const,
  }))

  return [...staticPages, ...caseStudyPages, ...servicePages, ...blogPages, ...keywordSlugPages]
}
