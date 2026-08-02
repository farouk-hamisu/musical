# MUSICAL — Luxury Celebrity Booking Platform

MUSICAL is a complete, production-ready celebrity booking platform. A cinematic,
luxury website for visitors **and** a full admin CMS for the team — powered by
**React 19, TypeScript, Vite, Tailwind CSS, and Supabase**, deployed on Vercel.

There are **no visitor accounts**. Only administrators authenticate; the public
website is a read-only, no-signup experience.

---

## Highlights

- **Public site** — luxury editorial design (Playfair Display + Manrope,
  gold-on-dark `#D4AF37` / ivory `#FAF8F4`), 20+ pages.
- **Admin dashboard** — auth, analytics (Recharts), and CRUD for every entity:
  celebrities, categories, bookings, donations, fan cards, payments, news,
  gallery, videos, events, testimonials, FAQs, messages, sponsors, partners,
  subscribers, settings, SEO, media library, and logs.
- **Commerce flows** — bookings, donations (bank + crypto), fan card purchases
  with digital QR membership cards, and payment-proof uploads.
- **Supabase backend** — DB (33 tables, 11 enums), RLS, storage buckets,
  views, functions, triggers, and 18 Edge Functions.
- **Demo fallback** — run the entire app with zero configuration using bundled
  demo data, so previews work before Supabase is connected.

---

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:5173. Without a `.env` file the site runs on bundled demo
data and the admin uses a localStorage store.

**Admin demo login:** `admin@musical.com` / `admin123`

### Connect Supabase (optional)

1. Copy `.env.example` to `.env.local` and fill in:

   ```env
   VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR-ANON-KEY
   VITE_SITE_URL=http://localhost:5173
   ```

2. Apply migrations and seed:

   ```bash
   supabase link --project-ref YOUR-PROJECT
   supabase db push
   # or locally:
   supabase start
   supabase db reset
   ```

3. Create your first admin. Because only admins exist, sign up via the Supabase
   auth (or the Supabase dashboard) and the `handle_new_user` trigger promotes
   the user into `public.admins`.

---

## Scripts

| Command             | Description                              |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Vite dev server                          |
| `npm run build`     | Type-check + production build            |
| `npm run preview`   | Preview the production build             |
| `npm run typecheck` | TypeScript project-wide type-check       |
| `npm run lint`      | ESLint                                   |

---

## Documentation

| Document                       | Contents                                            |
| ------------------------------ | --------------------------------------------------- |
| [`docs/SETUP.md`](docs/SETUP.md)         | Full local + Supabase setup walkthrough   |
| [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) | Vercel + Supabase production deployment   |
| [`docs/DATABASE.md`](docs/DATABASE.md)   | Schema, RLS model, functions, storage     |
| [`docs/API.md`](docs/API.md)             | Frontend data layer, hooks, admin bridge  |
| [`docs/EDGE_FUNCTIONS.md`](docs/EDGE_FUNCTIONS.md) | All 18 Edge Functions           |
| [`docs/CHECKLIST.md`](docs/CHECKLIST.md) | Pre-launch review checklist               |

---

## Tech stack

- **React 19** · TypeScript · Vite 6 · Tailwind CSS 3.4
- **@tanstack/react-query** · react-router-dom 7 · framer-motion 12
- **react-hook-form + zod** · embla-carousel · recharts
- **@supabase/supabase-js** (auth, DB, storage, realtime-ready)
- **react-helmet-async** for SEO · qrcode.react · react-dropzone

## License

Proprietary. All celebrity names and imagery in seed data are fictional.
