-- =============================================================================
-- MUSICAL — 0003_rls.sql
-- Row Level Security.
--
-- Model:
--   * The public website reads content with the anon role (public catalog).
--   * Only administrators authenticate. There are NO visitor accounts.
--   * Anonymous visitors may INSERT submissions (bookings, donations, fan card
--     orders, proofs, newsletter signups, contact messages) but can never
--     read or modify existing rows.
--   * Authenticated users are admins: full CRUD everywhere.
-- =============================================================================

begin;

-- -----------------------------------------------------------------------------
-- Helper: is the current user a verified admin?
-- -----------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins a
    where a.id = auth.uid() and a.is_active = true
  );
$$;

revoke execute on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- Enable RLS everywhere.
alter table public.admins              enable row level security;
alter table public.profiles            enable row level security;
alter table public.categories          enable row level security;
alter table public.celebrities         enable row level security;
alter table public.bookings            enable row level security;
alter table public.booking_history     enable row level security;
alter table public.donations           enable row level security;
alter table public.fan_cards           enable row level security;
alter table public.fan_card_orders     enable row level security;
alter table public.crypto_wallets      enable row level security;
alter table public.bank_accounts       enable row level security;
alter table public.payment_methods     enable row level security;
alter table public.payment_proofs      enable row level security;
alter table public.gallery_images      enable row level security;
alter table public.videos              enable row level security;
alter table public.events              enable row level security;
alter table public.event_categories    enable row level security;
alter table public.news                enable row level security;
alter table public.news_categories     enable row level security;
alter table public.homepage_sections   enable row level security;
alter table public.testimonials        enable row level security;
alter table public.faqs                enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.contact_messages    enable row level security;
alter table public.sponsors            enable row level security;
alter table public.partners            enable row level security;
alter table public.site_settings       enable row level security;
alter table public.seo_settings        enable row level security;
alter table public.audit_logs          enable row level security;
alter table public.activity_logs       enable row level security;
alter table public.media_assets        enable row level security;

-- -----------------------------------------------------------------------------
-- Admin-only tables: admins, profiles, booking_history, audit_logs,
-- activity_logs, media_assets.
-- -----------------------------------------------------------------------------
create policy "Admins can manage admins" on public.admins
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Admins can manage profiles" on public.profiles
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Admins can manage booking history" on public.booking_history
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Admins can read audit logs" on public.audit_logs
  for select to authenticated using (public.is_admin());

create policy "Admins can insert audit logs" on public.audit_logs
  for insert to authenticated with check (true);

create policy "Admins can read activity logs" on public.activity_logs
  for select to authenticated using (public.is_admin());

create policy "Admins can insert activity logs" on public.activity_logs
  for insert to authenticated with check (true);

create policy "Admins can manage media" on public.media_assets
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- -----------------------------------------------------------------------------
-- Public catalog (anon may read): categories, celebrities, fan_cards,
-- gallery_images, videos, events, event_categories, news, news_categories,
-- homepage_sections, testimonials, faqs, sponsors, partners, payment_methods,
-- crypto_wallets, bank_accounts, site_settings, seo_settings.
-- Admins may fully manage all of them.
-- -----------------------------------------------------------------------------

create policy "Public read categories" on public.categories for select to anon using (true);
create policy "Admin write categories" on public.categories for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public read celebrities" on public.celebrities for select to anon using (true);
create policy "Admin write celebrities" on public.celebrities for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public read fan cards" on public.fan_cards for select to anon using (true);
create policy "Admin write fan cards" on public.fan_cards for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public read gallery" on public.gallery_images for select to anon using (true);
create policy "Admin write gallery" on public.gallery_images for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public read videos" on public.videos for select to anon using (true);
create policy "Admin write videos" on public.videos for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public read events" on public.events for select to anon using (true);
create policy "Admin write events" on public.events for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public read event categories" on public.event_categories for select to anon using (true);
create policy "Admin write event categories" on public.event_categories for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public read news" on public.news for select to anon using (true);
create policy "Admin write news" on public.news for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public read news categories" on public.news_categories for select to anon using (true);
create policy "Admin write news categories" on public.news_categories for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public read homepage sections" on public.homepage_sections for select to anon using (true);
create policy "Admin write homepage sections" on public.homepage_sections for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public read testimonials" on public.testimonials for select to anon using (true);
create policy "Admin write testimonials" on public.testimonials for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public read faqs" on public.faqs for select to anon using (true);
create policy "Admin write faqs" on public.faqs for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public read sponsors" on public.sponsors for select to anon using (true);
create policy "Admin write sponsors" on public.sponsors for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public read partners" on public.partners for select to anon using (true);
create policy "Admin write partners" on public.partners for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public read payment methods" on public.payment_methods for select to anon using (true);
create policy "Admin write payment methods" on public.payment_methods for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public read crypto wallets" on public.crypto_wallets for select to anon using (true);
create policy "Admin write crypto wallets" on public.crypto_wallets for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public read bank accounts" on public.bank_accounts for select to anon using (true);
create policy "Admin write bank accounts" on public.bank_accounts for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public read site settings" on public.site_settings for select to anon using (true);
create policy "Admin write site settings" on public.site_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public read seo settings" on public.seo_settings for select to anon using (true);
create policy "Admin write seo settings" on public.seo_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- -----------------------------------------------------------------------------
-- Submission tables: anonymous visitors may INSERT only. Only admins may
-- read, update, or delete submissions.
-- -----------------------------------------------------------------------------

-- bookings
create policy "Visitors can submit bookings" on public.bookings for insert to anon with check (true);
create policy "Admins can manage bookings" on public.bookings for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- donations
create policy "Visitors can submit donations" on public.donations for insert to anon with check (true);
create policy "Admins can manage donations" on public.donations for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- fan_card_orders
create policy "Visitors can submit fan card orders" on public.fan_card_orders for insert to anon with check (true);
create policy "Admins can manage fan card orders" on public.fan_card_orders for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- payment_proofs
create policy "Visitors can submit payment proofs" on public.payment_proofs for insert to anon with check (true);
create policy "Admins can manage payment proofs" on public.payment_proofs for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- newsletter_subscribers
create policy "Visitors can subscribe" on public.newsletter_subscribers for insert to anon with check (true);
create policy "Admins can manage subscribers" on public.newsletter_subscribers for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- contact_messages
create policy "Visitors can send messages" on public.contact_messages for insert to anon with check (true);
create policy "Admins can manage messages" on public.contact_messages for all to authenticated using (public.is_admin()) with check (public.is_admin());

commit;
