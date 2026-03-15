'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How it Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
] as const

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4 sm:pt-5 sm:px-6">
      <nav
        className={cn(
          'flex h-14 items-center justify-between gap-6 w-full max-w-4xl rounded-full px-5 sm:px-6 transition-all duration-300 ease-out',
          'bg-black/70 backdrop-blur-xl border border-white/[0.08] shadow-2xl shadow-black/20',
          scrolled && 'bg-black/80 border-white/[0.1]'
        )}
      >
        <Link
          href="/"
          className="flex items-center gap-2 shrink-0 transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
        >
          <div
            className="h-7 w-7 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg"
            style={{ backgroundColor: '#6C3DE1', boxShadow: '0 0 20px rgba(108, 61, 225, 0.4)' }}
          >
            <span className="text-white font-bold text-xs">V</span>
          </div>
          <span className="font-semibold text-white tracking-tight">Vantix</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ label, href }, i) => (
            <a
              key={href}
              href={href}
              onClick={(e) => handleNavClick(e, href)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                i === 0 && 'text-gray-300 hover:text-[#6C3DE1] hover:bg-[#6C3DE1]/15',
                i === 1 && 'text-gray-300 hover:text-[#00D4AA] hover:bg-[#00D4AA]/15',
                i === 2 && 'text-gray-300 hover:text-[#a78bfa] hover:bg-[#a78bfa]/15'
              )}
            >
              {label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-white hover:bg-white/10 border-0 rounded-full transition-colors duration-200"
            asChild
          >
            <Link href="/login">Sign in</Link>
          </Button>
          <Button
            size="sm"
            className="rounded-full h-9 px-4 font-medium text-white transition-all duration-200 hover:bg-[#00D4AA] hover:text-black active:scale-[0.98]"
            style={{ backgroundColor: '#6C3DE1', boxShadow: '0 0 24px rgba(108, 61, 225, 0.35)' }}
            asChild
          >
            <Link href="/signup">Get started free</Link>
          </Button>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          className="md:hidden p-2 -mr-1 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors duration-200"
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <div
        className={cn(
          'md:hidden absolute left-4 right-4 top-full mt-2 overflow-hidden rounded-2xl border border-white/10 bg-black/90 backdrop-blur-xl shadow-2xl transition-all duration-200 ease-out',
          mobileOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
        )}
      >
        <div className="py-2">
          {NAV_LINKS.map(({ label, href }, i) => (
            <a
              key={href}
              href={href}
              onClick={(e) => handleNavClick(e, href)}
              className="block py-2.5 px-4 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
            >
              {label}
            </a>
          ))}
          <div className="border-t border-white/10 my-2" />
          <div className="px-4 py-2 space-y-1">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-center text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white rounded-lg transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-center text-sm font-medium text-white rounded-lg transition-colors hover:opacity-90"
              style={{ backgroundColor: '#6C3DE1' }}
            >
              Get started free
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
