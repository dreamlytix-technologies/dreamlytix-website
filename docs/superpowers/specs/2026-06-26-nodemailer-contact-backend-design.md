# Nodemailer Contact Backend — Design

**Date:** 2026-06-26
**Status:** Approved

## Goal

Send contact-form enquiries by email through a server-side nodemailer route using
a configurable (custom/company) SMTP host, replacing the current client-side
Web3Forms integration. Restores the server flow removed in commit `4f72dbe`,
generalized so SMTP host/port/credentials come from environment variables.

## Scope

- Server API route that validates input, rate-limits, and sends mail via SMTP.
- Rewire the contact form to POST to that route.
- Update CSP and `.env.example`.

Out of scope (YAGNI): email queue, CAPTCHA, attachments, provider-specific SDKs.

## Components

### 1. API route — `src/app/api/contact/route.ts` (POST)

Re-create the previously removed route with these changes from the original:

- **Transport from env** (no hardcoded Gmail host):
  - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`
  - `SMTP_FROM` — the envelope/from address
  - `CONTACT_TO` — destination inbox, default `info@dreamlytix.com`
  - `secure` derived from port: `true` when port is `465`, else `false`.
- **Retained from the original implementation:**
  - Server-side validation (`name` ≤ 100, valid email ≤ 254, phone regex ≤ 20,
    message ≤ 5000, all required).
  - In-memory rate limiter keyed on `x-forwarded-for` first IP: 5 requests /
    15 min, returns 429 when exceeded.
  - HTML escaping of all user-supplied values before interpolation into the
    email template.
  - `replyTo` set to the submitter's email so replies go to them.
  - Responses: `{ success: true }` on send; `{ error }` with 400 (validation),
    429 (rate limit), or 500 (send failure / generic).
- Credentials are server-only (no `NEXT_PUBLIC_` prefix).

### 2. Contact form — `src/components/sections/Contact/Contact.tsx`

- Replace the Web3Forms `fetch` with a POST to `/api/contact` carrying
  `{ name, email, phone, message }` as JSON.
- Read `data.success` to set `submitted`; otherwise `error`.
- Remove the `WEB3FORMS_ENDPOINT` / `WEB3FORMS_ACCESS_KEY` constants.
- Leave all UI, client-side validation, and status states
  (`idle`/`submitting`/`submitted`/`error`) unchanged.

### 3. CSP — `next.config.ts`

- Remove `https://api.web3forms.com` from `connect-src`; same-origin `'self'`
  already covers the new request.

### 4. Env — `.env.example`

- Replace `NEXT_PUBLIC_WEB3FORMS_KEY` with documented SMTP vars:
  `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `CONTACT_TO`.

### 5. Dependencies — `package.json`

- Add `nodemailer@^8.0.1` and `@types/nodemailer@^7.0.11` (matching the
  versions present before removal).

## Data Flow

1. User submits form → client validation passes → POST `/api/contact`.
2. Route rate-limits by IP, validates, escapes input, builds HTML email.
3. nodemailer sends via configured SMTP to `CONTACT_TO`, `replyTo` = submitter.
4. `{ success: true }` → form shows "Message sent!"; any error → error state with
   `mailto:info@dreamlytix.com` fallback.

## Error Handling

| Condition          | Status | Form behavior                     |
|--------------------|--------|-----------------------------------|
| Invalid input      | 400    | `error` state (mailto fallback)   |
| Rate limit hit     | 429    | `error` state                     |
| SMTP/send failure  | 500    | `error` state                     |

Errors are logged server-side; client sees a generic message only.

## Testing

- `npm run lint` and `npx next build` pass.
- Manual: with a valid `.env.local`, submitting the form delivers an email to
  `CONTACT_TO`; the 6th submission within 15 minutes returns 429.
