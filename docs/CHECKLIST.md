# Pre-Launch Checklist

Use this before shipping to production.

## Code quality

- [ ] `npm run typecheck` passes
- [ ] `npm run lint` passes
- [ ] `npm run build` succeeds with no warnings
- [ ] No console errors in `npm run preview` (check `/`, `/admin/login`, and a
      content page)

## Supabase

- [ ] All 5 migrations applied (`0001`–`0005`)
- [ ] `seed.sql` applied (or live content loaded)
- [ ] 4 storage buckets exist: `gallery`, `media`, `avatars`, `proofs`
- [ ] RLS enabled on all tables; anon can **only** insert into submission
      tables and read catalog — verify in the SQL Editor with
      `SELECT * FROM bookings` as `anon` (must fail / return nothing)
- [ ] Auth signup policy decided (self-signup vs manual admin creation)
- [ ] First admin account created and able to log in at `/admin/login`

## Edge Functions

- [ ] All 18 functions deployed
- [ ] `health` returns `{ status: "ok" }`
- [ ] `search`, `sitemap` reachable without JWT; others reject anon (unless
      intended)
- [ ] Resend secrets set; test email received via `send-test-email`
- [ ] Booking flow produces a `BK-...` number and confirmation email

## Frontend / infra

- [ ] `VITE_SITE_URL` points at the live domain; canonical URLs correct
- [ ] `public/robots.txt` `Sitemap:` line points at the live sitemap
- [ ] `vercel.json` rewrite/caching/headers applied
- [ ] Domains configured in Vercel + Supabase Auth (Site URL, redirect URLs)
- [ ] HTTPS enforced; no mixed content

## Content

- [ ] SEO title + description set for every page type (Admin → SEO)
- [ ] OG images present for key entities
- [ ] Terms / Privacy / Cookies pages content reviewed
- [ ] Payment details current (bank accounts, crypto wallets, methods)
- [ ] Fan card tiers, events, news, gallery verified on public site

## Monitoring

- [ ] Supabase alerts configured (usage, auth)
- [ ] Backup schedule (e.g. daily) enabled in Supabase
- [ ] Uptime check on `/` and `/functions/v1/health`
