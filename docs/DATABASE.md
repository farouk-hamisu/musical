# Database Guide

Schema source of truth: `src/types/database.ts` (TypeScript types) and
`supabase/migrations/` (SQL). Keep both in sync when adding columns.

## Migrations

| File | Contents |
| --- | --- |
| `0001_initial_schema.sql` | 11 enums + 33 tables |
| `0002_functions_triggers.sql` | Functions, triggers, view |
| `0003_rls.sql` | `is_admin()` helper + row-level security policies |
| `0004_storage.sql` | Storage buckets + policies |
| `0005_indexes.sql` | Performance indexes |

## Tables

**Catalog (public read, admin write):**
`categories`, `celebrities`, `fan_cards`, `gallery_images`, `videos`,
`event_categories`, `events`, `news_categories`, `news`, `testimonials`,
`faqs`, `sponsors`, `partners`, `payment_methods`, `crypto_wallets`,
`bank_accounts`, `homepage_sections`

**Submissions (anon INSERT only):**
`bookings`, `donations`, `fan_card_orders`, `payment_proofs`,
`newsletter_subscribers`, `contact_messages`

**Admin-only:**
`admins`, `profiles`, `booking_history`, `audit_logs`, `activity_logs`,
`media_assets`

**Enums (11):** `booking_status`, `booking_source`, `donation_status`,
`fan_card_status`, `fan_card_tier`, `payment_method_type`, `proof_status`,
`event_status`, `news_status`, `message_status`, `contact_subject`

## Key relationships

```
admins                     (public admin identities)
categories 1──N celebrities
celebrities 1──N bookings / donations / fan_card_orders
events        ──N bookings     (bookings.event_id nullable)
payment_methods 1──N bookings  (bookings.payment_method_id)
fan_cards     1──N fan_card_orders
fan_card_orders 1──1 payment_proofs (nullable)
```

## Row-Level Security model

- `is_admin()` checks the authenticated user's JWT role against `public.admins`.
- **Catalog tables** — `SELECT` for everyone (`anon`/`authenticated`), full
  CRUD for admins only.
- **Submission tables** — `INSERT` for anon (public forms), plus admin CRUD
  and status management. Anon clients never SELECT these, so data is not
  exposed.
- **Admin tables** (`admins`, `profiles`, `booking_history`, `audit_logs`,
  `activity_logs`, `media_assets`) — admins only.
- **Storage** — public buckets are world-readable; uploads to `proofs` are
  restricted to admins (or via signed URLs from `generate-upload-url`).

## Functions & triggers

| Object | Purpose |
| --- | --- |
| `set_updated_at()` | Keeps `updated_at` fresh on every table |
| `handle_new_user()` | On auth signup: inserts into `profiles` **and** `admins` |
| `increment_counter(table, col)` | Atomic counters (donations, views) |
| `get_trending_celebrities()` | Top celebrities by bookings count |
| `get_dashboard_stats()` | Aggregate numbers + charts for admin dashboard |
| `booking_stats` (view) | Booking totals by status |
| `log_booking_status_change()` | Writes `booking_history` on status updates |
| `log_activity()` | Writes `activity_logs` on insert/update/delete |

## Seeding

`supabase/seed.sql` mirrors `src/lib/demo.ts` using deterministic UUIDs
(`00000000-0000-4000-8000-000000000xxx`): 11 categories, 12 celebrities,
6 events, 6 news articles, 5 fan cards, 12 gallery images, 6 videos,
4 testimonials, 6 FAQs, 6 sponsors, 6 partners, 4 payment methods, 6 crypto
wallets, 1 bank account, 3 homepage sections, 9 site settings, 8 SEO settings.

Apply locally with `supabase db reset`, or remotely via the SQL Editor.
