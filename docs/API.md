# API Guide

There is no Node/Express backend. All data flows through **Supabase** directly
from the browser, with a **demo/localStorage fallback** so the app works with
zero configuration.

## Environment

`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (see `.env.example`). When both
are set, `src/lib/supabase.ts` exports `supabase` and
`isSupabaseConfigured === true`; otherwise every data hook falls back to demo
content.

## Public data layer — `src/hooks/useContent.ts`

React Query hooks, one per entity. Each auto-switches between Supabase and
`src/lib/demo.ts`:

| Hook | Returns |
| --- | --- |
| `useCategories` | active categories |
| `useCelebrities({ category, search, limit, trending, featured })` | filtered celebrity list |
| `useCelebrity(slug)` | single celebrity + related |
| `useFanCards` | fan card tiers |
| `useGallery` / `useVideos` | gallery images / videos |
| `useEvents` / `useEventCategories` | events + categories |
| `useNews` / `useNewsArticle(slug)` / `useNewsCategories` | news |
| `useTestimonials` / `useFaqs` / `useSponsors` / `usePartners` | content blocks |
| `usePaymentMethods` / `useCryptoWallets` / `useBankAccounts` | donation targets |
| `useHomepageSections` | home sections |
| `useBookings(limit)` | recent public bookings (feeds) |

## Public submissions

Forms post directly to Supabase tables (`bookings`, `donations`,
`fan_card_orders`, `newsletter_subscribers`, `contact_messages`). RLS allows
**anon INSERT only**; rows are never publicly SELECT-able. Where a unique code
is needed (booking number, order number, card number), the frontend calls the
corresponding Edge Function first, then inserts.

`payment_proofs` are uploaded to the private `proofs` bucket via a signed URL
obtained from the `generate-upload-url` Edge Function.

## Admin data layer — `src/admin/lib/api.ts`

`adminApi` provides generic CRUD:

- `adminApi.list(table, options)` / `adminApi.get(table, id)`
- `adminApi.create(table, values)` / `adminApi.update(table, id, values)`
- `adminApi.remove(table, id)`
- plus `adminApi.signIn` / `adminApi.signOut` (see `src/admin/lib/auth.ts`)

When Supabase is configured, operations run against Supabase under the
authenticated admin session (RLS-enforced). Otherwise they hit a
localStorage store seeded from `DEMO` (`src/lib/demo.ts`).

Higher-level helpers:

- `useCrud(table)` (`src/admin/lib/useCrud.ts`) — list/create/update/delete +
  invalidation for a table.
- `useDashboardStats()` (`src/admin/lib/stats.ts`) — dashboard charts/totals,
  backed by `get_dashboard_stats()` in Supabase mode.
- `useAdminAuth()` — session + login/logout guard for routes.

## Edge Functions (client call pattern)

```
POST {SUPABASE_URL}/functions/v1/<name>
```

Functions are documented in `docs/EDGE_FUNCTIONS.md`. Anon-reachable ones are
`search`, `sitemap`, `health`, and the submission generators; admin-sensitive
ones expect an authenticated JWT (`verify_jwt` per `supabase/config.toml`).

## Utilities — `src/lib/utils.ts`

`formatCurrency`, `formatDate`, `truncate`, `slugify`, `isValidEmail`,
`uid`, `toCSV`/`downloadFile` (admin CSV exports), `cn` (class merge), and
count/number formatters.

## SEO — `src/lib/seo.tsx`

`<SEO title description image path />` (react-helmet-async) sets title,
meta description, canonical, and Open Graph tags per page. `getSiteUrl()`
uses `VITE_SITE_URL` for canonical links.
