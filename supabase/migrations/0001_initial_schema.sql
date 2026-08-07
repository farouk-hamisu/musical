-- =============================================================================
-- MUSICAL — 0001_initial_schema.sql
-- Enums, tables and foreign keys. Matches src/types/database.ts.
-- =============================================================================

begin;

-- -----------------------------------------------------------------------------
-- Enums
-- -----------------------------------------------------------------------------
create type public.booking_status as enum ('pending', 'approved', 'rejected', 'completed', 'cancelled');
create type public.donation_status as enum ('pending', 'approved', 'rejected');
create type public.fan_card_tier as enum ('silver', 'gold', 'platinum', 'diamond', 'vip_elite');
create type public.fan_card_order_status as enum ('pending', 'active', 'expired', 'cancelled');
create type public.network_type as enum ('bitcoin', 'ethereum', 'usdt', 'usdc', 'bnb', 'solana');
create type public.payment_method_type as enum ('bank', 'crypto', 'card', 'mobile_money');
create type public.proof_status as enum ('pending', 'verified', 'rejected');
create type public.video_type as enum ('interview', 'music_video', 'behind_the_scenes', 'trailer', 'performance');
create type public.news_status as enum ('draft', 'published', 'archived');
create type public.message_status as enum ('new', 'read', 'replied', 'archived');
create type public.media_type as enum ('image', 'video', 'document');

-- -----------------------------------------------------------------------------
-- Tables
-- -----------------------------------------------------------------------------

create table public.admins (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  name text not null,
  role text not null default 'admin',
  avatar_url text,
  is_active boolean not null default true,
  last_login_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  role text not null default 'member',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  image_url text,
  icon text,
  color text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.celebrities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  category_id uuid references public.categories(id) on delete set null,
  tagline text,
  biography text,
  country text,
  city text,
  languages text[] not null default '{}',
  genres text[] not null default '{}',
  price_per_event numeric not null default 0,
  currency text not null default 'USD',
  is_available boolean not null default true,
  popularity integer not null default 0,
  booking_count integer not null default 0,
  followers_count bigint not null default 0,
  cover_image_url text,
  profile_image_url text,
  gallery text[] not null default '{}',
  social_media jsonb not null default '{}',
  management text,
  awards text[] not null default '{}',
  achievements text[] not null default '{}',
  career_timeline jsonb not null default '[]',
  meta_title text,
  meta_description text,
  is_featured boolean not null default false,
  is_trending boolean not null default false,
  is_active boolean not null default true,
  view_count bigint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  booking_number text not null unique,
  celebrity_id uuid references public.celebrities(id) on delete set null,
  full_name text not null,
  email text not null,
  phone text not null,
  country text,
  city text,
  event_type text not null,
  event_date timestamptz,
  venue text,
  budget numeric,
  currency text not null default 'USD',
  notes text,
  preferred_contact_method text,
  attachment_url text,
  status public.booking_status not null default 'pending',
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.booking_history (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  status public.booking_status not null,
  note text,
  changed_by text,
  created_at timestamptz not null default now()
);

create table public.payment_methods (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  type public.payment_method_type not null,
  description text,
  instructions text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.donations (
  id uuid primary key default gen_random_uuid(),
  donation_number text not null unique,
  celebrity_id uuid references public.celebrities(id) on delete set null,
  donor_name text,
  email text not null,
  amount numeric not null,
  currency text not null default 'USD',
  message text,
  is_anonymous boolean not null default false,
  payment_method_id uuid references public.payment_methods(id) on delete set null,
  payment_proof_url text,
  status public.donation_status not null default 'pending',
  transaction_ref text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.fan_cards (
  id uuid primary key default gen_random_uuid(),
  tier public.fan_card_tier not null,
  name text not null,
  price numeric not null,
  currency text not null default 'USD',
  duration_months integer not null default 12,
  benefits jsonb not null default '[]',
  badge_color text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.fan_card_orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  fan_card_id uuid not null references public.fan_cards(id),
  full_name text not null,
  email text not null,
  phone text,
  card_number text not null,
  qr_code_url text,
  card_url text,
  status public.fan_card_order_status not null default 'pending',
  purchased_at timestamptz not null default now(),
  expires_at timestamptz not null,
  payment_method_id uuid references public.payment_methods(id) on delete set null,
  payment_proof_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.crypto_wallets (
  id uuid primary key default gen_random_uuid(),
  network public.network_type not null,
  network_label text not null,
  address text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.bank_accounts (
  id uuid primary key default gen_random_uuid(),
  bank_name text not null,
  account_name text not null,
  account_number text not null,
  swift_code text,
  country text,
  currency text not null default 'USD',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.payment_proofs (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid references public.bookings(id) on delete set null,
  donation_id uuid references public.donations(id) on delete set null,
  fan_card_order_id uuid references public.fan_card_orders(id) on delete set null,
  uploader_name text,
  email text,
  file_url text not null,
  mime_type text,
  file_size bigint,
  status public.proof_status not null default 'pending',
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  title text,
  image_url text not null,
  alt_text text,
  tags text[] not null default '{}',
  folder text,
  width integer,
  height integer,
  category_id uuid references public.categories(id) on delete set null,
  celebrity_id uuid references public.celebrities(id) on delete set null,
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.videos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  video_url text not null,
  thumbnail_url text,
  video_type public.video_type not null default 'performance',
  celebrity_id uuid references public.celebrities(id) on delete set null,
  duration_seconds integer,
  views bigint not null default 0,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.event_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  category_id uuid references public.event_categories(id) on delete set null,
  image_url text,
  venue text,
  location text,
  city text,
  country text,
  starts_at timestamptz not null,
  ends_at timestamptz,
  ticket_price numeric,
  currency text not null default 'USD',
  is_featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.news_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table public.news (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text,
  cover_image_url text,
  category_id uuid references public.news_categories(id) on delete set null,
  author text,
  published_at timestamptz,
  status public.news_status not null default 'draft',
  tags text[] not null default '{}',
  meta_title text,
  meta_description text,
  is_featured boolean not null default false,
  view_count bigint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.homepage_sections (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  title text,
  subtitle text,
  description text,
  button_label text,
  button_link text,
  image_url text,
  video_url text,
  content jsonb not null default '{}',
  order_index integer not null default 0,
  is_visible boolean not null default true,
  settings jsonb not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  client_role text,
  company text,
  quote text not null,
  avatar_url text,
  rating integer not null default 5,
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  category text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  name text,
  subscribed_at timestamptz not null default now(),
  is_active boolean not null default true
);

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  status public.message_status not null default 'new',
  created_at timestamptz not null default now()
);

create table public.sponsors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  logo_url text,
  website_url text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.partners (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  logo_url text,
  website_url text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.site_settings (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  value jsonb not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.seo_settings (
  id uuid primary key default gen_random_uuid(),
  page_path text not null unique,
  title text,
  description text,
  keywords text[] not null default '{}',
  og_image_url text,
  canonical_url text,
  is_noindex boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references public.admins(id) on delete set null,
  action text not null,
  entity text not null,
  entity_id text,
  details jsonb not null default '{}',
  ip_address text,
  created_at timestamptz not null default now()
);

create table public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  entity text not null,
  entity_id text,
  action text not null,
  description text,
  created_at timestamptz not null default now()
);

create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  type public.media_type not null default 'image',
  url text not null,
  bucket text not null,
  folder text,
  tags text[] not null default '{}',
  alt_text text,
  file_size bigint,
  mime_type text,
  width integer,
  height integer,
  created_by uuid references public.admins(id) on delete set null,
  created_at timestamptz not null default now()
);

commit;
