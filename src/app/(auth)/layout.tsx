import type { Metadata } from 'next'
import { Navbar } from '@/components/shared/Navbar'

export const metadata: Metadata = {
  title: 'Vantix — Sign In',
  description: 'The vantage point for your marketing',
}

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen w-full bg-[#0a0a0f] relative overflow-hidden">
      <Navbar />
      <div className="relative z-10 flex flex-col items-center justify-center px-4 py-24 pt-28">
        {children}
      </div>
      {/* Subtle architectural background for auth */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #6C3DE1 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-[#6C3DE1] blur-[100px] opacity-[0.06] bg-orb-float-slow" />
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full bg-[#00D4AA] blur-[80px] opacity-[0.05] bg-orb-float-medium" />
      </div>
    </div>
  )
}
