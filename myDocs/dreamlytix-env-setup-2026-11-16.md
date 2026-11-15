# dreamlytix.com: Local `.env` for the contact form

**Date:** 2026-11-16

## What was done

- Created `.env` in the project root, based on `.env.example`:
  - `NEXT_PUBLIC_WEB3FORMS_KEY`: the Web3Forms access key provided by the user. The value isn't repeated here.
  - `VITE_GA_MEASUREMENT_ID`: left blank.
- `.env` is git-ignored (`.gitignore` line 35: `.env*`), so it won't be committed.

## Where it's used

- `src/components/sections/Contact/Contact.tsx` reads `process.env.NEXT_PUBLIC_WEB3FORMS_KEY` and posts to `https://api.web3forms.com/submit`.
- `src/app/layout.tsx` reads `process.env.VITE_GA_MEASUREMENT_ID`.

## Notes

- Next.js reads `.env` only at startup, so restart `npm run dev` for the key to take effect.
- **Production:** set `NEXT_PUBLIC_WEB3FORMS_KEY` in the hosting provider's environment variables, then rebuild. `NEXT_PUBLIC_*` values are baked in at build time.
## Deployment to Railway (live-projects → production)

- This note is committed as `65d323b` on branch `docs/env-setup-notes` and pushed. `main` is untouched.
- Created a new service, `dreamlytix.com`, from GitHub `dreamlytix-technologies/dreamlytix.com`, branch `main`. Pushes to `main` redeploy automatically.
- First deploy built from `main` @ `39bde30`, and the site is live at https://dreamlytixcom-production.up.railway.app (port 8080). The home page renders.
- **Still to do:**
  - Add `NEXT_PUBLIC_WEB3FORMS_KEY` in Railway → dreamlytix.com → Variables, then redeploy. Until then, the live contact form has no key.
  - The custom domain `dreamlytix.com` isn't added. Railway reported the plan's custom-domain limit was reached when novacoat's domains were added.
  - Console shows `/_vercel/insights/script.js` 404 because Vercel Analytics doesn't work outside Vercel.

## Custom domain (Hostinger → Railway)

- In Railway → dreamlytix.com → Networking, I added custom domains `dreamlytix.com` and `www.dreamlytix.com` (port 8080). After this, Railway shows "custom domain limit for your plan" as reached.
- `dreamlytix.com` is registered at Hostinger, but its nameservers are `ns1/ns2.vercel-dns.com`. That's the same situation novacoat had. The live site still resolves to Vercel. Email MX, SPF and DKIM point to Hostinger.

Records Railway wants:

| Type | Name | Value |
|---|---|---|
| CNAME/ALIAS | `@` | `qhwihaak.up.railway.app` |
| TXT | `_railway-verify` | `railway-verify=52216fd2…e374` |
| CNAME | `www` | `83k99a6l.up.railway.app` |
| TXT | `_railway-verify.www` | `railway-verify=c7092452…8534` |

Hostinger zone (inactive until nameservers switch):
- **Added:** TXT `_railway-verify` and TXT `_railway-verify.www` (TTL 300).
- **Done after approval:**
  - Deleted `A @ 2.57.91.91`.
  - Changed `CNAME www` to `83k99a6l.up.railway.app`.
  - Added `ALIAS @ qhwihaak.up.railway.app` (TTL 300).
  - Switched the nameservers to Hostinger (`ns1/ns2.dns-parking.com`).
- **Verified:**
  - `ns1.dns-parking.com` returns `dreamlytix.com` → `153.52.255.24`. That's the same IP as `qhwihaak.up.railway.app`.
  - `www` → `83k99a6l.up.railway.app`.
  - Both TXT values are correct, and MX → Hostinger.
  - Google DNS (8.8.8.8) already reports the new nameservers.
- **Pending:** HTTPS on `dreamlytix.com` wasn't answering yet. Railway issues the certificate after its DNS check passes, usually within minutes to a few hours.
- Email records (MX, SPF, DMARC, DKIM, autodiscover/autoconfig) are already in the Hostinger zone and match live DNS.

## Other notes

- **Existing issue, not changed:** `layout.tsx` always loads the gtag script, even when the GA ID is blank. This gives a request to `gtag/js?id=` with an empty ID.
