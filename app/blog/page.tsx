'use client'
import { useState, useMemo } from 'react'
import Link from 'next/link'
import { blogPosts } from '@/data/blogPosts'
import { Search, ArrowRight } from 'lucide-react'

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = useMemo(() => {
    const set = new Set(blogPosts.map((p) => p.category))
    return ['All', ...Array.from(set)]
  }, [])

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.keyword.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory])

  return (
    <div className="pt-28 pb-16 sm:pt-36 sm:pb-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="max-w-2xl mb-12">
        <h1 className="text-4xl sm:text-5xl font-heading text-text-primary leading-tight mb-4">
          Writing on paid media and growth.
        </h1>
        <p className="text-base text-text-muted leading-relaxed">
          Guides on Google Ads, Meta Ads, lead generation, and the tracking underneath all of it.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-10 pb-8 border-b border-border">
        <div className="relative w-full sm:w-72">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-subtle" />
          <input
            type="text"
            placeholder="Search guides"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-transparent border border-border rounded-md text-sm text-text-primary placeholder-text-subtle focus:outline-none focus:border-text-muted"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-text-primary text-bg'
                  : 'text-text-muted hover:text-text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-border-subtle">
        {filteredPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8"
          >
            <div className="md:col-span-3 text-xs text-text-subtle">
              {post.category} · {post.readTime}
            </div>
            <div className="md:col-span-8">
              <h2 className="text-lg font-heading text-text-primary group-hover:text-accent transition-colors mb-1.5">
                {post.title}
              </h2>
              <p className="text-sm text-text-muted leading-relaxed line-clamp-2">
                {post.summary}
              </p>
            </div>
            <div className="md:col-span-1 flex md:justify-end items-start">
              <ArrowRight size={14} className="text-text-subtle group-hover:text-accent transition-colors" />
            </div>
          </Link>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="text-center py-16">
          <p className="text-text-muted text-sm mb-4">No guides match that search.</p>
          <button
            onClick={() => {
              setSearchQuery('')
              setSelectedCategory('All')
            }}
            className="text-sm text-accent"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}
