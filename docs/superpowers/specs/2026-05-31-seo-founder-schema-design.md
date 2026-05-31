# SEO — Founder entity & schema sharpening

**Date:** 2026-05-31
**Author:** Brainstormed with Claude Code
**Status:** Design — awaiting user review before implementation planning

## Goal

Improve on-page SEO so that the four target queries — **"Dreamlytix"**, **"lytix"**, **"Supratim Das"**, **"supimione"** — can resolve to dreamlytix.com as a high-relevance result. The site is already strong for "Dreamlytix" / "lytix" (multiple JSON-LD schemas, keywords, brand mentions); the gaps are person-entity queries. This spec closes those gaps.

## Non-goals (out of scope for this round)

- Visible page changes (no founder byline, no `/about/founder` route, no UI edits) — this is Tier 1 (schema-only) per user choice.
- Off-page SEO work — Google Search Console verification, GitHub README, LinkedIn employer field, X/Instagram bios. All listed below as user actions; none can be done from the codebase.
- New sitemap entries — no new URLs are added.
- New dependencies in `package.json`.
- Edits to robots.ts, sitemap.ts, next.config.ts, or any component file (Hero, Header, Footer, Implementation, Solutions, SchoolProduct, Services, Portfolio, TechStack, FAQ, Contact, MotionProvider, WhatsAppButton, AnimatedBackground).

## Files touched

- **Edited:** `src/app/layout.tsx` — metadata, organizationSchema, new personSchema constant, render the new schema in `<head>`. **No other file is touched.**

## Specific edits in `src/app/layout.tsx`

### Edit 1 — `metadata.keywords` (append entries)

Append these strings to the existing `keywords` array (preserve all current entries):

```
"Supratim Das"
"supimione"
"lytix"
"Supratim Das software engineer"
"Supratim Das founder"
"Dreamlytix founder"
"Supratim Das Dreamlytix"
```

### Edit 2 — `metadata.authors` (replace)

```ts
authors: [
  { name: "Supratim Das", url: siteUrl },
  { name: "Dreamlytix", url: siteUrl },
],
```

### Edit 3 — `metadata.creator` (replace)

```ts
creator: "Supratim Das",
```

### Edit 4 — `metadata.twitter.creator` and `metadata.twitter.site` (replace both)

```ts
twitter: {
  // ... unchanged other fields ...
  creator: "@supimione",
  site: "@supimione",
},
```

(Only the `creator` and `site` fields inside the existing `twitter` block change. All other fields — `card`, `title`, `description`, `images` — are unchanged.)

### Edit 5 — `organizationSchema.sameAs` (replace all 4 URLs)

```ts
sameAs: [
  "https://github.com/supimione",
  "https://www.linkedin.com/in/supimione",
  "https://x.com/supimione",
  "https://www.instagram.com/supimione",
],
```

(Order chosen to lead with the most-likely-to-exist developer profile. The four URLs replace the existing dreamlytix-handle URLs verbatim.)

### Edit 6 — `organizationSchema.founder` (replace)

```ts
founder: {
  "@id": `${siteUrl}/#supratim-das`,
},
```

(Replaces the existing `{ "@type": "Person", name: "Dreamlytix Team" }`. The `@id` reference links to the new Person schema below — Google's structured-data parser uses this to connect entities across JSON-LD blocks.)

### Edit 7 — NEW `personSchema` constant

Add this new top-level constant immediately after the existing `localBusinessSchema` constant:

```ts
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#supratim-das`,
  name: "Supratim Das",
  alternateName: ["supimione", "Supratim"],
  url: siteUrl,
  jobTitle: "Founder & CEO",
  worksFor: {
    "@id": `${siteUrl}/#organization`,
  },
  description:
    "Founder of Dreamlytix. Software engineer with 8+ years of experience building web, mobile, and SaaS products.",
  knowsAbout: [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Mobile App Development",
    "SaaS Development",
    "AI Automation",
    "School Management Software",
    "Custom Software Development",
  ],
  sameAs: [
    "https://github.com/supimione",
    "https://www.linkedin.com/in/supimione",
    "https://x.com/supimione",
    "https://www.instagram.com/supimione",
  ],
};
```

### Edit 8 — Render `personSchema` in `RootLayout` `<head>`

Inside the existing `<head>` JSX, alongside the other `<script type="application/ld+json">` tags, add:

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
/>
```

