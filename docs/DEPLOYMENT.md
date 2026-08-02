# Deployment Guide

Production deployment: **Vercel** (frontend) + **Supabase** (backend).

## 1. Deploy the frontend to Vercel

1. Push this repo to GitHub/GitLab.
2. In Vercel → **Add New Project** → import the repo.
3. Vercel auto-detects Vite (`framework = "vite"` in `vercel.json`).
4. Add environment variables:
   - `VITE_SUPABASE_URL` — `https://YOUR_PROJECT.supabase.co`
   - `VITE_SUPABASE_ANON_KEY` — anon (public) key
   - `VITE_SITE_URL` — `https://your-domain.com`
5. Deploy.

`vercel.json` provides the SPA rewrite (all non-asset routes → `index.html`),
immutable caching for `/assets/*`, and security headers.

## 2. Deploy the backend to Supabase

```bash
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase db push                        # apply 0001–0005 migrations
supabase functions deploy <each function>
supabase secrets set RESEND_API_KEY=... MAIL_FROM=... MAIL_FROM_DOMAIN=... PUBLIC_SITE_URL=https://your-domain.com
```

See `docs/SETUP.md` for the full list of Edge Functions to deploy.

## 3. Storage buckets

Confirm buckets (`gallery`, `media`, `avatars`, `proofs`) exist after
`db push`. Re-run the SQL from `supabase/migrations/0004_storage.sql` via the
SQL Editor if anything is missing.

## 4. Admin accounts

The platform is **admin-only**. Two options:

- **Self-signup**: leave Auth signup enabled; the `handle_new_user` trigger
  adds new users to `public.admins`. Disable signup afterward if you want to
  control access manually.
- **Manual**: create users via the Supabase Auth dashboard and insert their
  `auth.users.id` into `public.admins` yourself.

Disable **public signup** from Supabase Dashboard → Authentication → Providers
once your team is created, if desired.

## 5. Domain & HTTPS

- Point your domain at Vercel and add it in Project Settings → Domains.
- Update `VITE_SITE_URL` and re-deploy.
- Add your domain to Supabase Auth → URL Configuration:
  - Site URL: `https://your-domain.com`
  - Redirect URLs: `https://your-domain.com/**`

## 6. SEO & sitemap

- `public/robots.txt` — static, point the `Sitemap:` line at your live URL.
- `public/sitemap.xml` — static fallback. For a live, DB-driven sitemap, call
  the `sitemap` Edge Function (`/functions/v1/sitemap`) and point your sitemap
  there, or proxy it with a Vercel rewrite.
- SEO titles/descriptions are managed per entity in `/admin/seo`.

## 7. Post-deploy checklist

- [ ] `/` loads; title shows `MUSICAL — Luxury Celebrity Booking Platform`.
- [ ] `/admin/login` works; dashboard renders charts.
- [ ] A test booking stores in `public.bookings`.
- [ ] A test contact message stores in `public.contact_messages`.
- [ ] `GET https://your-project.supabase.co/functions/v1/health` returns `ok`.
- [ ] Email arrives for test booking / contact reply (if Resend configured).
