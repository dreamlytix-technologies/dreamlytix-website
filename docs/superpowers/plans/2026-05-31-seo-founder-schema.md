# SEO Founder Schema — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply 8 surgical edits to `src/app/layout.tsx` that add founder/person entity schema and expand keywords so that searches for "Dreamlytix", "lytix", "Supratim Das", and "supimione" all resolve to dreamlytix.com.

**Architecture:** Single-file change. All edits target `src/app/layout.tsx` (metadata, `organizationSchema`, new `personSchema` constant, render the new JSON-LD `<script>` in `RootLayout`'s `<head>`). No new dependencies. No new components. No other file is touched.

**Tech Stack:** Next.js 16 App Router · React 19 · TypeScript 5 (strict) · schema.org JSON-LD vocabulary. The site uses no unit-test runner; verification gates are `npm run lint` + `npx next build` + a `curl` substring check.

**Spec reference:** `docs/superpowers/specs/2026-05-31-seo-founder-schema-design.md` — single source of truth.

**Working directory for all commands:** `/Users/supratimdas/Desktop/supimione/dreamlytix-web`.

---

## Important context for the implementer

1. **`src/app/layout.tsx` already has uncommitted pre-staged changes** when this plan runs. Those are Prettier reformatting (multi-line arrays / multi-line `<script>` tags) plus a `public/manifest.json` rename ("Dreamlytix - School Management Software" → "Dreamlytix Technologies"). They are user-authored and must NOT be reverted. Your SEO edits will layer cleanly on top of the formatted version — none of the 8 edits conflicts semantically with the formatting.

2. **Do NOT auto-commit.** The user explicitly asked that commits wait for approval. Task 2 stops and asks. Do not skip the gate.

3. **`Other pre-staged files (`CLAUDE.md`, `src/components/sections/Services/Services.tsx`) are unrelated** to this work and must remain modified-but-not-committed throughout.

---

## Task 1: Apply 8 SEO edits to `src/app/layout.tsx` and verify (no commit)

**Files:**
- Modify: `src/app/layout.tsx` (only this file)

All 8 edits below are surgical `Edit`-tool string replacements. Each `old_string` is currently present in the file verbatim — the implementer has just read line ranges 17–115 (metadata), 126–198 (organizationSchema), 525–559 (head scripts) and confirmed the strings match.

- [ ] **Step 1 — Confirm the file's current state matches the snapshot below.**

Run:
```bash
sed -n '61,62p;88,96p;172,181p;547,552p' src/app/layout.tsx
```

Expected output:
```
  authors: [{ name: "Dreamlytix", url: siteUrl }],
  creator: "Dreamlytix",
  twitter: {
    card: "summary_large_image",
    title: "Dreamlytix - Website, Admin Panel & App Development India",
    description:
      "Custom websites, admin panels & mobile apps for businesses and institutions. Trusted by 150+ clients. You Dream, We Build.",
    images: ["/images/og-image.png"],
    creator: "@dreamlytix",
    site: "@dreamlytix",
  },
  sameAs: [
    "https://twitter.com/dreamlytix",
    "https://www.linkedin.com/company/dreamlytix",
    "https://www.instagram.com/dreamlytix",
    "https://github.com/dreamlytix",
  ],
  founder: {
    "@type": "Person",
    name: "Dreamlytix Team",
  },
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(softwareAppSchema),
          }}
        />
```

If the output diverges (other than blank lines), STOP and re-read the affected ranges; the file may have been further reformatted. Update the `old_string` values in the subsequent steps to match the actual current content before applying edits.

- [ ] **Step 2 — Edit 1: Append 7 entries to `metadata.keywords`.**

Use the `Edit` tool with these arguments (the closing `"startup software development"` line is unique in the file, so this anchors the insertion):

```
old_string:    "startup software development",
  ],
new_string:    "startup software development",
    "Supratim Das",
    "supimione",
    "lytix",
    "Supratim Das software engineer",
    "Supratim Das founder",
    "Dreamlytix founder",
    "Supratim Das Dreamlytix",
  ],
