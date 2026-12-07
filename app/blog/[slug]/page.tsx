import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { blogPosts } from '@/data/blogPosts'
import BookingButton from '@/components/ui/BookingButton'
import { ArrowLeft, ArrowRight } from 'lucide-react'

interface BlogPostPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) return {}

  return {
    title: `${post.title} | Arunkumar Sathishkumar`,
    description: post.summary,
    alternates: {
      canonical: `https://arunkumars.in/blog/${post.slug}`,
    },
    keywords: [post.keyword, 'performance marketing India', 'Google Ads consultant', 'Arunkumar Sathishkumar'],
    openGraph: {
      title: post.title,
      description: post.summary,
      type: 'article',
      url: `https://arunkumars.in/blog/${post.slug}`,
      images: [
        {
          url: '/og-image.png',
          width: 1145,
          height: 1374,
          alt: post.title,
        }
      ],
    },
  }
}

export default function BlogPostDetailPage({ params }: BlogPostPageProps) {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) notFound()

  return (
    <article className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              '@context': 'https://schema.org',
              '@type': 'TechArticle',
              headline: post.title,
              description: post.summary,
              url: `https://arunkumars.in/blog/${post.slug}`,
              author: {
                '@type': 'Person',
                name: post.author,
                url: 'https://arunkumars.in',
              },
              publisher: {
                '@type': 'Organization',
                name: 'Arunkumar Sathishkumar',
                url: 'https://arunkumars.in',
              },
              datePublished: post.publishedDate,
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
                  name: 'Blog',
                  item: 'https://arunkumars.in/blog',
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: post.title,
                  item: `https://arunkumars.in/blog/${post.slug}`,
                },
              ],
            },
          ]),
        }}
      />

      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors mb-10"
      >
        <ArrowLeft size={14} />
        <span>All writing</span>
      </Link>

      <header className="mb-10 space-y-4">
        <div className="text-xs font-mono uppercase tracking-wider text-text-subtle">
          {post.category} · {post.readTime} · {post.publishedDate}
        </div>

        <h1 className="text-3xl sm:text-4xl font-heading text-text-primary leading-tight">
          {post.title}
        </h1>

        <p className="text-base text-text-muted leading-relaxed">
          {post.subtitle}
        </p>
      </header>

      <div className="border-l-2 border-accent pl-5 mb-12 space-y-2">
        {post.keyTakeaways.map((takeaway, i) => (
          <p key={i} className="text-sm text-text-primary leading-relaxed">
            {takeaway}
          </p>
        ))}
      </div>

      <div className="space-y-5 text-base text-text-muted leading-relaxed pb-10 border-b border-border">
        {post.content.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      {post.relatedCaseStudySlug && (
        <div className="my-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-sm text-text-muted">
            See the full case study this comes from.
          </div>
          <Link
            href={`/case-studies/${post.relatedCaseStudySlug}`}
            className="inline-flex items-center gap-1.5 text-sm text-text-primary border-b border-accent hover:border-text-primary transition-colors shrink-0 w-fit"
          >
            <span>{post.ctaText}</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      )}

      <div className="mt-14 pt-10 border-t border-border space-y-4">
        <h3 className="text-2xl font-heading text-text-primary">
          Want help putting this into practice?
        </h3>
        <p className="text-sm text-text-muted max-w-md leading-relaxed">
          I can look at your account and tell you where this applies.
        </p>
        <div className="flex flex-wrap items-center gap-5 pt-1">
          <BookingButton label="Book a 15-minute review" />
          <Link href="/contact" className="text-sm text-text-primary border-b border-accent hover:border-text-primary transition-colors">
            Send a message
          </Link>
        </div>
      </div>
    </article>
  )
}
