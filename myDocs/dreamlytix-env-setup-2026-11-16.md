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
- **Existing issue, not changed:** `layout.tsx` always loads the gtag script, even when the GA ID is blank. This gives a request to `gtag/js?id=` with an empty ID.