```

(Note the 4-space indentation; matches the existing array entries.)

- [ ] **Step 3 — Edit 2: Replace `metadata.authors`.**

```
old_string:  authors: [{ name: "Dreamlytix", url: siteUrl }],
new_string:  authors: [
    { name: "Supratim Das", url: siteUrl },
    { name: "Dreamlytix", url: siteUrl },
  ],
```

- [ ] **Step 4 — Edit 3: Replace `metadata.creator`.**

```
old_string:  creator: "Dreamlytix",
new_string:  creator: "Supratim Das",
```

- [ ] **Step 5 — Edit 4: Replace `twitter.creator` and `twitter.site` (one Edit call covers both — they're adjacent and the pair is unique in the file).**

```
old_string:    creator: "@dreamlytix",
    site: "@dreamlytix",
new_string:    creator: "@supimione",
    site: "@supimione",
```

- [ ] **Step 6 — Edit 5: Replace `organizationSchema.sameAs` URLs.**

```
old_string:  sameAs: [
    "https://twitter.com/dreamlytix",
    "https://www.linkedin.com/company/dreamlytix",
    "https://www.instagram.com/dreamlytix",
    "https://github.com/dreamlytix",
  ],
new_string:  sameAs: [
    "https://github.com/supimione",
    "https://www.linkedin.com/in/supimione",
    "https://x.com/supimione",
    "https://www.instagram.com/supimione",
  ],
```

- [ ] **Step 7 — Edit 6: Replace `organizationSchema.founder`.**

```
old_string:  founder: {
    "@type": "Person",
    name: "Dreamlytix Team",
  },
new_string:  founder: {
    "@id": `${siteUrl}/#supratim-das`,
  },
```

- [ ] **Step 8 — Edit 7: Add new `personSchema` constant immediately after `localBusinessSchema`.**

The `localBusinessSchema` constant ends at line 259 with `};\n\nconst websiteSchema = {`. Anchor the insertion on that boundary:

```
old_string:    "Business Management Software",
    "SaaS Development",
  ],
};

const websiteSchema = {
new_string:    "Business Management Software",
    "SaaS Development",
  ],
};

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

const websiteSchema = {
```

- [ ] **Step 9 — Edit 8: Render the new schema in `RootLayout`'s `<head>` immediately after the `softwareAppSchema` script.**

```
old_string:        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(softwareAppSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema),
          }}
        />
new_string:        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(softwareAppSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema),
          }}
        />
```

- [ ] **Step 10 — Run lint.**

Run:
```bash
npm run lint
```
Expected: passes with 0 errors. 4 pre-existing warnings in unrelated files (`page.tsx`/`Implementation.tsx`/`Services.tsx`/`Testimonials.tsx`) are normal. If a NEW error appears (e.g. an unused import, a typo in JSON key), fix it before proceeding.

- [ ] **Step 11 — Run a full build.**

Run:
```bash
npx next build
```
Expected: build completes successfully; the `/` route is statically generated. If the build fails (most likely cause: a syntax slip in the JSON-LD object), fix the reported error and re-run.

- [ ] **Step 12 — Dev-server smoke test for SEO substrings.**

Check if a dev server is already running on port 3000:
```bash
curl -s -o /dev/null -w "%{http_code}" http://localhost:3000
```

If the response is `200`, skip ahead. Otherwise start the dev server in the background:
```bash
npm run dev
```
…and poll until ready:
```bash
until curl -fsS -o /dev/null http://localhost:3000 2>/dev/null; do sleep 2; done; echo READY
```

Fetch the page and verify all 9 required substrings appear:
```bash
curl -s http://localhost:3000 > /tmp/dlt-seo.html
for s in 'Supratim Das' 'supimione' 'github.com/supimione' 'linkedin.com/in/supimione' 'x.com/supimione' 'instagram.com/supimione' '#supratim-das' '"@type":"Person"'; do
  c=$(grep -cF "$s" /tmp/dlt-seo.html)
  printf '  %-32s %s\n' "$s" "$([ $c -gt 0 ] && echo "FOUND ($c)" || echo MISSING)"
