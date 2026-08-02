# Edge Functions Guide

18 Deno Edge Functions live in `supabase/functions/`. Shared code in
`_shared/`:

- `_shared/cors.ts` — `corsHeaders`, `json`, `error`, `handleOptions`,
  `createClient(req, { admin })`, `requireAdmin(req)`.
- `_shared/resend.ts` — `sendMail({ to, subject, html })` via Resend (uses
  `RESEND_API_KEY`, `MAIL_FROM`, `MAIL_FROM_DOMAIN`; warns + skips if unset),
  `shell(title, bodyHtml)`, `escapeHtml`.

JWT verification (`verify_jwt`) is set per-function in `supabase/config.toml`.
Deploy matching settings (e.g. `supabase functions deploy search
--no-verify-jwt`).

## Reference generators

| Function | Method | Body | Returns |
| --- | --- | --- | --- |
| `generate-booking-number` | POST | – | `{ booking_number }` `BK-YYYY-NNNNN` (unique, retry loop) |
| `generate-order-number` | POST | – | `{ order_number }` `FC-YYYY-NNNNN` |
| `generate-donation-number` | POST | – | `{ donation_number }` `DN-YYYY-NNNNN` |
| `generate-card-number` | POST | – | `{ card_number }` unique 16-digit fan card number |
| `generate-upload-url` | POST | `{ bucket, path, content_type, max_size }` | `{ signed_url, token, path, max_size }` |

## Transactional email

| Function | Method | Body | Sends |
| --- | --- | --- | --- |
| `send-booking-confirmation` | POST | `{ booking_id }` | booking confirmation to client |
| `send-contact-reply` | POST | `{ message_id, reply }` | admin reply to a contact message |
| `newsletter-welcome` | POST | `{ subscriber_id }` | welcome to newsletter subscriber |
| `donation-receipt` | POST | `{ donation_id }` | donation receipt to donor |
| `fan-card-activated` | POST | `{ order_id }` | fan card welcome + QR to buyer |
| `notify-admins` | POST | `{ entity, entity_id, summary }` | notification to all active admins |
| `send-test-email` | POST | `{ to }` | test message |

## Admin / operations

| Function | Method | Body | Behavior |
| --- | --- | --- | --- |
| `validate-payment-proof` | POST | `{ proof_id, status, notes? }` | sets proof status; promotes linked booking → `approved`, donation → `approved`, fan card order → `active` |
| `admin-activity` | POST | `{ action, entity, entity_id?, details?, ip_address? }` | writes an `audit_logs` row |
| `expire-fan-cards` | POST | – | bulk-expires active fan cards past `expires_at` (cron-friendly, `verify_jwt = false`) |

## Public endpoints

| Function | Method | Query | Returns |
| --- | --- | --- | --- |
| `search` | GET | `q`, `limit` | `{ celebrities, news, events }` full-text results |
| `sitemap` | GET | – | XML sitemap from live DB (`PUBLIC_SITE_URL`) |
| `health` | GET | – | `{ service, status, region, time }` |

## Environment secrets

```
RESEND_API_KEY        Resend API key
MAIL_FROM             e.g. "MUSICAL <no-reply@domain.com>"
MAIL_FROM_DOMAIN      verified sending domain
PUBLIC_SITE_URL       base URL for sitemap/canonical links
```
