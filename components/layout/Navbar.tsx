'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const NAV_LINKS = [
  { label: 'Case studies', href: '/case-studies' },
  { label: 'Services', href: '/services' },
  { label: 'Audits', href: '/audit' },
  { label: 'About', href: '/about' },
  { label: 'Writing', href: '/blog' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-white/95 backdrop-blur-md border-b border-border py-3.5 shadow-sm'
          : 'bg-white/80 backdrop-blur-sm py-4 border-b border-border/50'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-white ring-1 ring-border shadow-xs shrink-0">
            <Image
              src="/images/header-logo.svg"
              alt="Arunkumar Sathishkumar — Senior Paid Media & Performance Marketing Specialist"
              width={40}
              height={40}
              priority
              className="w-full h-full object-contain"
            />
          </div>
          <span className="font-heading font-bold text-lg sm:text-xl text-text-primary group-hover:text-accent transition-colors">
            Arunkumar Sathishkumar<span className="text-accent">.</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== '/' && pathname.startsWith(link.href))
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors relative py-1 ${
                  isActive ? 'text-accent font-semibold' : 'text-text-muted hover:text-text-primary'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent rounded-full" />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="hidden md:flex items-center gap-5">
          <Link
            href="/contact"
            className="px-5 py-2 rounded-full bg-accent hover:bg-accent-dark text-white text-sm font-semibold transition-all shadow-sm shadow-blue-500/20 hover:shadow-md hover:shadow-blue-500/30"
          >
            Let's Talk
          </Link>
        </div>

        <button
          className="md:hidden p-2 -mr-1 rounded-xl text-text-primary hover:bg-slate-100 transition-colors focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          <div className="w-5 h-4 flex flex-col justify-between">
            <span
              className={`w-full h-0.5 bg-current transition-transform duration-200 origin-center ${
                menuOpen ? 'rotate-45 translate-y-1.5' : ''
              }`}
            />
            <span
              className={`w-full h-0.5 bg-current transition-opacity duration-200 ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`w-full h-0.5 bg-current transition-transform duration-200 origin-center ${
                menuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </div>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden px-4 pt-2 pb-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xl space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== '/' && pathname.startsWith(link.href))
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-accent font-semibold'
                      : 'text-text-muted hover:text-text-primary hover:bg-slate-50'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-accent" />}
                </Link>
              )
            })}
            <div className="grid grid-cols-2 gap-2 pt-2.5 border-t border-slate-100">
              <Link
                href="/work-with-me"
                onClick={() => setMenuOpen(false)}
                className="text-center py-2 px-3 rounded-xl bg-slate-50 text-xs font-semibold text-text-primary hover:bg-slate-100 transition-colors"
              >
                Work with me
              </Link>
              <Link
                href="/hire-me"
                onClick={() => setMenuOpen(false)}
                className="text-center py-2 px-3 rounded-xl bg-slate-50 text-xs font-semibold text-text-primary hover:bg-slate-100 transition-colors"
              >
                Hire me
              </Link>
            </div>
            <div className="pt-2 mt-1">
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center w-full py-3 rounded-full bg-accent text-white text-sm font-semibold shadow-md shadow-blue-500/20 hover:bg-accent-dark transition-all"
              >
                Let's Talk
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
