# Dreamlytix School product section + Solutions section — design

**Date:** 2026-05-30
**Author:** Brainstormed with Claude Code
**Status:** Design — awaiting user review before implementation planning

## Goal

Add two new sections to the Dreamlytix marketing site that, together, reposition the company as a product-led services firm with a flagship SaaS:

1. **Dreamlytix School** — a flagship-product spotlight for the school management SaaS that schools can buy today.
2. **Solutions** — five high-level service categories (School Management SaaS, Custom SaaS Development, Enterprise Web Applications, Mobile App Development, AI Automation & Assistants) that describe the kinds of work Dreamlytix takes on at the strategic level.

The existing three-platform **Services** section (Website / Admin Panel / Mobile App) stays untouched and continues to describe what is delivered inside a typical project. The result is a 3-layer narrative:

- **Solutions** = what kinds of work we take on (strategy)
- **Services** = what is in a typical project (deliverable bundle)
- **Dreamlytix School** = what product you can buy (flagship)

## Non-goals (out of scope for this round)

- Pricing page or pricing CTA destination
- A dedicated `/dreamlytix-school` detail route
- Live demo-booking integration (Calendly / Cal.com)
- Light-mode treatment
- Rewriting any existing section (Hero, Implementation, Services, Portfolio, TechStack, FAQ, Contact)
- New global CSS animations
- New dependencies in `package.json`
- CI / lint config changes

## Page composition

New order in `src/app/page.tsx`:

```
Hero
SchoolProduct       ← NEW · static import
Implementation
Solutions           ← NEW · static import
Services
Portfolio           dynamic, unchanged
TechStack           dynamic, unchanged
FAQ                 dynamic, unchanged
Contact             dynamic, unchanged
WhatsAppButton
```

`SchoolProduct` is above the fold and stays a static import to avoid hydration flash. `Solutions` is below the fold but matches the size/role of the existing static `Services` and `Implementation` sections — also static for narrative continuity.

## Section 1 — Dreamlytix School

Anchor: `#school-product`. Four vertical bands.

### Band A — Hero strip

