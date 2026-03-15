'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/shared/Navbar'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Pencil, Sparkles, Rocket, ArrowRight } from 'lucide-react'

const PLATFORMS = [
  { name: 'Meta Ads', tagline: 'Facebook & Instagram', color: '#1877F2' },
  { name: 'Google Ads', tagline: 'Search & Display', color: '#4285F4' },
  { name: 'Reddit', tagline: 'Communities & conversations', color: '#FF4500' },
  { name: 'TikTok', tagline: 'Short-form video', color: '#000000' },
  { name: 'LinkedIn', tagline: 'B2B & professional', color: '#0A66C2' },
  { name: 'Google Business', tagline: 'Local & maps', color: '#4285F4' },
] as const

const STEPS = [
  {
    num: 1,
    title: 'Describe your business',
    icon: Pencil,
    desc: 'Tell Vantix about your product, audience, and goals. Takes 2 minutes.',
  },
  {
    num: 2,
    title: 'AI builds your campaign',
    icon: Sparkles,
    desc: 'Claude AI generates platform-optimized ad copy, visuals, and targeting strategy.',
  },
  {
    num: 3,
    title: 'Deploy with one click',
    icon: Rocket,
    desc: 'Your campaign goes live across Meta, Google, Reddit, and more. Automatically.',
  },
] as const

const TESTIMONIALS = [
  {
    quote: 'Vantix replaced my entire agency stack. I went from 20 hours a week on ads to 2.',
    author: 'Sarah K.',
    role: 'E-commerce founder',
    initials: 'SK',
    color: '#6C3DE1',
  },
  {
    quote: 'The Reddit lead engine alone is worth 10x the price. I closed 3 clients in my first week.',
    author: 'Marcus T.',
    role: 'SMMA owner',
    initials: 'MT',
    color: '#0A66C2',
  },
  {
    quote: 'I deployed my first Google Ads campaign in 8 minutes. No agency needed.',
    author: 'Priya M.',
    role: 'SaaS founder',
    initials: 'PM',
    color: '#00D4AA',
  },
] as const

const PLANS = [
  {
    name: 'Starter',
    monthly: 29,
    desc: 'For solo marketers',
    features: ['Reddit Organic Engine', 'AI Ad Copy (1 platform)', '5 posts/day', 'Email support'],
    cta: 'Start free trial',
    popular: false,
    borderClass: 'border-gray-200',
  },
  {
    name: 'Growth',
    monthly: 99,
    desc: 'For growing businesses',
    features: [
      'Everything in Starter',
      'All platforms',
      'Campaign auto-deploy',
      'Google Business setup',
      'AI Strategy Advisor',
      'Priority support',
    ],
    cta: 'Start free trial',
    popular: true,
    borderClass: 'border-[#6C3DE1]',
  },
  {
    name: 'Agency',
    monthly: 299,
    desc: 'For agencies',
    features: [
      'Everything in Growth',
      '10 client workspaces',
      'Video ad generation',
      'White-label dashboard',
      'Revenue share program',
    ],
    cta: 'Start free trial',
    popular: false,
    borderClass: 'border-gray-200',
  },
] as const

const CURSOR_LERP = 0.32

