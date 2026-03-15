'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Loader2, Mail, Lock, User } from 'lucide-react'

export default function SignupPage() {
  const supabase = createClient()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    if (password.length < 8) {
      setError('Password must be at least 8 characters')
      setLoading(false)
      return
    }
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    })
    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }
    setSuccess(true)
    setLoading(false)
  }

  if (success) {
    return (
      <div className="w-full max-w-[400px]">
        <div className="bg-white/[0.04] rounded-2xl border border-white/[0.08] shadow-2xl shadow-black/40 p-8 text-center backdrop-blur-sm">
          <div className="w-14 h-14 rounded-full bg-[#00D4AA]/20 flex items-center justify-center mx-auto text-2xl">
            ✉️
          </div>
          <h2 className="mt-4 text-xl font-semibold text-white">Check your email</h2>
          <p className="mt-2 text-sm text-gray-400">
            We sent a confirmation link to <span className="font-medium text-gray-300">{email}</span>.
            Click it to activate your account.
          </p>
          <Button
            variant="outline"
            className="mt-6 rounded-lg border-white/20 bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white"
            asChild
          >
            <Link href="/login">Back to sign in</Link>
          </Button>
        </div>
        <p className="mt-6 text-center text-xs text-gray-500">
          By continuing you agree to our{' '}
          <Link href="/terms" className="text-gray-400 hover:text-gray-300">Terms</Link>
          {' '}and{' '}
          <Link href="/privacy" className="text-gray-400 hover:text-gray-300">Privacy</Link>
        </p>
      </div>
    )
  }

  return (
    <div className="w-full max-w-[400px]">
      <div className="bg-white/[0.04] rounded-2xl border border-white/[0.08] shadow-2xl shadow-black/40 p-8 backdrop-blur-sm">
        <h1 className="text-2xl font-semibold text-white">Create your account</h1>
        <p className="mt-1 text-sm text-gray-400">Start your free trial — no credit card required</p>

        <Button
          type="button"
          onClick={async () => {
            setLoading(true)
            await supabase.auth.signInWithOAuth({
              provider: 'google',
              options: { redirectTo: `${window.location.origin}/auth/callback` },
            })
            setLoading(false)
          }}
          disabled={loading}
          variant="outline"
          className="mt-6 w-full h-11 rounded-lg border-white/20 bg-white/5 text-gray-200 hover:bg-white/10 hover:text-white hover:border-white/30 font-medium transition-colors"
        >
          <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </Button>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-white/10" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-transparent px-3 text-xs text-gray-500">Or continue with email</span>
          </div>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          {error && (
            <div className="rounded-lg p-3 bg-red-500/10 border border-red-500/20">
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-sm font-medium text-gray-300">Full name</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
              <Input
                id="fullName"
                type="text"
                placeholder="John Smith"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="pl-10 h-11 rounded-lg border-white/10 bg-white/5 text-white placeholder:text-gray-500 focus:bg-white/10 focus:ring-2 focus:ring-[#6C3DE1]/50 focus:border-[#6C3DE1] transition-all"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium text-gray-300">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 h-11 rounded-lg border-white/10 bg-white/5 text-white placeholder:text-gray-500 focus:bg-white/10 focus:ring-2 focus:ring-[#6C3DE1]/50 focus:border-[#6C3DE1] transition-all"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-medium text-gray-300">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
              <Input
                id="password"
                type="password"
                placeholder="Min. 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 h-11 rounded-lg border-white/10 bg-white/5 text-white placeholder:text-gray-500 focus:bg-white/10 focus:ring-2 focus:ring-[#6C3DE1]/50 focus:border-[#6C3DE1] transition-all"
                required
              />
            </div>
          </div>
          <Button
            type="submit"
            disabled={loading}
            className="w-full h-11 rounded-lg font-medium text-white transition-all hover:opacity-95 hover:shadow-lg hover:shadow-[#6C3DE1]/25 active:scale-[0.98]"
            style={{ backgroundColor: '#6C3DE1', boxShadow: '0 0 24px rgba(108, 61, 225, 0.3)' }}
          >
            {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating account...</> : 'Create account'}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-[#6C3DE1] hover:text-[#00D4AA] transition-colors">
            Sign in
          </Link>
        </p>
      </div>
      <p className="mt-6 text-center text-xs text-gray-500">
        By continuing you agree to our{' '}
        <Link href="/terms" className="text-gray-400 hover:text-gray-300">Terms</Link>
        {' '}and{' '}
        <Link href="/privacy" className="text-gray-400 hover:text-gray-300">Privacy</Link>
      </p>
    </div>
  )
}
