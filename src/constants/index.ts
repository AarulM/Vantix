export const APP_NAME = 'Vantix'
export const APP_TAGLINE = 'The vantage point for your marketing'
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

export const PLAN_LIMITS = {
  free:       { postsPerDay: 0,   campaignsPerMonth: 0,   clients: 1,  videoGeneration: false, platforms: 1  },
  starter:    { postsPerDay: 5,   campaignsPerMonth: 3,   clients: 1,  videoGeneration: false, platforms: 2  },
  growth:     { postsPerDay: 20,  campaignsPerMonth: 20,  clients: 3,  videoGeneration: false, platforms: 5  },
  agency:     { postsPerDay: 100, campaignsPerMonth: 100, clients: 10, videoGeneration: true,  platforms: 99 },
  enterprise: { postsPerDay: 999, campaignsPerMonth: 999, clients: 99, videoGeneration: true,  platforms: 99 },
} as const

export const PLATFORMS = [
  { id: 'meta',       label: 'Meta Ads',    color: '#1877F2', description: 'Facebook & Instagram' },
  { id: 'google',     label: 'Google Ads',  color: '#4285F4', description: 'Search & Display'     },
  { id: 'reddit_ads', label: 'Reddit Ads',  color: '#FF4500', description: 'Reddit communities'   },
  { id: 'tiktok',     label: 'TikTok Ads',  color: '#000000', description: 'Short-form video'     },
  { id: 'linkedin',   label: 'LinkedIn Ads',color: '#0A66C2', description: 'B2B professionals'    },
] as const

export const INDUSTRIES = [
  'E-commerce', 'SaaS / Software', 'Local Business', 'Agency',
  'Real Estate', 'Health & Wellness', 'Finance', 'Education',
  'Restaurant / Food', 'Personal Brand', 'Non-profit', 'Other'
] as const

export const BRAND = {
  primary:     '#6C3DE1',
  primaryDark: '#4A1FA8',
  accent:      '#00D4AA',
  dark:        '#0F0F1A',
  light:       '#F3F0FF',
} as const
