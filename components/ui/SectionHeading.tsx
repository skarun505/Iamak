'use client'
import { motion } from 'framer-motion'
import { ReactNode } from 'react'
import { fadeUp } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  highlight?: string
  subtitle?: string
  align?: 'left' | 'center' | 'right'
  className?: string
  children?: ReactNode
}

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
  className = '',
  children
}: SectionHeadingProps) {
  const alignmentClass = {
    left: 'text-left items-start',
    center: 'text-center items-center mx-auto',
    right: 'text-right items-end ml-auto'
  }[align]

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      className={cn(
        'flex flex-col mb-10 sm:mb-14 max-w-2xl',
        alignmentClass,
        className
      )}
    >
      {eyebrow && (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono font-semibold tracking-wider uppercase bg-blue-50 text-accent mb-3 w-fit">
          {eyebrow}
        </span>
      )}

      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-text-primary leading-tight mb-3">
        {title}{' '}
        {highlight && <span className="text-accent">{highlight}</span>}
      </h2>

      {subtitle && (
        <p className="text-sm sm:text-base text-text-muted leading-relaxed">
          {subtitle}
        </p>
      )}

      {children}
    </motion.div>
  )
}