function CursorRipple() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([])
  const rafRef = useRef<number>()
  const targetRef = useRef({ x: 0, y: 0 })
  const currentRef = useRef({ x: 0, y: 0 })
  const idRef = useRef(0)

  const handleMove = useCallback((e: MouseEvent) => {
    targetRef.current = { x: e.clientX, y: e.clientY }
    if (rafRef.current == null) {
      rafRef.current = requestAnimationFrame(update)
    }
  }, [])

  const handleClick = useCallback((e: MouseEvent) => {
    const id = ++idRef.current
    setRipples((prev) => [...prev, { id, x: e.clientX, y: e.clientY }])
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id))
    }, 650)
  }, [])

  function update() {
    const target = targetRef.current
    const current = currentRef.current
    const dx = (target.x - current.x) * CURSOR_LERP
    const dy = (target.y - current.y) * CURSOR_LERP
    currentRef.current = { x: current.x + dx, y: current.y + dy }
    setPos({ x: currentRef.current.x, y: currentRef.current.y })
    if (Math.abs(dx) > 0.3 || Math.abs(dy) > 0.3) {
      rafRef.current = requestAnimationFrame(update)
    } else {
      rafRef.current = undefined
    }
  }

  useEffect(() => {
    window.addEventListener('mousemove', handleMove, { passive: true })
    window.addEventListener('mousedown', handleClick)
    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mousedown', handleClick)
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current)
    }
  }, [handleMove, handleClick])

  return (
    <>
      {/* Subtle trailing glow — very low opacity */}
      <div
        className="pointer-events-none fixed z-[9998] rounded-full"
        style={{
          width: 420,
          height: 420,
          left: pos.x - 210,
          top: pos.y - 210,
          background: 'radial-gradient(circle, rgba(108, 61, 225, 0.055) 0%, rgba(108, 61, 225, 0.02) 45%, transparent 70%)',
          transition: 'none',
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none fixed z-[9998] rounded-full"
        style={{
          width: 180,
          height: 180,
          left: pos.x - 90,
          top: pos.y - 90,
          background: 'radial-gradient(circle, rgba(108, 61, 225, 0.08) 0%, transparent 65%)',
          transition: 'none',
        }}
        aria-hidden
      />
      {/* Click ripples — antigravity-style */}
      {ripples.map((r) => (
        <div
          key={r.id}
          className="pointer-events-none fixed z-[9999] rounded-full border border-[#6C3DE1]/50"
          style={{
            left: r.x,
            top: r.y,
            width: 100,
            height: 100,
            transform: 'translate(-50%, -50%)',
            animation: 'rippleExpand 0.6s cubic-bezier(0.25, 0.1, 0.25, 1) forwards',
          }}
          aria-hidden
        />
      ))}
    </>
  )
}

function ArchitecturalBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #6C3DE1 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.06]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-[#6C3DE1]" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-[#6C3DE1] pulse-glow"
          style={{
            left: `${10 + (i * 7) % 80}%`,
            top: `${15 + (i * 11) % 70}%`,
            animationDelay: `${i * 0.3}s`,
          }}
        />
      ))}
      {[...Array(8)].map((_, i) => (
        <div
          key={`l-${i}`}
          className="absolute w-24 h-px bg-gradient-to-r from-transparent via-[#6C3DE1]/40 to-transparent bg-orb-float-slow"
          style={{
            left: `${5 + (i * 12)}%`,
            top: `${20 + (i * 8)}%`,
            transform: `rotate(${i * 15}deg)`,
            animationDelay: `${i * 0.5}s`,
          }}
        />
      ))}
      <div className="absolute top-1/5 right-1/4 w-72 h-72 rounded-full bg-[#6C3DE1] blur-[120px] opacity-[0.08] bg-orb-float-slow" />
      <div className="absolute bottom-1/4 left-1/3 w-96 h-96 rounded-full bg-[#00D4AA] blur-[140px] opacity-[0.06] bg-orb-float-medium" />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full bg-[#4A1FA8] blur-[100px] opacity-[0.05] bg-orb-float-slow" style={{ animationDelay: '2s' }} />
    </div>
  )
}

function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, visible }
}