done
# Regex check for jobTitle "Founder & CEO" — Next.js may emit either literal '&' or the JSON escape '&'
if grep -E -q '"jobTitle":"Founder( |\\u0026)' /tmp/dlt-seo.html; then
  printf '  %-32s %s\n' '"jobTitle":"Founder ... CEO"' 'FOUND'
else
  printf '  %-32s %s\n' '"jobTitle":"Founder ... CEO"' 'MISSING'
fi
```

Expected: every substring shows `FOUND`. If any shows `MISSING`, investigate (likely a typo in the corresponding edit step) and re-apply.

Note on the last substring: Next.js's JSON-LD serializer escapes `&` as `&` inside `<script>` tag bodies (the existing `UI/UX Design & Branding` entry in `serviceSchema` confirms this). So the grep target is the 6-character `&` JSON escape, not the HTML entity `&amp;` — these single-quoted backslash sequences pass through bash to `grep -F` unchanged.

- [ ] **Step 13 — STOP. Do NOT commit. Report back.**

Report status DONE with:
- The output of Step 12's substring check
- `git diff src/app/layout.tsx | head -120` (or all of it if shorter)
- `git status --short`

Wait for the user to approve the commit in Task 2. **Under no circumstances should this task commit. The user has explicitly asked that commits wait for approval.**

---

## Task 2: User-gated commit (do not begin until user approves)

**Files:** none modified (this task only commits work from Task 1).

**Precondition:** Task 1 reported DONE with all SEO substrings FOUND. User has reviewed the diff and the live page in their browser, and explicitly approved committing.

The working tree at this point contains:
- Pre-staged changes (`M` in `git status`): `CLAUDE.md`, `public/manifest.json`, `src/app/layout.tsx` (Prettier formatting), `src/components/sections/Services/Services.tsx` — none of these are this PR's work.
- Unstaged changes from Task 1: the SEO edits on `src/app/layout.tsx`.

The user must choose one of three commit strategies before any `git` write command runs. Ask explicitly:

> "Three commit strategies — which do you want?
> 1. **SEO-only commit.** I'll stage just my SEO additions to layout.tsx via `git stash` + selective re-apply, leaving the pre-staged Prettier formatting on layout.tsx + the manifest change in your working tree for you to commit separately.
> 2. **Combined commit.** One commit that bundles the pre-staged layout.tsx formatting + the manifest rename + the SEO edits. Single message that mentions all three.
> 3. **Wait — I'll handle it myself.** No commit; you commit when ready."

- [ ] **Step 1 — Receive user's choice.**

Wait for explicit answer (1, 2, or 3). If unclear, ask again.

- [ ] **Step 2 — Execute based on choice.**

**If choice is 1 (SEO-only commit):**

```bash
# Save the Prettier formatting + manifest pre-staged work safely
git -C /Users/supratimdas/Desktop/supimione/dreamlytix-web stash push --keep-index --message "preserve pre-staged formatting before SEO commit"
# Now the working tree contains ONLY the staged stuff (formatting). Move that out of the index so we don't include it.
git -C /Users/supratimdas/Desktop/supimione/dreamlytix-web reset HEAD src/app/layout.tsx public/manifest.json CLAUDE.md src/components/sections/Services/Services.tsx
# Reapply the stash — now SEO edits are present unstaged alongside the (unstaged) formatting
git -C /Users/supratimdas/Desktop/supimione/dreamlytix-web stash pop
```

Then verify the SEO changes alone can be staged by line range. The reliable way is `git add -p src/app/layout.tsx` and accept only the SEO hunks. The implementer must walk the interactive prompts (split if needed, accept SEO hunks, skip formatting hunks). After staging:

```bash
git -C /Users/supratimdas/Desktop/supimione/dreamlytix-web diff --cached
```
Expected: shows only the SEO additions (new `personSchema`, expanded `keywords`, etc.), no Prettier whitespace.

Then:
```bash
git -C /Users/supratimdas/Desktop/supimione/dreamlytix-web commit -m "$(cat <<'EOF'
feat(seo): add Person schema + founder entity for SEO

