-- =============================================================================
-- MUSICAL — 0002_functions_triggers.sql
-- Helper functions, the booking_stats view, and triggers.
-- =============================================================================

begin;

-- -----------------------------------------------------------------------------
-- set_updated_at — generic trigger function that bumps updated_at.
-- -----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- increment_counter — bump a numeric column by an amount (default 1).
-- Used for view counts, booking counts, and similar activity counters.
-- -----------------------------------------------------------------------------
create or replace function public.increment_counter(
  table_name text,
  id uuid,
  column_name text,
  amount integer default 1
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  execute format('update %I set %I = %I + $1 where id = $2', table_name, column_name, column_name)
    using amount, id;
end;
$$;

-- -----------------------------------------------------------------------------
-- handle_new_user — called by the on_auth_user_created trigger.
-- Because MUSICAL has no visitor accounts, every signed-up user is an admin.
-- -----------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''), 'admin')
  on conflict (id) do nothing;

  insert into public.admins (id, email, name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- -----------------------------------------------------------------------------
-- get_trending_celebrities — top performers by popularity & engagement.
-- -----------------------------------------------------------------------------
create or replace function public.get_trending_celebrities(limit_count integer default 8)
returns table (
  id uuid,
  name text,
  slug text,
  category_id uuid,
  tagline text,
  country text,
  popularity integer,
  booking_count integer,
  followers_count bigint,
  price_per_event numeric,
  currency text,
  cover_image_url text,
  profile_image_url text,
  is_available boolean,
  is_featured boolean,
  is_trending boolean,
  view_count bigint
)
language sql
stable
set search_path = public
as $$
  select
    c.id, c.name, c.slug, c.category_id, c.tagline, c.country,
    c.popularity, c.booking_count, c.followers_count, c.price_per_event,
    c.currency, c.cover_image_url, c.profile_image_url, c.is_available,
    c.is_featured, c.is_trending, c.view_count
  from public.celebrities c
  where c.is_active = true
  order by c.popularity desc, c.view_count desc, c.booking_count desc
  limit limit_count;
$$;

-- -----------------------------------------------------------------------------
-- get_dashboard_stats — aggregated figures for the admin dashboard.
-- -----------------------------------------------------------------------------
create or replace function public.get_dashboard_stats()
returns jsonb
language sql
stable
set search_path = public
as $$
  select jsonb_build_object(
    'totals', jsonb_build_object(
      'bookings', (select count(*) from public.bookings),
      'donations', (select count(*) from public.donations),
      'fan_card_orders', (select count(*) from public.fan_card_orders),
      'celebrity_count', (select count(*) from public.celebrities where is_active),
      'newsletter_subscribers', (select count(*) from public.newsletter_subscribers),
      'messages', (select count(*) from public.contact_messages)
    ),
    'revenue', jsonb_build_object(
      'bookings_est', coalesce((select sum(coalesce(budget, 0)) from public.bookings where status in ('approved', 'completed')), 0),
      'donations', coalesce((select sum(amount) from public.donations where status = 'approved'), 0),
      'fan_cards', coalesce((select sum(fc.price) from public.fan_card_orders o join public.fan_cards fc on fc.id = o.fan_card_id where o.status = 'active'), 0)
    ),
    'booking_by_status', (
      select coalesce(jsonb_agg(jsonb_build_object('status', status, 'count', cnt) order by cnt desc), '[]'::jsonb)
      from (select status, count(*) cnt from public.bookings group by status) s
    ),
    'recent_bookings', (
      select coalesce(jsonb_agg(jsonb_build_object('id', id, 'booking_number', booking_number, 'full_name', full_name, 'event_type', event_type, 'status', status, 'created_at', created_at) order by created_at desc), '[]'::jsonb)
      from (select id, booking_number, full_name, event_type, status, created_at from public.bookings order by created_at desc limit 10) r
    )
  );
$$;

-- -----------------------------------------------------------------------------
-- booking_stats view
-- -----------------------------------------------------------------------------
create or replace view public.booking_stats as
  select
    status,
    count(*) as count,
    count(*) filter (where status in ('approved', 'completed')) as total
  from public.bookings
  group by status;

-- -----------------------------------------------------------------------------
-- Triggers
-- -----------------------------------------------------------------------------
create trigger set_updated_at
  before update on public.admins
  for each row execute procedure public.set_updated_at();

create trigger set_updated_at
  before update on public.profiles
  for each row execute procedure public.set_updated_at();

create trigger set_updated_at
  before update on public.categories
  for each row execute procedure public.set_updated_at();

create trigger set_updated_at
  before update on public.celebrities
  for each row execute procedure public.set_updated_at();

create trigger set_updated_at
  before update on public.bookings
  for each row execute procedure public.set_updated_at();

create trigger set_updated_at
  before update on public.donations
  for each row execute procedure public.set_updated_at();

create trigger set_updated_at
  before update on public.fan_cards
  for each row execute procedure public.set_updated_at();

create trigger set_updated_at
  before update on public.fan_card_orders
  for each row execute procedure public.set_updated_at();

create trigger set_updated_at
  before update on public.crypto_wallets
  for each row execute procedure public.set_updated_at();

create trigger set_updated_at
  before update on public.bank_accounts
  for each row execute procedure public.set_updated_at();

create trigger set_updated_at
  before update on public.payment_methods
  for each row execute procedure public.set_updated_at();

create trigger set_updated_at
  before update on public.payment_proofs
  for each row execute procedure public.set_updated_at();

create trigger set_updated_at
  before update on public.gallery_images
  for each row execute procedure public.set_updated_at();

create trigger set_updated_at
  before update on public.videos
  for each row execute procedure public.set_updated_at();

create trigger set_updated_at
  before update on public.events
  for each row execute procedure public.set_updated_at();

create trigger set_updated_at
  before update on public.news
  for each row execute procedure public.set_updated_at();

create trigger set_updated_at
  before update on public.homepage_sections
  for each row execute procedure public.set_updated_at();

create trigger set_updated_at
  before update on public.site_settings
  for each row execute procedure public.set_updated_at();

create trigger set_updated_at
  before update on public.seo_settings
  for each row execute procedure public.set_updated_at();

-- Append a booking_history row whenever a booking's status changes.
create or replace function public.log_booking_status_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'UPDATE' and old.status is distinct from new.status then
    insert into public.booking_history (booking_id, status, note, changed_by)
    values (new.id, new.status, 'Status changed from ' || old.status || ' to ' || new.status, coalesce(auth.uid()::text, 'system'));
  end if;
  return new;
end;
$$;

create trigger log_booking_status_change
  after insert or update on public.bookings
  for each row execute procedure public.log_booking_status_change();

-- Record an activity log entry whenever key submissions arrive.
create or replace function public.log_activity()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.activity_logs (entity, entity_id, action, description)
  values (tg_table_name, new.id::text, tg_op, null);
  return new;
end;
$$;

create trigger log_bookings_activity
  after insert on public.bookings
  for each row execute procedure public.log_activity();

create trigger log_donations_activity
  after insert on public.donations
  for each row execute procedure public.log_activity();

create trigger log_fan_card_orders_activity
  after insert on public.fan_card_orders
  for each row execute procedure public.log_activity();

create trigger log_contact_messages_activity
  after insert on public.contact_messages
  for each row execute procedure public.log_activity();

create trigger log_newsletter_activity
  after insert on public.newsletter_subscribers
  for each row execute procedure public.log_activity();

commit;