export default function Home() {
  const [yearly, setYearly] = useState(false)
  const section2 = useScrollAnimation()
  const section3 = useScrollAnimation()
  const section4 = useScrollAnimation()
  const section5 = useScrollAnimation()
  const section6 = useScrollAnimation()

  return (
    <div className="bg-[#0a0a0f] text-white min-h-screen">
      <CursorRipple />
      <Navbar />

      {/* Hero — text left, video right */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <ArchitecturalBackground />
        <div className="relative z-10 w-full max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-left max-w-xl">
            <span
              className="inline-block px-3.5 py-1.5 rounded-full text-xs font-medium text-[#a78bfa] mb-6 border border-[#6C3DE1]/30"
              style={{
                backgroundColor: 'rgba(108, 61, 225, 0.15)',
                animation: 'fadeUp 0.6s ease both',
                animationDelay: '0ms',
              }}
            >
              Now in beta — join 500+ marketers
            </span>
            <h1
              className="text-4xl sm:text-5xl lg:text-[56px] xl:text-[64px] font-bold tracking-tight text-white leading-[1.08]"
              style={{
                animation: 'fadeUp 0.6s ease both',
                animationDelay: '80ms',
              }}
            >
              Your marketing, on autopilot.
            </h1>
            <p
              className="mt-5 text-lg text-gray-400 leading-relaxed max-w-lg"
              style={{ animation: 'fadeUp 0.6s ease both', animationDelay: '160ms' }}
            >
              Vantix combines AI ad generation, Reddit lead engine, and agentic campaign deployment. One workspace. Every channel. Full control.
            </p>
            <div
              className="mt-8 flex flex-wrap gap-3"
              style={{ animation: 'fadeUp 0.6s ease both', animationDelay: '240ms' }}
            >
              <Button
                className="h-11 px-5 rounded-full text-sm font-medium text-white transition-all duration-200 hover:opacity-95 hover:shadow-lg hover:shadow-[#6C3DE1]/40 active:scale-[0.98]"
                style={{ backgroundColor: '#6C3DE1', boxShadow: '0 0 32px rgba(108, 61, 225, 0.4)' }}
                asChild
              >
                <Link href="/signup">Start for free</Link>
              </Button>
              <Button
                variant="outline"
                className="h-11 px-5 rounded-full text-sm font-medium border-white/20 text-gray-300 hover:bg-white/10 hover:text-white hover:border-white/30 transition-all duration-200 active:scale-[0.98]"
                asChild
              >
                <a href="#how-it-works">
                  See how it works <ArrowRight className="ml-1 h-4 w-4 inline" />
                </a>
              </Button>
            </div>
            <p
              className="mt-5 text-sm text-gray-500"
              style={{ animation: 'fadeUp 0.6s ease both', animationDelay: '320ms' }}
            >
              No credit card required · Cancel anytime · Free 7-day trial
            </p>
          </div>
          <div
            className="relative flex justify-center lg:justify-end"
            style={{ animation: 'fadeUp 0.7s ease both', animationDelay: '200ms' }}
          >
            <div className="w-full max-w-[520px] rounded-2xl overflow-hidden shadow-2xl shadow-black/50 ring-1 ring-white/10 bg-white/[0.03] backdrop-blur-sm transition-all duration-300 hover:shadow-[#6C3DE1]/20 hover:ring-[#6C3DE1]/30 hover:-translate-y-1" style={{ transformStyle: 'preserve-3d' }}>
              <div className="aspect-video w-full bg-gradient-to-br from-gray-900/80 via-[#0a0a0f] to-[#6C3DE1]/20 flex items-center justify-center relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white/10 shadow-xl flex items-center justify-center ring-4 ring-[#6C3DE1]/40 transition-transform hover:scale-105">
                    <div className="w-0 h-0 border-l-[14px] border-l-[#6C3DE1] border-y-[9px] border-y-transparent ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                  <div className="h-2 flex-1 rounded-full bg-white/20" />
                  <div className="h-2 w-16 rounded-full bg-white/30" />
                  <div className="h-2 w-12 rounded-full bg-white/20" />
                </div>
              </div>
              <div className="px-4 py-3 bg-black/40 border-t border-white/10 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-xs text-gray-500 font-medium">Vantix · See it in action</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform integrations — professional card list */}
      <section
        id="features"
        ref={section2.ref}
        className={cn(
          'py-20 sm:py-28 px-4 sm:px-6 lg:px-8',
          section2.visible ? 'animate-in' : 'animate-hidden'
        )}
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-3">
            Works with every platform you use
          </h2>
          <p className="text-center text-gray-400 text-base mb-14 max-w-xl mx-auto">
            Connect once. Deploy everywhere. One dashboard for all your paid channels.
          </p>
          <ul className="space-y-3">
            {PLATFORMS.map((p) => (
              <li key={p.name}>
                <a
                  href="#"
                  className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:border-white/20 hover:bg-white/[0.06] hover:shadow-lg hover:shadow-black/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6C3DE1]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0f]"
                >
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-white font-semibold text-sm transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundColor: p.color }}
                  >
                    {p.name.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block font-medium text-white">{p.name}</span>
                    <span className="block text-sm text-gray-500 group-hover:text-gray-400 transition-colors">
                      {p.tagline}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-gray-500 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                    Connect →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stats / trust bar */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-y border-white/5 bg-black/20">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-x-12 gap-y-6 text-center">
          <div>
            <p className="text-2xl sm:text-3xl font-bold text-white">500+</p>
            <p className="text-sm text-gray-500">Marketers</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-bold text-white">6</p>
            <p className="text-sm text-gray-500">Platforms</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-bold text-white">2 min</p>
            <p className="text-sm text-gray-500">To first campaign</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-bold text-white">24/7</p>
            <p className="text-sm text-gray-500">AI support</p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        ref={section3.ref}
        className={cn(
          'py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-black/30',
          section3.visible ? 'animate-in' : 'animate-hidden'
        )}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-center whitespace-pre-line leading-tight">
            From idea to live campaign{'\n'}in minutes.
          </h2>
          <p className="mt-4 text-center text-gray-400 max-w-2xl mx-auto">
            No code. No spreadsheets. Just describe your goal and let AI handle the rest.
          </p>
          <div className="mt-16 grid md:grid-cols-3 gap-8 md:gap-6">
            {STEPS.map((step, i) => (
              <div key={step.num} className="relative flex flex-col items-center">
                <div
                  className="w-full bg-white/[0.04] rounded-2xl border border-white/10 p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#6C3DE1]/10 hover:border-[#6C3DE1]/30 hover:bg-white/[0.06]"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <span
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-white shadow-lg"
                    style={{ backgroundColor: '#6C3DE1', boxShadow: '0 0 20px rgba(108, 61, 225, 0.5)' }}
                  >
                    {step.num}
                  </span>
                  <div className="mt-4 flex items-center gap-2">
                    <step.icon className="h-5 w-5 text-[#6C3DE1]" />
                    <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                  </div>
                  <p className="mt-2 text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 -translate-y-1/2 text-[#6C3DE1]/60">
                    <ArrowRight className="h-6 w-6" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section
        ref={section4.ref}
        className={cn(
          'py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-black/20',
          section4.visible ? 'animate-in' : 'animate-hidden'
        )}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-center">
            Trusted by marketers who mean business
          </h2>
          <p className="mt-3 text-center text-gray-400 max-w-xl mx-auto">
            Join teams that shipped thousands of campaigns with Vantix.
          </p>
          <div className="mt-14 grid sm:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.author}
                className="bg-white/[0.04] rounded-2xl border border-white/10 p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#6C3DE1]/5 hover:border-white/20"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <p className="text-lg text-gray-300 italic leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-4 text-sm text-gray-500">⭐⭐⭐⭐⭐</p>
                <div className="mt-4 flex items-center gap-3">
                  <div
                    className="h-10 w-10 rounded-full flex items-center justify-center text-white text-sm font-semibold"
                    style={{ backgroundColor: t.color }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-medium text-white">{t.author}</p>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section
        id="pricing"
        ref={section5.ref}
        className={cn(
          'py-20 sm:py-28 px-4 sm:px-6 lg:px-8',
          section5.visible ? 'animate-in' : 'animate-hidden'
        )}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-center">
            Simple, transparent pricing
          </h2>
          <p className="mt-3 text-center text-gray-400 text-lg">
            Start free. Scale when you&apos;re ready.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <span className={cn('text-sm font-medium', !yearly ? 'text-white' : 'text-gray-500')}>
              Monthly
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={yearly}
              onClick={() => setYearly((y) => !y)}
              className="relative h-6 w-11 rounded-full transition-colors duration-200"
              style={{ backgroundColor: yearly ? '#6C3DE1' : 'rgba(255,255,255,0.15)' }}
            >
              <span
                className="absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 left-1"
                style={{ transform: yearly ? 'translateX(20px)' : 'translateX(0)' }}
              />
            </button>
            <span className={cn('text-sm font-medium', yearly ? 'text-white' : 'text-gray-500')}>
              Yearly
            </span>
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-[#00D4AA]/20 text-[#00D4AA]">
              20% off
            </span>
          </div>
          <div className="mt-12 grid sm:grid-cols-3 gap-6 lg:gap-8">
            {PLANS.map((plan) => {
              const price = yearly ? Math.round(plan.monthly * 0.8) : plan.monthly
              return (
                <div
                  key={plan.name}
                  className={cn(
                    'relative bg-white/[0.04] rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl',
                    plan.popular ? 'border-2 scale-[1.02] sm:scale-105 shadow-xl shadow-[#6C3DE1]/20 border-[#6C3DE1]' : 'border-white/10 hover:border-white/20 hover:shadow-[#6C3DE1]/5'
                  )}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {plan.popular && (
                    <span
                      className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-xs font-medium text-white"
                      style={{ backgroundColor: '#6C3DE1' }}
                    >
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                  <p className="mt-1 text-sm text-gray-400">{plan.desc}</p>
                  <p className="mt-4">
                    <span className="text-4xl font-bold text-white">${price}</span>
                    <span className="text-gray-500">/mo</span>
                  </p>
                  <ul className="mt-6 space-y-3">
                    {plan.features.map((f) => (
                      <li key={f} className="text-sm text-gray-400 flex items-start gap-2">
                        <span className="text-[#00D4AA] mt-0.5">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={cn(
                      'mt-8 w-full h-11 rounded-lg font-medium transition-all duration-200 active:scale-[0.98]',
                      plan.popular ? 'text-white hover:shadow-lg hover:shadow-[#6C3DE1]/30' : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
                    )}
                    style={plan.popular ? { backgroundColor: '#6C3DE1', boxShadow: '0 0 24px rgba(108, 61, 225, 0.4)' } : undefined}
                    asChild
                  >
                    <Link href="/signup">{plan.cta}</Link>
                  </Button>
                  <p className="mt-3 text-center text-xs text-gray-500">7-day free trial</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        ref={section6.ref}
        className={cn(
          'relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden',
          section6.visible ? 'animate-in' : 'animate-hidden'
        )}
        style={{
          background: 'linear-gradient(135deg, #6C3DE1 0%, #4A1FA8 100%)',
        }}
      >
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ background: '#00D4AA' }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-20 blur-3xl"
          style={{ background: '#6C3DE1' }}
        />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Ready to get your vantage point?
          </h2>
          <p className="mt-4 text-lg text-white/90">
            Join 500+ marketers already using Vantix
          </p>
          <Button
            className="mt-8 h-14 px-8 rounded-xl text-lg font-medium bg-white text-[#6C3DE1] hover:bg-gray-100 transition-all duration-200 active:scale-[0.98]"
            asChild
          >
            <Link href="/signup">Get started free →</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/30 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div
              className="h-7 w-7 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: '#6C3DE1' }}
            >
              <span className="text-white font-bold text-xs">V</span>
            </div>
            <span className="font-bold text-white">Vantix</span>
          </Link>
          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <a href="#features" className="text-gray-400 hover:text-[#6C3DE1] transition-colors">
              Features
            </a>
            <a href="#pricing" className="text-gray-400 hover:text-[#6C3DE1] transition-colors">
              Pricing
            </a>
            <Link href="/blog" className="text-gray-400 hover:text-[#00D4AA] transition-colors">
              Blog
            </Link>
            <Link href="/careers" className="text-gray-400 hover:text-[#00D4AA] transition-colors">
              Careers
            </Link>
            <Link href="/privacy" className="text-gray-400 hover:text-gray-300 transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-gray-300 transition-colors">
              Terms
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#6C3DE1] transition-colors" aria-label="Twitter">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#6C3DE1] transition-colors" aria-label="LinkedIn">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#6C3DE1] transition-colors" aria-label="GitHub">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
            </a>
          </div>
        </div>
        <p className="mt-8 text-center text-sm text-gray-500">
          © 2026 Vantix. All rights reserved.
        </p>
      </footer>
    </div>
  )
}