- Two-column layout (desktop 7/5, mobile stacks copy-first then phone).
- **Left:**
  - Pill badge: `✦ Our Flagship Product` (glass-dark).
  - H2: _"Run your entire school from one app"_ — the word **"school"** rendered as gradient text (emerald → teal → cyan).
  - Subhead, two lines max: positions Dreamlytix School as a white-label management platform that puts attendance, exams, notices, and bus tracking in every parent's pocket, and notes it is serving institutions today.
  - CTA cluster:
    - Primary: **"Book a Demo"** — emerald → teal gradient button (honors the app's green accent).
    - Secondary: **"See Modules"** — ghost button, in-section anchor to the bento (`#school-product-modules`).
    - Both CTAs ultimately resolve to `#contact` in this round (see "CTA wiring" below).
  - Trust line, small muted text: `✓ Live & serving institutions   ✓ White-label per school   ✓ Android & iOS`.
- **Right:**
  - Phone visual: the `public/images/school-product/login.png` screenshot mounted inside a CSS-built device frame (`PhoneFrame` component) — bezel + notch + rounded corners drawn in CSS, no third-party phone-frame image asset.
  - Behind the phone: a large blurred radial glow at `emerald-500/25`.
  - Motion: gentle Y-axis float using existing `animate-float`. On scroll-in, rotates from `rotate(-6deg)` to `rotate(0)` with fade. Auto-disabled by the existing `prefers-reduced-motion` global rule.
  - Mobile: phone sized to `max-w-[280px]`, no rotation entrance.

### Band B — Bento module grid

Anchor target: `id="school-product-modules"`.

- Header strip: small `Modules` badge + h3 _"Everything a school runs on"_ + 1-line subhead noting 8 core modules.
- Asymmetric 4-column grid (desktop). Each tile has a unique gradient so the bento does not read as flat.

| Module             | Span (desktop) | Tier     | Gradient family |
| ------------------ | -------------- | -------- | --------------- |
| Attendance         | 2×2 (large)    | hero     | emerald → cyan  |
| Bus Tracking       | 2×2 (large)    | hero     | amber → orange  |
| Exams & Results    | 2×1            | medium   | cyan → blue     |
| Notices            | 2×1            | medium   | violet → blue   |
| Teachers & Staff   | 1×1            | standard | teal → emerald  |
| Students & Parents | 1×1            | standard | blue → cyan     |
| Daily Tasks        | 1×1            | standard | fuchsia → pink  |
| Achievements       | 1×1            | standard | yellow → amber  |

- Tile anatomy (all tiles):
  - `rounded-3xl`, glass border (`bg-white/5 border border-white/10`), padding scaled by tier.
  - Top-left: gradient icon badge (`rounded-xl`, 40px for standard / 48px for large), Lucide icon, white stroke.
  - Below: module name (h4-style, white).
  - Below: 1-line benefit copy (white/60).
  - Large tiles add a small in-tile illustration:
    - **Attendance** — a small progress-ring SVG (animated stroke-dashoffset on view).
    - **Bus Tracking** — a stylized dashed route-line SVG with a stop pin.
  - Hover: scale 1.02, gradient glow intensifies under the tile.
- Bottom strip text after the grid: muted, centered — _Notifications · User Management · …and more in the platform_.
- Mobile: 1-column stack; all tiles equal height; illustrations remain in large tiles.

Module copy (1-line benefit per tile):

- Attendance — _"Daily attendance with instant parent notifications."_
- Bus Tracking — _"Live bus location, route, and pickup alerts."_
- Exams & Results — _"Schedule exams, enter marks, publish results instantly."_
- Notices — _"Send school-wide announcements straight to the parent app."_
- Teachers & Staff — _"Staff profiles, assignments, and attendance."_
- Students & Parents — _"Student records linked to parent accounts."_
- Daily Tasks — _"Homework, daily activities, and progress updates."_
- Achievements — _"Track and celebrate student wins."_

### Band C — White-label callout band

- Full-width strip on a `bg-gradient-mesh` backdrop (existing utility class).
- Left column:
  - Badge: `✦ White-label`.
  - H3: _"Every school gets their own branded app"_.
  - Body: logo, colors, name — Dreamlytix configures the entire app to feel like the school's own product. Parents download the school's app from Play Store / App Store.
- Right column:
  - 3 small phone silhouettes side-by-side, tilted at slight angles, each tinted a different school accent color (e.g. emerald, indigo, rose) with a placeholder logo badge — illustrates white-label diversity.
  - These are CSS shapes, not real screenshots.

### Band D — Stats + repeat CTA

- 4 inline stat tiles in a row (responsive to 2x2 on tablet, stacked on mobile):
  - `8 Core Modules`
  - `Native iOS + Android`
  - `White-label Ready`
  - `99.9% Uptime`
- Below the stats, large centered closer:
  - H3: _"Ready to digitize your school?"_
  - Buttons: **Book a Demo** (primary, gradient) + **Talk to Sales** (ghost) — both link to `#contact`.

### Cross-cutting (Section 1)

- **Section background:** `bg-gray-950` base with two radial-gradient accents — `emerald-500/8` top-left and `cyan-500/5` bottom-right. Plus the existing subtle grid overlay used by Services for visual continuity.
- **Color contract:** gradients lean emerald/teal/cyan to honor the app's green while bridging to the site's blue/cyan family. The bento tiles diversify into the wider palette (amber, violet, fuchsia, etc.) so the section does not feel mono-tonal.
- **Motion contract:** all bands fade-up via `whileInView` (`once: true`, `duration: 0.5`). Bento tiles stagger at 0.05s. All motion respects the existing global `prefers-reduced-motion` rule.

## Section 2 — Solutions

Anchor: `#solutions`. Position between `Implementation` and `Services`.

### Band A — Heading strip

- Badge: `✦ Solutions`.
- H2: _"Five focused practices, built for the next 5 years"_ — **"practices"** is gradient text.
- Subhead, 1 line: _"What we build for founders, enterprises, and institutions — from 2026 to 2030."_

### Band B — Asymmetric 5-card grid (2 rows)

**Row 1 (hero + 1):**

| Card                    | Span | Gradient              | Pill | CTA                                               |
| ----------------------- | ---- | --------------------- | ---- | ------------------------------------------------- |
| School Management SaaS  | 8/12 | emerald → teal → cyan | —    | "Explore Dreamlytix School →" → `#school-product` |
| Custom SaaS Development | 4/12 | blue → cyan           | —    | —                                                 |

**Row 2 (3 equal):**

| Card                        | Span | Gradient         | Pill         |
| --------------------------- | ---- | ---------------- | ------------ |
| Enterprise Web Applications | 4/12 | violet → fuchsia | —            |
| Mobile App Development      | 4/12 | amber → orange   | —            |
| AI Automation & Assistants  | 4/12 | pink → purple    | `New · 2026` |

Card copy (description + "Ideal for"):

- **School Management SaaS** — _"End-to-end school operations — admissions, attendance, exams, notices, parent app. Live in production today as Dreamlytix School."_ Ideal for: _schools, coaching centres, edtech institutions._
- **Custom SaaS Development** — _"Multi-tenant SaaS products built for your domain — billing, auth, admin, analytics, integrations."_ Ideal for: _founders, B2B startups._
- **Enterprise Web Applications** — _"Internal tools, dashboards, and ERP-style platforms that scale with your operations."_ Ideal for: _mid-size and enterprise teams._
- **Mobile App Development** — _"Native Android and iOS apps with offline-first data, push notifications, and secure auth."_ Ideal for: _consumer products, internal field teams._
- **AI Automation & Assistants** — _"LLM-powered automations, chatbots, internal copilots, and AI-driven workflows."_ Ideal for: _ops teams, customer support, content workflows._

### Card anatomy (uniform)

- `rounded-3xl` glass tile, gradient border-glow on hover.
- Top: gradient icon badge (Lucide icon, 40px square).
- Middle: card name (h3-style), then 2-line description.
- Footer: italic _Ideal for …_ line in muted white.
- Optional pill (top-right corner): used for `New · 2026` on AI Automation.
- Optional inline CTA link: used by the hero card to anchor to `#school-product`.
- Hover: scale 1.02 + gradient glow intensifies.

### Lucide icon assignments

- School Management SaaS → `GraduationCap`
- Custom SaaS Development → `Layers`
- Enterprise Web Applications → `Building2`
- Mobile App Development → `Smartphone`
- AI Automation & Assistants → `Sparkles`

### Band C — Positioning closer

A single centered, muted line in larger weight verbatim from the user's positioning statement:

> _"Dreamlytix builds modern SaaS platforms, enterprise applications, mobile apps, AI-powered solutions, and education technology products that help organizations scale digitally."_

### Cross-cutting (Section 2)

- **Section background:** dark base with a single subtle violet → blue radial accent so it visually differentiates from Section 1 (emerald) and Services (cyan).
- **Motion:** cards fade-up with 0.05s stagger; hero card enters first.
- **Responsive:** desktop = 8/4 row + 4/4/4 row · tablet = 2/2/1 (hero card stays first, AI card stays last so the `New · 2026` pill keeps prominence) · mobile = 1-column stack.

## Header navigation changes

File: `src/components/layout/Header.tsx`.

Current desktop nav (6 items): `About · Services · Projects · Tools · FAQs · Get in Quote`.

**New desktop nav (7 items):**

```
Product · About · Solutions · Services · Projects · FAQs · Get in Quote
  #school-product       #solutions
```

- New entry `Product` → `#school-product`, placed first (after the logo) to reinforce flagship-first positioning.
- New entry `Solutions` → `#solutions`, placed between About and Services in the narrative arc.
- `Tools` (→ `#tools`) is **removed from the desktop nav** to keep nav density manageable. The TechStack section itself stays in the page and remains anchor-accessible at `#tools`.
- **Mobile menu** keeps **all 8 entries** including `Tools` so deep links and discoverability are preserved on small screens.

## Asset plan

- **New directory:** `public/images/school-product/`.
- **Round 1 asset:** `public/images/school-product/login.png` — the user-provided login screenshot (the same image shared during brainstorming). The implementation step will copy the source file into this path.
- **Future-proofing:** additional screens (dashboard, attendance, etc.) drop into the same folder and swap behind the `PhoneFrame` component with no layout rework.
- The `<Image>` component uses `priority` because `SchoolProduct` is above-the-fold.

## File structure

All new code lives under two co-located folders. No edits to unrelated files.

```
src/components/sections/
├── SchoolProduct/
│   ├── SchoolProduct.tsx       orchestrator — composes Bands A–D
│   ├── PhoneFrame.tsx          CSS device frame + screenshot
│   ├── ModuleTile.tsx          bento tile (handles "large" vs "standard" + optional illustration)
│   ├── WhiteLabelBand.tsx      Band C visual
│   └── data.ts                 modules[] + Module type
└── Solutions/
    ├── Solutions.tsx
    ├── SolutionCard.tsx
    └── data.ts                 solutions[] + Solution type
```

Constraints:

- Each `.tsx` stays under ~200 LOC. If any file grows past that during implementation, split further.
- Content arrays (`modules`, `solutions`) live in `data.ts` so future content edits do not touch layout code.

## TypeScript types

```ts
// SchoolProduct/data.ts
type Module = {
  id: string;
  name: string;
  benefit: string;
  icon: LucideIcon;
  gradient: string; // tailwind gradient classes
  size: "large" | "standard";
  illustration?: "ring" | "route"; // only set on "large" tiles
};

// Solutions/data.ts
type Solution = {
  id: string;
  name: string;
  description: string;
  idealFor: string;
  icon: LucideIcon;
  gradient: string;
  size: "hero" | "standard";
  pill?: string;
  ctaLabel?: string;
  ctaHref?: string;
};
```

## CTA wiring

All Section 1 CTAs use **anchor links only** in this round — no `mailto:`, no external booking link:

- Band A primary **Book a Demo** → `#contact`
- Band A secondary **See Modules** → `#school-product-modules` (in-section anchor at top of Bento)
- Band D primary **Book a Demo** → `#contact`
- Band D secondary **Talk to Sales** → `#contact`

When the team is ready to wire a real booking flow, the change is localized to the CTA components.

## Motion & responsiveness

- All motion uses Framer Motion's `m.` namespace (existing `MotionProvider` + `LazyMotion` already provides `domAnimation` features).
- Scroll-in animations use `whileInView` with `viewport={{ once: true }}` to avoid replaying on re-entry.
- `prefers-reduced-motion` is respected automatically via the existing global rule in `src/app/globals.css`.
- Breakpoints follow existing Tailwind defaults (`sm` / `md` / `lg`). No new breakpoints.

## Accessibility

- Both new sections use `<section aria-labelledby="...">` pointing at their h2 id.
- Phone screenshot `alt`: `"Dreamlytix School mobile app login screen"`.
- Bento tiles are containers, not interactive links — Lucide icons get `aria-hidden`.
- The Solutions hero card's inline anchor link to `#school-product` includes a visible focus state (`focus-visible:ring-2 ring-emerald-400/60`).
- All buttons in CTA clusters are real `<a>` anchors with descriptive text.

## SEO update (in scope, small)

`src/app/layout.tsx` currently has a generic `softwareAppSchema` named "Dreamlytix Management Software". This spec includes sharpening it specifically for Dreamlytix School:

- `name`: `"Dreamlytix School"`
- `applicationCategory`: `"EducationApplication"`
- `operatingSystem`: `"Android, iOS, Web"`
- `featureList`: the 8 hero modules (Attendance, Bus Tracking, Exams & Results, Notices, Teachers & Staff, Students & Parents, Daily Tasks, Achievements)
- `aggregateRating`, `provider`, `url`, `offers` — unchanged

This is the only edit allowed inside `layout.tsx`.

## Files touched by implementation

- **New:** `src/components/sections/SchoolProduct/` (5 files) and `src/components/sections/Solutions/` (3 files).
- **New asset:** `public/images/school-product/login.png`.
- **Edited:** `src/app/page.tsx` (compose two new sections in the agreed order).
- **Edited:** `src/components/layout/Header.tsx` (nav: add Product + Solutions, drop Tools from desktop nav while keeping it in mobile menu).
- **Edited:** `src/app/layout.tsx` (sharpen `softwareAppSchema` only — no other edits).

Every other file in the repo is untouched.

## Acceptance criteria

1. `SchoolProduct` renders all four bands (Hero, Bento, White-label, Stats+CTA) with the 8 modules and the user-provided screenshot inside a CSS device frame.
2. `Solutions` renders the 5 cards in the 8/4 + 4/4/4 layout with the hero card linking to `#school-product` and AI Automation showing the `New · 2026` pill.
3. Page order matches the spec: `Hero → SchoolProduct → Implementation → Solutions → Services → Portfolio → TechStack → FAQ → Contact`.
4. Header desktop nav shows 7 entries (Product, About, Solutions, Services, Projects, FAQs, Get in Quote) with Tools removed; mobile menu retains all 8.
5. `softwareAppSchema` in `layout.tsx` is updated to reference Dreamlytix School with the 8-module featureList.
6. `npm run lint` passes.
7. `npx next build` passes.
8. No new dependencies in `package.json`.
9. No edits to Hero, Implementation, Services, Portfolio, TechStack, FAQ, Contact, Footer, `next.config.ts`, `tsconfig.json`, CI workflow, or `globals.css`.
10. `prefers-reduced-motion` continues to disable all section animations (verifiable by toggling the OS setting).
