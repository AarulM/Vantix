export type Plan = 'free' | 'starter' | 'growth' | 'agency' | 'enterprise'
export type Platform = 'meta' | 'google' | 'reddit_ads' | 'tiktok' | 'linkedin'
export type CampaignStatus = 'draft' | 'active' | 'paused' | 'completed' | 'error'
export type AdObjective = 'awareness' | 'traffic' | 'leads' | 'conversions'

export interface UserProfile {
  id: string
  email: string
  full_name: string
  avatar_url?: string
  plan: Plan
  organization_id?: string
  onboarding_complete: boolean
  created_at: string
}

export interface Client {
  id: string
  organization_id: string
  name: string
  website?: string
  industry: string
  description?: string
  monthly_budget: number
  target_audience?: string
  status: 'active' | 'inactive'
  created_at: string
}

export interface AdCampaign {
  id: string
  client_id: string
  platform: Platform
  name: string
  objective: AdObjective
  status: CampaignStatus
  daily_budget: number
  total_budget: number
  start_date: string
  end_date?: string
  platform_campaign_id?: string
  performance_data?: CampaignPerformance
  created_at: string
}

export interface CampaignPerformance {
  impressions: number
  clicks: number
  spend: number
  conversions: number
  ctr: number
  cpc: number
  roas: number
}

export interface AdCreative {
  id: string
  campaign_id?: string
  client_id: string
  platform: Platform
  headline: string
  primary_text: string
  description?: string
  cta: string
  asset_url?: string
  ai_confidence_score: number
  variant_label: string
  status: 'draft' | 'approved' | 'active' | 'rejected'
  created_at: string
}

export interface RedditLead {
  id: string
  client_id: string
  keyword: string
  reddit_post_url: string
  reddit_post_title: string
  context_snippet: string
  subreddit: string
  author: string
  score: number
  intent_score: number
  ai_reply_draft?: string
  status: 'new' | 'replied' | 'dismissed'
  found_at: string
}

export interface StrategyPlan {
  id: string
  client_id: string
  title: string
  summary: string
  total_budget: number
  timeline_weeks: number
  kpis: StrategyKPI[]
  weekly_plan: WeeklyPlan[]
  projected_outcome: string
  created_at: string
}

export interface StrategyKPI {
  metric: string
  target: string
  timeframe: string
}

export interface WeeklyPlan {
  week: number
  phase: string
  primary_action: string
  actions: string[]
  budget: number
  success_metrics: string
  platforms: Platform[]
}
