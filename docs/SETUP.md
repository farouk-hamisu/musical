# Setup Guide

This guide walks through running MUSICAL locally and connecting a Supabase
backend.

## 1. Prerequisites

- Node.js 20+ and npm
- Docker (for local Supabase via the CLI)
- Supabase CLI `>= 2.x` — `npm i -g supabase`
- A Supabase account (cloud) if you don't want to run it locally

## 2. Frontend setup

```bash
npm install
npm run dev
```

Open http://localhost:5173.

### Demo mode

Without any `.env.local`, the app runs fully on bundled demo data:

- Public pages read from `src/lib/demo.ts`.
- Admin CRUD uses a localStorage store seeded from the same demo content.
- Admin login: `admin@musical.com` / `admin123`

## 3. Connect Supabase

### Option A — Cloud (recommended for production)

1. Create a project at https://supabase.com/dashboard.
2. Copy `.env.example` → `.env.local`:

   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_ANON_KEY
   VITE_SITE_URL=http://localhost:5173
   ```

3. Link and push migrations + seed:

   ```bash
   supabase link --project-ref YOUR_PROJECT_REF
   supabase db push
   # seed:
   supabase db reset   # only if the DB is still empty
   ```

   To seed without wiping (if `db push` already ran), run the SQL in
   `supabase/seed.sql` via the SQL Editor instead.

4. Deploy Edge Functions:

   ```bash
   supabase functions deploy generate-booking-number
   supabase functions deploy generate-order-number
   supabase functions deploy generate-donation-number
   supabase functions deploy generate-card-number
   supabase functions deploy generate-upload-url
   supabase functions deploy send-booking-confirmation
   supabase functions deploy send-contact-reply
   supabase functions deploy newsletter-welcome
   supabase functions deploy donation-receipt
   supabase functions deploy fan-card-activated
   supabase functions deploy validate-payment-proof
   supabase functions deploy notify-admins
   supabase functions deploy expire-fan-cards
   supabase functions deploy search
   supabase functions deploy sitemap
   supabase functions deploy health
   supabase functions deploy send-test-email
   supabase functions deploy admin-activity
   ```

   (JWT verification is configured in `supabase/config.toml`; deploy with
   `--no-verify-jwt` only for the functions that require anon access — see
   `config.toml`, where `verify_jwt = false` is already set for `search`,
   `sitemap`, `health`, and `expire-fan-cards`.)

5. Create your first admin. Sign up through your app's Auth UI or the Supabase
   dashboard. The `handle_new_user` trigger automatically adds the user to
   `public.admins`. Then sign in at `/admin/login`.

### Option B — Local Supabase (Docker)

```bash
supabase start
supabase db reset   # applies migrations + seed
```

- Studio: http://localhost:54323
- Inbucket (email testing): http://localhost:54324
- Local anon key and URL are printed by `supabase start` — put them in
  `.env.local` as `http://localhost:54321` / anon key.

## 4. Storage buckets

Created by `0004_storage.sql`:

| Bucket   | Public | Use                              |
| -------- | ------ | -------------------------------- |
| `gallery`| yes    | Gallery images                   |
| `media`  | yes    | Generic uploads (media library)  |
| `avatars`| yes    | Celebrity / admin avatars        |
| `proofs` | no     | Payment proof uploads (private)  |

## 5. Email (Edge Functions)

Edge functions send email through Resend. Set these secrets:

```bash
supabase secrets set RESEND_API_KEY=re_xxx
supabase secrets set MAIL_FROM="MUSICAL <no-reply@yourdomain.com>"
supabase secrets set MAIL_FROM_DOMAIN=yourdomain.com
supabase secrets set PUBLIC_SITE_URL=https://your-domain.com
```

Without `RESEND_API_KEY` the functions log a warning and skip sending —
nothing breaks.

## 6. Verification

```bash
npm run typecheck
npm run build
npm run preview          # smoke-test the production build
```

In the running app: browse the public site, sign in to `/admin`, create a
celebrity, and confirm it appears.
