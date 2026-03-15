-- ============================================
-- VANTIX DATABASE SCHEMA
-- ============================================

-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- ============================================
-- PROFILES (extends Supabase auth.users)
-- ============================================
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  full_name text,
  avatar_url text,
  plan text not null default 'free'
    check (plan in ('free','starter','growth','agency','enterprise')),
  organization_id uuid,
  onboarding_complete boolean not null default false,
  stripe_customer_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================
-- ORGANIZATIONS (agency workspaces)
-- ============================================
create table public.organizations (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  owner_id uuid references public.profiles not null,
  plan text not null default 'free'
    check (plan in ('free','starter','growth','agency','enterprise')),
  stripe_customer_id text,
  stripe_subscription_id text,
  white_label_domain text,
  brand_color text default '#6C3DE1',
  brand_logo_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================
-- CLIENTS (businesses being marketed)
-- ============================================
create table public.clients (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid references public.organizations not null,
  name text not null,
  website text,
  industry text,
  description text,
  monthly_budget numeric default 0,
  target_audience text,
  status text not null default 'active'
    check (status in ('active','inactive')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================
-- PLATFORM CREDENTIALS (OAuth tokens)
-- ============================================
create table public.platform_credentials (
  id uuid primary key default uuid_generate_v4(),
  client_id uuid references public.clients not null,
  platform text not null
    check (platform in ('meta','google_ads','reddit','reddit_ads','tiktok','linkedin','google_business')),
  access_token text,
  refresh_token text,
  account_id text,
  account_name text,
  token_expires_at timestamptz,
  is_connected boolean not null default false,
  scopes jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================
-- REDDIT POSTS
-- ============================================
create table public.reddit_posts (
  id uuid primary key default uuid_generate_v4(),
  client_id uuid references public.clients not null,
  subreddit text not null,
  title text not null,
  body text,
  post_type text not null default 'text'
    check (post_type in ('text','link','image')),
  status text not null default 'draft'
    check (status in ('draft','scheduled','posted','failed')),
  reddit_post_id text,
  upvotes integer default 0,
  comments integer default 0,
  scheduled_at timestamptz,
  posted_at timestamptz,
  created_at timestamptz not null default now()
);

-- ============================================
-- REDDIT LEADS
-- ============================================
create table public.reddit_leads (
  id uuid primary key default uuid_generate_v4(),
  client_id uuid references public.clients not null,
  keyword text not null,
  reddit_post_url text not null,
  reddit_post_title text not null,
  context_snippet text,
  subreddit text not null,
  author text,
  score integer default 0,
  intent_score integer default 0
    check (intent_score >= 0 and intent_score <= 100),
  ai_reply_draft text,
  status text not null default 'new'
    check (status in ('new','replied','dismissed')),
  found_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- ============================================
-- AD CAMPAIGNS
-- ============================================
create table public.ad_campaigns (
  id uuid primary key default uuid_generate_v4(),
  client_id uuid references public.clients not null,
  platform text not null
    check (platform in ('meta','google','reddit_ads','tiktok','linkedin')),
  name text not null,
  objective text not null
    check (objective in ('awareness','traffic','leads','conversions')),
  status text not null default 'draft'
    check (status in ('draft','active','paused','completed','error')),
  daily_budget numeric not null default 0,
  total_budget numeric not null default 0,
  currency text not null default 'USD',
  start_date date,
  end_date date,
  platform_campaign_id text,
  performance_data jsonb default '{
    "impressions": 0,
    "clicks": 0,
    "spend": 0,
    "conversions": 0,
    "ctr": 0,
    "cpc": 0,
    "roas": 0
  }'::jsonb,
  error_message text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================
-- AD CREATIVES
-- ============================================
create table public.ad_creatives (
  id uuid primary key default uuid_generate_v4(),
  campaign_id uuid references public.ad_campaigns,
  client_id uuid references public.clients not null,
  platform text not null
    check (platform in ('meta','google','reddit_ads','tiktok','linkedin')),
  headline text not null,
  primary_text text not null,
  description text,
  cta text not null,
  asset_url text,
  thumbnail_url text,
  ai_confidence_score integer default 0
    check (ai_confidence_score >= 0 and ai_confidence_score <= 100),
  variant_label text,
  status text not null default 'draft'
    check (status in ('draft','approved','active','rejected')),
  performance_data jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================
-- GOOGLE BUSINESS PROFILES
-- ============================================
create table public.google_business_profiles (
  id uuid primary key default uuid_generate_v4(),
  client_id uuid references public.clients not null,
  business_name text not null,
  category text,
  description text,
  phone text,
  website text,
  address jsonb,
  hours jsonb,
  google_location_id text,
  verification_status text default 'unverified'
    check (verification_status in ('unverified','pending','verified')),
  is_published boolean default false,
  insights jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================
-- STRATEGY PLANS
-- ============================================
create table public.strategy_plans (
  id uuid primary key default uuid_generate_v4(),
  client_id uuid references public.clients not null,
  title text not null,
  summary text,
  total_budget numeric default 0,
  timeline_weeks integer default 12,
  kpis jsonb default '[]'::jsonb,
  weekly_plan jsonb default '[]'::jsonb,
  projected_outcome text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================
-- UPDATED_AT TRIGGER
-- ============================================
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger handle_updated_at before update on public.profiles
  for each row execute procedure public.handle_updated_at();
create trigger handle_updated_at before update on public.organizations
  for each row execute procedure public.handle_updated_at();
create trigger handle_updated_at before update on public.clients
  for each row execute procedure public.handle_updated_at();
create trigger handle_updated_at before update on public.platform_credentials
  for each row execute procedure public.handle_updated_at();
create trigger handle_updated_at before update on public.ad_campaigns
  for each row execute procedure public.handle_updated_at();
create trigger handle_updated_at before update on public.ad_creatives
  for each row execute procedure public.handle_updated_at();
create trigger handle_updated_at before update on public.google_business_profiles
  for each row execute procedure public.handle_updated_at();
create trigger handle_updated_at before update on public.strategy_plans
  for each row execute procedure public.handle_updated_at();

-- ============================================
-- AUTO-CREATE PROFILE ON SIGNUP
-- ============================================
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================
-- INDEXES
-- ============================================
create index idx_clients_organization_id on public.clients(organization_id);
create index idx_reddit_leads_client_id on public.reddit_leads(client_id);
create index idx_reddit_leads_status on public.reddit_leads(status);
create index idx_ad_campaigns_client_id on public.ad_campaigns(client_id);
create index idx_ad_campaigns_status on public.ad_campaigns(status);
create index idx_ad_creatives_client_id on public.ad_creatives(client_id);
create index idx_ad_creatives_campaign_id on public.ad_creatives(campaign_id);
create index idx_platform_credentials_client_id on public.platform_credentials(client_id);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================
alter table public.profiles enable row level security;
alter table public.organizations enable row level security;
alter table public.clients enable row level security;
alter table public.platform_credentials enable row level security;
alter table public.reddit_posts enable row level security;
alter table public.reddit_leads enable row level security;
alter table public.ad_campaigns enable row level security;
alter table public.ad_creatives enable row level security;
alter table public.google_business_profiles enable row level security;
alter table public.strategy_plans enable row level security;

create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

create policy "Owners can manage their organization"
  on public.organizations for all using (auth.uid() = owner_id);

create policy "Users can manage their clients"
  on public.clients for all using (
    organization_id in (
      select id from public.organizations where owner_id = auth.uid()
    )
  );

create policy "Users can manage their platform credentials"
  on public.platform_credentials for all using (
    client_id in (
      select id from public.clients where organization_id in (
        select id from public.organizations where owner_id = auth.uid()
      )
    )
  );

create policy "Users can manage their reddit posts"
  on public.reddit_posts for all using (
    client_id in (
      select id from public.clients where organization_id in (
        select id from public.organizations where owner_id = auth.uid()
      )
    )
  );

create policy "Users can manage their reddit leads"
  on public.reddit_leads for all using (
    client_id in (
      select id from public.clients where organization_id in (
        select id from public.organizations where owner_id = auth.uid()
      )
    )
  );

create policy "Users can manage their campaigns"
  on public.ad_campaigns for all using (
    client_id in (
      select id from public.clients where organization_id in (
        select id from public.organizations where owner_id = auth.uid()
      )
    )
  );

create policy "Users can manage their creatives"
  on public.ad_creatives for all using (
    client_id in (
      select id from public.clients where organization_id in (
        select id from public.organizations where owner_id = auth.uid()
      )
    )
  );

create policy "Users can manage their GBP"
  on public.google_business_profiles for all using (
    client_id in (
      select id from public.clients where organization_id in (
        select id from public.organizations where owner_id = auth.uid()
      )
    )
  );

create policy "Users can manage their strategies"
  on public.strategy_plans for all using (
    client_id in (
      select id from public.clients where organization_id in (
        select id from public.organizations where owner_id = auth.uid()
      )
    )
  );