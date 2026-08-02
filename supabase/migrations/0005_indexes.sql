-- =============================================================================
-- MUSICAL — 0005_indexes.sql
-- Performance indexes for the most common public and admin queries.
-- =============================================================================

begin;

-- celebrities
create index if not exists celebrities_slug_idx on public.celebrities (slug);
create index if not exists celebrities_category_id_idx on public.celebrities (category_id);
create index if not exists celebrities_active_idx on public.celebrities (is_active, is_featured);
create index if not exists celebrities_trending_idx on public.celebrities (is_active, is_trending);

-- categories
create index if not exists categories_slug_idx on public.categories (slug);

-- bookings
create index if not exists bookings_booking_number_idx on public.bookings (booking_number);
create index if not exists bookings_status_idx on public.bookings (status);
create index if not exists bookings_created_at_idx on public.bookings (created_at desc);

-- donations
create index if not exists donations_donation_number_idx on public.donations (donation_number);
create index if not exists donations_status_idx on public.donations (status);
create index if not exists donations_created_at_idx on public.donations (created_at desc);

-- fan cards
create index if not exists fan_card_orders_order_number_idx on public.fan_card_orders (order_number);
create index if not exists fan_card_orders_status_idx on public.fan_card_orders (status);
create index if not exists fan_card_orders_fan_card_id_idx on public.fan_card_orders (fan_card_id);

-- events
create index if not exists events_slug_idx on public.events (slug);
create index if not exists events_starts_at_idx on public.events (starts_at);
create index if not exists events_category_id_idx on public.events (category_id);

-- news
create index if not exists news_slug_idx on public.news (slug);
create index if not exists news_status_published_idx on public.news (status, published_at desc);
create index if not exists news_category_id_idx on public.news (category_id);

-- gallery / videos
create index if not exists gallery_celebrity_id_idx on public.gallery_images (celebrity_id);
create index if not exists videos_celebrity_id_idx on public.videos (celebrity_id);

-- misc lookups
create index if not exists contact_messages_status_idx on public.contact_messages (status);
create index if not exists newsletter_subscribers_email_idx on public.newsletter_subscribers (email);

-- subscriptions / entities
create index if not exists media_assets_folder_idx on public.media_assets (folder);

commit;