Place it immediately after the existing `softwareAppSchema` `<script>` tag in `RootLayout`'s `<head>` (order does not affect SEO, but adjacency keeps related entities together).

## What this delivers per target query

| Query | Mechanism | Strength |
|---|---|---|
| **Dreamlytix** | Already strong — preserved; minor lift from real `founder` Person link | Strong (unchanged) |
| **lytix** | Partial-match on "Dreamlytix" + new `"lytix"` keyword | Strong (unchanged) |
| **Supratim Das** | Person schema (`name`), `metadata.authors`, `metadata.creator`, `worksFor` link to Dreamlytix, 4 sameAs profiles, `knowsAbout` topics, existing Hero image `alt` text | Moderate→Strong (depends on off-page handshake) |
| **supimione** | `alternateName`, `twitter.creator`, `twitter.site`, 4 sameAs URLs all anchored on the handle | Moderate→Strong (depends on off-page handshake) |

## Off-page work the user must do (out of scope for this codebase)

For the schema assertions to translate into actual search ranking, search engines need bidirectional confirmation. The user is responsible for these:

1. **Google Search Console:** Verify ownership of `https://dreamlytix.com` (via DNS TXT or meta tag), then submit `https://dreamlytix.com/sitemap.xml`.
2. **GitHub `github.com/supimione`:** Profile bio mentions "Founder of Dreamlytix", profile README links to https://dreamlytix.com, website field set to https://dreamlytix.com. Confirm the profile exists.
3. **LinkedIn `linkedin.com/in/supimione`:** Current position = "Founder, Dreamlytix"; profile website field = https://dreamlytix.com. Confirm the URL slug `/in/supimione` exists (LinkedIn slug may differ from handle).
4. **X / Twitter `x.com/supimione`:** Bio mentions Dreamlytix; profile website field = https://dreamlytix.com. Confirm the handle exists.
5. **Instagram `instagram.com/supimione`:** Bio mentions Dreamlytix; bio link = https://dreamlytix.com. Confirm the handle exists.
6. **Confirm all 4 supimione profiles actually exist before deploying.** An invalid sameAs URL (404) hurts schema credibility more than a missing one helps. If any handle does not exist or uses a different slug, update this spec before implementation.

## Acceptance criteria

1. `src/app/layout.tsx` is the only file modified by the implementation.
2. The exported `metadata` object includes "Supratim Das", "supimione", "lytix", "Supratim Das software engineer", "Supratim Das founder", "Dreamlytix founder", "Supratim Das Dreamlytix" in its `keywords` array (in addition to all current entries).
3. `metadata.authors` lists Supratim Das first, then Dreamlytix.
4. `metadata.creator` is "Supratim Das".
5. `metadata.twitter.creator` and `metadata.twitter.site` are both `"@supimione"`.
6. `organizationSchema.sameAs` lists the four supimione URLs verbatim, in the order specified.
7. `organizationSchema.founder` is `{ "@id": ${siteUrl}/#supratim-das }` (no `@type` / `name` fields — the @id is the reference).
8. A new `personSchema` constant exists with the exact shape specified in Edit 7.
9. The `personSchema` is serialized into a `<script type="application/ld+json">` tag inside `RootLayout`'s `<head>`.
10. `npm run lint` passes.
11. `npx next build` passes.
12. `curl http://localhost:3000` returns HTML containing the substrings `"Supratim Das"`, `"supimione"`, `"https://github.com/supimione"`, and `${siteUrl}/#supratim-das`.
13. No other file in the repo is touched (verified by `git diff --name-only` showing only `src/app/layout.tsx`).

## Risks

- **Phantom sameAs URLs.** If any of the four `supimione` profiles doesn't exist or uses a different slug, search engines may discount the entire sameAs block. Mitigation: user verifies all four URLs return 200 before pushing.
- **Twitter handle drift.** `@supimione` may not exist on X/Twitter. If verifying it returns a profile-not-found page, drop `twitter.creator`, `twitter.site`, and the `x.com/supimione` sameAs entry from this spec before implementation.
- **No visible founder mention.** Tier 1 was the chosen scope; for stronger person-entity ranking, Tier 2 (visible byline) would be needed in a future round.