Sharpen on-page SEO so dreamlytix.com can rank for queries Dreamlytix,
lytix, Supratim Das, supimione. Adds a Person schema (@id
#supratim-das) with alternateName "supimione" and 4 sameAs profile
URLs, links it as the Organization's founder, switches twitter handle
and authors/creator metadata to the founder, and expands keywords.
No visible page changes (Tier 1 schema-only).

Off-page work documented in
docs/superpowers/specs/2026-05-31-seo-founder-schema-design.md must
still be done for ranking to materialize (GSC verification, social
bios linking back to dreamlytix.com).

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

**If choice is 2 (combined commit):**

```bash
git -C /Users/supratimdas/Desktop/supimione/dreamlytix-web add src/app/layout.tsx public/manifest.json
# DO NOT add CLAUDE.md or Services.tsx — those remain pre-staged user work
git -C /Users/supratimdas/Desktop/supimione/dreamlytix-web commit -m "$(cat <<'EOF'
feat(seo): add Person schema + founder entity; reformat layout, rename app

Three threads in one commit:
* SEO (Tier 1, schema-only): new Person schema (@id #supratim-das)
  with alternateName "supimione" and 4 sameAs URLs; Organization.
  founder now references it; twitter handle, authors, and creator
  metadata switched to the founder; keywords expanded with
  Supratim Das / supimione / lytix variants.
* layout.tsx Prettier reformatting (multi-line arrays + multi-line
  JSON-LD <script> tags). No semantic changes.
* manifest.json app name updated to "Dreamlytix Technologies".

Off-page SEO work documented in
docs/superpowers/specs/2026-05-31-seo-founder-schema-design.md must
still be done for ranking (GSC verification, social bios).

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

**If choice is 3 (no commit):**

Do nothing. Report: "No commit performed. SEO edits remain in the working tree on `src/app/layout.tsx`. Pre-staged files (`CLAUDE.md`, `public/manifest.json`, `src/app/layout.tsx` formatting, `src/components/sections/Services/Services.tsx`) remain as they were."

- [ ] **Step 3 — Report final git state.**

After the chosen action, report:
- `git log -1 --oneline` (or "no commit" if choice 3)
- `git status --short`
- A 1-line confirmation that pre-staged work outside the chosen scope is intact

---

## Files touched by this plan

- **Edited:** `src/app/layout.tsx` (only this file gets the SEO edits)
- **Untouched (intentionally):** every other file in the repo, including the pre-staged work on `CLAUDE.md`, `public/manifest.json`, `src/components/sections/Services/Services.tsx`

## Acceptance criteria

These mirror the spec's acceptance criteria and verify the end state:

1. `src/app/layout.tsx` contains a `personSchema` constant with `@id` `https://dreamlytix.com/#supratim-das`.
2. `metadata.keywords` includes all 7 new strings ("Supratim Das", "supimione", "lytix", "Supratim Das software engineer", "Supratim Das founder", "Dreamlytix founder", "Supratim Das Dreamlytix") in addition to the existing entries.
3. `metadata.authors` lists `{ name: "Supratim Das", url: siteUrl }` first, `{ name: "Dreamlytix", url: siteUrl }` second.
4. `metadata.creator` equals `"Supratim Das"`.
5. `metadata.twitter.creator` and `metadata.twitter.site` both equal `"@supimione"`.
6. `organizationSchema.sameAs` is exactly `["https://github.com/supimione", "https://www.linkedin.com/in/supimione", "https://x.com/supimione", "https://www.instagram.com/supimione"]` in that order.
7. `organizationSchema.founder` is `{ "@id": ${siteUrl}/#supratim-das }` (no `@type` or `name`).
8. `RootLayout`'s `<head>` renders a `<script type="application/ld+json">` whose body is `JSON.stringify(personSchema)`, positioned immediately after the `softwareAppSchema` script.
9. `npm run lint` passes (0 new errors).
10. `npx next build` passes.
11. `curl http://localhost:3000` returns HTML containing all 9 substrings from Task 1 Step 12.
12. No file outside `src/app/layout.tsx` is modified by this plan.
