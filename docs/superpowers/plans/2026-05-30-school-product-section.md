# Dreamlytix School product section + Solutions section — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add two new sections to the marketing site — a flagship-product spotlight for **Dreamlytix School** (the school management SaaS) and a 5-card **Solutions** section (School ERP / Custom SaaS / Enterprise Web / Mobile / AI Automation) — plus header nav update and SEO schema sharpening. Implementation must match `docs/superpowers/specs/2026-05-30-school-product-section-design.md` exactly.

**Architecture:** Two co-located component folders under `src/components/sections/` (`SchoolProduct/` with 5 files, `Solutions/` with 3 files) + three surgical edits (page composition, header nav, JSON-LD schema) + one new image asset. No new dependencies. No edits to any other existing section.

**Tech Stack:** Next.js 16 App Router · React 19 · TypeScript 5 (strict) · Tailwind CSS 4 (uses `bg-linear-to-*` and `bg-size-*` syntax — see existing `Services.tsx` for reference) · Framer Motion via `m.` namespace from the existing `MotionProvider` `LazyMotion` boundary · Lucide React icons.

**Testing model:** This project has no unit-test runner. Verification gates per task are `npm run lint` (catches type and lint issues — ESLint is configured to fail on TS errors via `eslint-config-next/typescript`) and, at integration checkpoints, `npx next build` (full TypeScript compilation + static page generation). The final task runs the dev server for a manual smoke test.

**Spec reference:** `docs/superpowers/specs/2026-05-30-school-product-section-design.md` — read it before starting.

**Working directory for all commands:** the repo root `/Users/supratimdas/Desktop/supimione/dreamlytix-web` (every `git` / `npm` command below assumes that).

---

## Task 1 — Save the product login screenshot to `public/`

**Files:**
- Create: `public/images/school-product/login.png` (binary asset)

The screenshot is the Android login screen for the "Green View Academy" white-label instance of Dreamlytix School. The user shared the image during brainstorming; it is currently in the local image cache at `/Users/supratimdas/.claude/image-cache/0df699d6-98b4-4ce9-ac0a-26c5581b0d11/4.png`.

If that cache path no longer exists when this task runs, ask the user for the screenshot file and save it at the same destination. **Do not** substitute a placeholder image.

- [ ] **Step 1 — Verify the cache source exists**

Run:
```bash
ls -lh /Users/supratimdas/.claude/image-cache/0df699d6-98b4-4ce9-ac0a-26c5581b0d11/4.png
```
Expected: a single file listing (~hundreds of KB). If the file is missing, stop and request the screenshot from the user.

- [ ] **Step 2 — Create the destination directory and copy**

Run:
```bash
mkdir -p public/images/school-product && cp /Users/supratimdas/.claude/image-cache/0df699d6-98b4-4ce9-ac0a-26c5581b0d11/4.png public/images/school-product/login.png && ls -lh public/images/school-product/
```
Expected: `login.png` listed under the new directory.

- [ ] **Step 3 — Commit**

```bash
git add public/images/school-product/login.png
git commit -m "$(cat <<'EOF'
feat(school-product): add login screenshot asset

Green View Academy white-label login screen — used as the hero phone
visual in the upcoming Dreamlytix School product section.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 2 — Create `SchoolProduct/data.ts` (Module type + 8 hero modules)

**Files:**
- Create: `src/components/sections/SchoolProduct/data.ts`

- [ ] **Step 1 — Create the file**

Write exactly:
```ts
import type { LucideIcon } from "lucide-react";
import {
  CalendarCheck,
  Bus,
  GraduationCap,
  Megaphone,
  Users,
  UserSquare2,
  ClipboardList,
  Award,
} from "lucide-react";

export type Module = {
  id: string;
  name: string;
  benefit: string;
  icon: LucideIcon;
  gradient: string;
  size: "large" | "medium" | "standard";
  illustration?: "ring" | "route";
};

export const modules: Module[] = [
  {
    id: "attendance",
    name: "Attendance",
    benefit: "Daily attendance with instant parent notifications.",
    icon: CalendarCheck,
    gradient: "from-emerald-500 to-cyan-500",
    size: "large",
    illustration: "ring",
  },
  {
    id: "bus-tracking",
    name: "Bus Tracking",
    benefit: "Live bus location, route, and pickup alerts.",
    icon: Bus,
    gradient: "from-amber-500 to-orange-500",
    size: "large",
    illustration: "route",
  },
  {
    id: "exams",
    name: "Exams & Results",
    benefit: "Schedule exams, enter marks, publish results instantly.",
    icon: GraduationCap,
    gradient: "from-cyan-500 to-blue-500",
    size: "medium",
  },
  {
    id: "notices",
    name: "Notices",
    benefit: "Send school-wide announcements straight to the parent app.",
    icon: Megaphone,
    gradient: "from-violet-500 to-blue-500",
    size: "medium",
  },
  {
    id: "teachers",
    name: "Teachers & Staff",
    benefit: "Staff profiles, assignments, and attendance.",
    icon: Users,
    gradient: "from-teal-500 to-emerald-500",
    size: "standard",
  },
  {
    id: "students",
    name: "Students & Parents",
    benefit: "Student records linked to parent accounts.",
    icon: UserSquare2,
    gradient: "from-blue-500 to-cyan-500",
    size: "standard",
  },
  {
    id: "daily-tasks",
    name: "Daily Tasks",
    benefit: "Homework, daily activities, and progress updates.",
    icon: ClipboardList,
    gradient: "from-fuchsia-500 to-pink-500",
    size: "standard",
  },
  {
    id: "achievements",
    name: "Achievements",
    benefit: "Track and celebrate student wins.",
    icon: Award,
    gradient: "from-yellow-500 to-amber-500",
    size: "standard",
  },
];
```

- [ ] **Step 2 — Run lint**

Run:
```bash
npm run lint
```
Expected: passes (no errors related to the new file). The orchestrator does not yet import `modules`, so ESLint may report no unused-export issues since `export` keeps them flagged-as-used.

- [ ] **Step 3 — Commit**

```bash
git add src/components/sections/SchoolProduct/data.ts
git commit -m "$(cat <<'EOF'
feat(school-product): add module catalog data

8 hero modules with id, name, benefit copy, Lucide icon, gradient,
size tier (large/medium/standard), and optional illustration hint.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 3 — Create `SchoolProduct/PhoneFrame.tsx` (CSS device frame + screenshot)

**Files:**
- Create: `src/components/sections/SchoolProduct/PhoneFrame.tsx`

A CSS-only device frame (bezel + notch built in markup, no third-party phone-frame asset) that wraps a Next.js `<Image>`. Stays crisp at any density. Sizes responsively.

- [ ] **Step 1 — Create the file**

Write exactly:
```tsx
"use client";

import Image from "next/image";

type PhoneFrameProps = {
  src: string;
  alt: string;
};

export default function PhoneFrame({ src, alt }: PhoneFrameProps) {
  return (
    <div className="relative mx-auto w-[240px] sm:w-[260px] md:w-[280px] lg:w-[300px]">
      {/* Outer frame */}
      <div className="relative rounded-[2.75rem] bg-zinc-900 p-2 shadow-2xl ring-1 ring-white/10">
        {/* Inner bezel */}
        <div className="relative aspect-[9/19] overflow-hidden rounded-[2.25rem] bg-black">
          {/* Notch */}
          <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-zinc-900" />
          {/* Screenshot fills the bezel */}
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 768px) 240px, 300px"
            className="object-cover"
            priority
          />
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2 — Run lint**

Run:
```bash
npm run lint
```
Expected: passes. The component is not yet imported anywhere; ESLint will not flag it.

- [ ] **Step 3 — Commit**

```bash
git add src/components/sections/SchoolProduct/PhoneFrame.tsx
git commit -m "$(cat <<'EOF'
feat(school-product): add PhoneFrame component

CSS-built device frame with bezel, notch, and rounded corners.
Wraps a next/image screenshot at responsive widths (240-300px).
No external phone-mockup asset required.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 4 — Create `SchoolProduct/ModuleTile.tsx` (bento tile + illustrations)

**Files:**
- Create: `src/components/sections/SchoolProduct/ModuleTile.tsx`

Renders one bento tile. Applies grid-span classes based on `size`. Large tiles render an optional decorative illustration (progress ring or bus route).

- [ ] **Step 1 — Create the file**

Write exactly:
```tsx
"use client";

import { m } from "framer-motion";
import type { Module } from "./data";

type ModuleTileProps = {
  module: Module;
  index: number;
};

const sizeClasses: Record<Module["size"], string> = {
  large: "md:col-span-2 lg:col-span-2 lg:row-span-2",
  medium: "md:col-span-2 lg:col-span-2 lg:row-span-1",
  standard: "md:col-span-1 lg:col-span-1 lg:row-span-1",
};

export default function ModuleTile({ module, index }: ModuleTileProps) {
  const Icon = module.icon;
  const isLarge = module.size === "large";

  return (
    <m.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:scale-[1.02] hover:bg-white/[0.07] ${sizeClasses[module.size]}`}
    >
      <div
        className={`pointer-events-none absolute -bottom-12 -right-12 h-40 w-40 rounded-full bg-linear-to-br ${module.gradient} opacity-10 blur-3xl transition-opacity duration-500 group-hover:opacity-25`}
        aria-hidden="true"
      />

      <div
        className={`relative flex items-center justify-center rounded-xl bg-linear-to-br ${module.gradient} shadow-lg ${isLarge ? "h-12 w-12" : "h-10 w-10"}`}
      >
        <Icon
          className={`text-white ${isLarge ? "h-6 w-6" : "h-5 w-5"}`}
          aria-hidden="true"
        />
      </div>

      <h4
        className={`relative mt-4 font-bold text-white ${isLarge ? "text-xl" : "text-base"}`}
      >
        {module.name}
      </h4>
      <p
        className={`relative mt-2 leading-relaxed text-white/60 ${isLarge ? "text-sm" : "text-xs"}`}
      >
        {module.benefit}
      </p>

      {module.illustration === "ring" && <ProgressRing />}
      {module.illustration === "route" && <RouteLine />}
    </m.div>
  );
}

function ProgressRing() {
  return (
    <svg
      viewBox="0 0 100 100"
      className="absolute bottom-5 right-5 h-20 w-20 opacity-80"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="school-ring-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgb(16, 185, 129)" />
          <stop offset="100%" stopColor="rgb(6, 182, 212)" />
        </linearGradient>
      </defs>
      <circle
        cx="50"
        cy="50"
        r="40"
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="6"
        fill="none"
      />
      <circle
        cx="50"
        cy="50"
        r="40"
        stroke="url(#school-ring-grad)"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
        strokeDasharray="251.2"
        strokeDashoffset="50"
        transform="rotate(-90 50 50)"
      />
      <text
        x="50"
        y="56"
        textAnchor="middle"
        fill="white"
        fontSize="18"
        fontWeight="700"
      >
        80%
      </text>
    </svg>
  );
}

function RouteLine() {
  return (
    <svg
      viewBox="0 0 120 80"
      className="absolute bottom-5 right-5 h-20 w-32 opacity-80"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="school-route-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgb(245, 158, 11)" />
          <stop offset="100%" stopColor="rgb(249, 115, 22)" />
        </linearGradient>
      </defs>
      <path
        d="M 10 60 Q 30 20, 60 40 T 110 20"
        stroke="url(#school-route-grad)"
        strokeWidth="2.5"
        strokeDasharray="4 4"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="10" cy="60" r="4" fill="rgb(245, 158, 11)" />
      <circle cx="110" cy="20" r="5" fill="rgb(249, 115, 22)" />
    </svg>
  );
}
```

- [ ] **Step 2 — Run lint**

Run:
```bash
npm run lint
```
Expected: passes. (Unused imports here would fail the build later; lint catches them now.)

- [ ] **Step 3 — Commit**

```bash
git add src/components/sections/SchoolProduct/ModuleTile.tsx
git commit -m "$(cat <<'EOF'
feat(school-product): add ModuleTile component

Bento tile rendering with size-aware grid spans (large/medium/standard),
gradient icon badge, name + 1-line benefit, hover scale, and decorative
SVG illustrations (progress ring for Attendance, dashed route for Bus
Tracking) embedded in large tiles only.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 5 — Create `SchoolProduct/WhiteLabelBand.tsx` (Band C)

**Files:**
- Create: `src/components/sections/SchoolProduct/WhiteLabelBand.tsx`

Full-width band with a `bg-gradient-mesh` backdrop, copy on the left, and three tinted phone silhouettes on the right (CSS shapes, not screenshots).

- [ ] **Step 1 — Create the file**

Write exactly:
```tsx
"use client";

import { m } from "framer-motion";
import { Sparkles, Smartphone } from "lucide-react";

const sampleSchools = [
  { tint: "from-emerald-500 to-teal-500", initial: "G" },
  { tint: "from-indigo-500 to-blue-500", initial: "S" },
  { tint: "from-rose-500 to-pink-500", initial: "R" },
];

export default function WhiteLabelBand() {
  return (
    <m.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-mesh p-8 md:p-12"
    >
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            White-label
          </div>
          <h3 className="mt-4 text-2xl font-extrabold leading-tight text-white md:text-3xl">
            Every school gets their own branded app
          </h3>
          <p className="mt-3 leading-relaxed text-white/60">
            Logo, colors, school name — we configure the entire app to feel
            like your institution&apos;s own product. Parents download{" "}
            <em>your</em> school&apos;s app from Play Store and App Store.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 md:gap-4">
          {sampleSchools.map((p, i) => (
            <div
              key={p.initial}
              className="relative h-44 w-24 shrink-0 rounded-2xl border border-white/10 bg-zinc-900 p-1.5 shadow-xl"
              style={{ transform: `rotate(${(i - 1) * 6}deg)` }}
            >
              <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-xl bg-black">
                <div
                  className={`mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br ${p.tint} text-sm font-bold text-white shadow-lg`}
                >
                  {p.initial}
                </div>
                <div className="h-1 w-8 rounded-full bg-white/20" />
                <div className="mt-1 h-1 w-12 rounded-full bg-white/10" />
                <Smartphone
                  className="absolute bottom-3 h-4 w-4 text-white/20"
                  aria-hidden="true"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </m.div>
  );
}
```

- [ ] **Step 2 — Run lint**

Run:
```bash
npm run lint
```
Expected: passes.

- [ ] **Step 3 — Commit**

```bash
git add src/components/sections/SchoolProduct/WhiteLabelBand.tsx
git commit -m "$(cat <<'EOF'
feat(school-product): add WhiteLabelBand component

Band C of the section — copy on left explaining per-school branding,
three CSS-built tinted phone silhouettes on right illustrating
white-label diversity. Uses existing bg-gradient-mesh utility.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 6 — Create `SchoolProduct/SchoolProduct.tsx` (orchestrator)

**Files:**
- Create: `src/components/sections/SchoolProduct/SchoolProduct.tsx`

Composes Bands A (hero), B (bento grid), C (white-label, via component), and D (stats + repeat CTA). Imports the data module and the three sub-components.

- [ ] **Step 1 — Create the file**

Write exactly:
```tsx
"use client";

import { m } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Smartphone,
  ShieldCheck,
  Layers,
} from "lucide-react";
import PhoneFrame from "./PhoneFrame";
import ModuleTile from "./ModuleTile";
import WhiteLabelBand from "./WhiteLabelBand";
import { modules } from "./data";

const trustItems = [
  "Live & serving institutions",
  "White-label per school",
  "Android & iOS",
];

const stats = [
  { value: "8", label: "Core Modules", icon: Layers },
  { value: "iOS + Android", label: "Native Mobile", icon: Smartphone },
  { value: "White-label", label: "Ready", icon: Sparkles },
  { value: "99.9%", label: "Uptime", icon: ShieldCheck },
];

export default function SchoolProduct() {
  return (
    <section
      id="school-product"
      aria-labelledby="school-product-heading"
      className="relative overflow-hidden bg-gray-950 py-24"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-emerald-500/[0.08] blur-[140px]" />
        <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-cyan-500/[0.05] blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-size-[64px_64px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Band A — Hero */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-300 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Our Flagship Product
            </div>
            <h2
              id="school-product-heading"
              className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl"
            >
              Run your entire{" "}
              <span className="bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                school
              </span>{" "}
              from one app
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/60 md:text-lg">
              Dreamlytix School is a white-label management platform that puts
              attendance, exams, notices, and bus tracking in every
              parent&apos;s pocket. Live and serving institutions today.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-emerald-500 to-teal-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all hover:shadow-xl hover:shadow-emerald-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
              >
                Book a Demo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#school-product-modules"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white/90 backdrop-blur-sm transition-all hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                See Modules
              </a>
            </div>

            <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/50">
              {trustItems.map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-emerald-400"
                    aria-hidden="true"
                  />
                  {t}
                </li>
              ))}
            </ul>
          </m.div>

          <m.div
            initial={{ opacity: 0, rotate: -6 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="animate-float">
              <PhoneFrame
                src="/images/school-product/login.png"
                alt="Dreamlytix School mobile app login screen"
              />
            </div>
          </m.div>
        </div>

        {/* Band B — Bento module grid */}
        <div
          id="school-product-modules"
          className="mt-24 scroll-mt-24"
        >
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-10 text-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Modules
            </div>
            <h3 className="mt-4 text-3xl font-extrabold text-white md:text-4xl">
              Everything a school runs on
            </h3>
            <p className="mt-3 text-sm text-white/50">
              8 core modules, all live in the admin panel and parent app.
            </p>
          </m.div>

          <div className="grid grid-flow-row-dense auto-rows-[160px] grid-cols-1 gap-4 md:grid-cols-2 lg:auto-rows-[180px] lg:grid-cols-4">
            {modules.map((mod, i) => (
              <ModuleTile key={mod.id} module={mod} index={i} />
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-white/40">
            Notifications · User Management · …and more in the platform
          </p>
        </div>

        {/* Band C — White-label */}
        <div className="mt-20">
          <WhiteLabelBand />
        </div>

        {/* Band D — Stats + repeat CTA */}
        <div className="mt-20">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center transition-all hover:bg-white/[0.08]"
              >
                <s.icon
                  className="mx-auto mb-2 h-5 w-5 text-emerald-400"
                  aria-hidden="true"
                />
                <div className="text-lg font-black text-white md:text-xl">
                  {s.value}
                </div>
                <div className="mt-1 text-xs text-white/40">{s.label}</div>
              </div>
            ))}
          </div>

          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-12 text-center"
          >
            <h3 className="text-2xl font-extrabold text-white md:text-3xl">
              Ready to digitize your school?
            </h3>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-emerald-500 to-teal-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all hover:shadow-xl hover:shadow-emerald-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
              >
                Book a Demo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white/90 backdrop-blur-sm transition-all hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                Talk to Sales
              </a>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2 — Run lint**

Run:
```bash
npm run lint
```
Expected: passes.

- [ ] **Step 3 — Commit**

```bash
git add src/components/sections/SchoolProduct/SchoolProduct.tsx
git commit -m "$(cat <<'EOF'
feat(school-product): add SchoolProduct orchestrator section

Composes 4 bands: hero (copy + phone frame with rotate-in motion),
bento module grid (asymmetric 4-col with large/medium/standard tiles),
white-label callout band, and stats + repeat CTA closer. Section base
gray-950 with emerald/cyan radial accents and existing grid overlay
pattern. All CTAs anchor to #contact.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 7 — Mount `SchoolProduct` in `src/app/page.tsx` and verify build

**Files:**
- Modify: `src/app/page.tsx`

Insert `SchoolProduct` as a static import (above-the-fold; matches the static-import pattern of Hero/Implementation/Services). Render it directly after `<Hero />`.

- [ ] **Step 1 — Read the current page.tsx**

Run:
```bash
cat src/app/page.tsx
```
Confirm content matches:
```tsx
import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero/Hero";
import Services from "@/components/sections/Services/Services";
import Implementation from "@/components/sections/Implementation/Implementation";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const Portfolio = dynamic(
  () => import("@/components/sections/Portfolio/Portfolio"),
);
const TechStack = dynamic(
  () => import("@/components/sections/TechStack/TechStack"),
);
const Testimonials = dynamic(
  () => import("@/components/sections/Testimonials/Testimonials"),
);
const FAQ = dynamic(() => import("@/components/sections/FAQ/FAQ"));
const Contact = dynamic(() => import("@/components/sections/Contact/Contact"));

export default function Home() {
  return (
    <>
      <Hero />
      <Implementation />
      <Services />
      <Portfolio />
      <TechStack />
      {/* <Testimonials /> */}
      <FAQ />
      <Contact />
      <WhatsAppButton />
    </>
  );
}
```
If it differs (other than `<Testimonials />` comment), reconcile carefully and ask the user before proceeding.

- [ ] **Step 2 — Add the static import after the `Implementation` import**

Edit `src/app/page.tsx`:
- Find the line `import Implementation from "@/components/sections/Implementation/Implementation";`
- Add immediately after it:
```tsx
import SchoolProduct from "@/components/sections/SchoolProduct/SchoolProduct";
```

- [ ] **Step 3 — Render `<SchoolProduct />` directly after `<Hero />`**

In the JSX, replace:
```tsx
      <Hero />
      <Implementation />
```
with:
```tsx
      <Hero />
      <SchoolProduct />
      <Implementation />
```

- [ ] **Step 4 — Run lint**

Run:
```bash
npm run lint
```
Expected: passes.

- [ ] **Step 5 — Run a full build to catch TS errors**

Run:
```bash
npx next build
```
Expected: completes successfully. The `/` route should report a larger first-load JS than before (SchoolProduct + its sub-components are statically bundled).

If the build fails, fix the reported errors (most likely: missing import, wrong Lucide icon name, wrong Tailwind class). Do not move on until the build is green.

- [ ] **Step 6 — Commit**

```bash
git add src/app/page.tsx
git commit -m "$(cat <<'EOF'
feat(page): mount SchoolProduct section after Hero

Static import so the flagship product spotlight is part of the
above-the-fold bundle. Order: Hero → SchoolProduct → Implementation
→ Services → Portfolio → TechStack → FAQ → Contact.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 8 — Create `Solutions/data.ts` (Solution type + 5 solutions)

**Files:**
- Create: `src/components/sections/Solutions/data.ts`

- [ ] **Step 1 — Create the file**

Write exactly:
```ts
import type { LucideIcon } from "lucide-react";
import {
  GraduationCap,
  Layers,
  Building2,
  Smartphone,
  Sparkles,
} from "lucide-react";

export type Solution = {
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

export const solutions: Solution[] = [
  {
    id: "school-saas",
    name: "School Management SaaS",
    description:
      "End-to-end school operations — admissions, attendance, exams, notices, parent app. Live in production today as Dreamlytix School.",
    idealFor: "schools, coaching centres, edtech institutions",
    icon: GraduationCap,
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    size: "hero",
    ctaLabel: "Explore Dreamlytix School",
    ctaHref: "#school-product",
  },
  {
    id: "custom-saas",
    name: "Custom SaaS Development",
    description:
      "Multi-tenant SaaS products built for your domain — billing, auth, admin, analytics, integrations.",
    idealFor: "founders, B2B startups",
    icon: Layers,
    gradient: "from-blue-500 to-cyan-500",
    size: "standard",
  },
  {
    id: "enterprise-web",
    name: "Enterprise Web Applications",
    description:
      "Internal tools, dashboards, and ERP-style platforms that scale with your operations.",
    idealFor: "mid-size and enterprise teams",
    icon: Building2,
    gradient: "from-violet-500 to-fuchsia-500",
    size: "standard",
  },
  {
    id: "mobile",
    name: "Mobile App Development",
    description:
      "Native Android and iOS apps with offline-first data, push notifications, and secure auth.",
    idealFor: "consumer products, internal field teams",
    icon: Smartphone,
    gradient: "from-amber-500 to-orange-500",
    size: "standard",
  },
  {
    id: "ai-automation",
    name: "AI Automation & Assistants",
    description:
      "LLM-powered automations, chatbots, internal copilots, and AI-driven workflows.",
    idealFor: "ops teams, customer support, content workflows",
    icon: Sparkles,
    gradient: "from-pink-500 to-purple-500",
    size: "standard",
    pill: "New · 2026",
  },
];
```

- [ ] **Step 2 — Run lint**

Run:
```bash
npm run lint
```
Expected: passes.

- [ ] **Step 3 — Commit**

```bash
git add src/components/sections/Solutions/data.ts
git commit -m "$(cat <<'EOF'
feat(solutions): add solutions catalog data

5 service categories with name, description, idealFor copy, Lucide
icon, gradient, size tier, optional pill (used by AI Automation),
and optional inline CTA (used by the School Management hero card to
anchor to the SchoolProduct section).

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 9 — Create `Solutions/SolutionCard.tsx`

**Files:**
- Create: `src/components/sections/Solutions/SolutionCard.tsx`

Renders one solution card. The hero card spans 2 columns on `lg` (so the layout becomes 8/4 + 4/4/4 in a 3-col grid where each col is 4/12).

- [ ] **Step 1 — Create the file**

Write exactly:
```tsx
"use client";

import { m } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Solution } from "./data";

type SolutionCardProps = {
  solution: Solution;
  index: number;
};

export default function SolutionCard({ solution, index }: SolutionCardProps) {
  const Icon = solution.icon;
  const isHero = solution.size === "hero";

  return (
    <m.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:bg-white/[0.07] ${isHero ? "lg:col-span-2" : ""}`}
    >
      <div
        className={`pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-linear-to-br ${solution.gradient} opacity-10 blur-3xl transition-opacity duration-500 group-hover:opacity-25`}
        aria-hidden="true"
      />

      {solution.pill && (
        <span className="absolute right-5 top-5 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-pink-300 backdrop-blur-sm">
          {solution.pill}
        </span>
      )}

      <div
        className={`relative flex items-center justify-center rounded-xl bg-linear-to-br ${solution.gradient} shadow-lg ${isHero ? "h-14 w-14" : "h-12 w-12"}`}
      >
        <Icon
          className={`text-white ${isHero ? "h-7 w-7" : "h-6 w-6"}`}
          aria-hidden="true"
        />
      </div>

      <h3
        className={`relative mt-5 font-extrabold leading-tight text-white ${isHero ? "text-2xl md:text-3xl" : "text-lg"}`}
      >
        {solution.name}
      </h3>
      <p
        className={`relative mt-3 leading-relaxed text-white/65 ${isHero ? "text-base" : "text-sm"}`}
      >
        {solution.description}
      </p>

      <p className="relative mt-4 text-xs italic text-white/40">
        Ideal for {solution.idealFor}.
      </p>

      {solution.ctaLabel && solution.ctaHref && (
        <a
          href={solution.ctaHref}
          className="relative mt-5 inline-flex items-center gap-1.5 self-start rounded-md text-sm font-semibold text-emerald-300 transition-colors hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950"
        >
          {solution.ctaLabel}
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      )}
    </m.article>
  );
}
```

- [ ] **Step 2 — Run lint**

Run:
```bash
npm run lint
```
Expected: passes.

- [ ] **Step 3 — Commit**

```bash
git add src/components/sections/Solutions/SolutionCard.tsx
git commit -m "$(cat <<'EOF'
feat(solutions): add SolutionCard component

Uniform card with gradient icon, name, description, "Ideal for" line,
optional pill (top-right corner) for AI Automation, and optional
inline CTA link (used by hero card to anchor #school-product). Hero
card spans 2 columns on lg.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 10 — Create `Solutions/Solutions.tsx` (orchestrator)

**Files:**
- Create: `src/components/sections/Solutions/Solutions.tsx`

- [ ] **Step 1 — Create the file**

Write exactly:
```tsx
"use client";

import { m } from "framer-motion";
import { Sparkles } from "lucide-react";
import SolutionCard from "./SolutionCard";
import { solutions } from "./data";

export default function Solutions() {
  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="relative overflow-hidden bg-gray-950 py-24"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 right-0 h-[500px] w-[500px] rounded-full bg-violet-500/10 blur-[140px]" />
        <div className="absolute -bottom-20 left-0 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-violet-300 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Solutions
          </div>
          <h2
            id="solutions-heading"
            className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl"
          >
            Five focused{" "}
            <span className="bg-linear-to-r from-violet-400 via-fuchsia-400 to-blue-400 bg-clip-text text-transparent">
              practices
            </span>
            , built for the next 5 years
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-white/55 md:text-base">
            What we build for founders, enterprises, and institutions — from
            2026 to 2030.
          </p>
        </m.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((sol, i) => (
            <SolutionCard key={sol.id} solution={sol} index={i} />
          ))}
        </div>

        <m.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto mt-14 max-w-3xl text-center text-base font-medium leading-relaxed text-white/70 md:text-lg"
        >
          Dreamlytix builds modern SaaS platforms, enterprise applications,
          mobile apps, AI-powered solutions, and education technology products
          that help organizations scale digitally.
        </m.p>
      </div>
    </section>
  );
}
```

- [ ] **Step 2 — Run lint**

Run:
```bash
npm run lint
```
Expected: passes.

- [ ] **Step 3 — Commit**

```bash
git add src/components/sections/Solutions/Solutions.tsx
git commit -m "$(cat <<'EOF'
feat(solutions): add Solutions orchestrator section

Heading strip with gradient "practices" word, 3-column grid where the
hero card spans 2 cols (yielding the 8/4 + 4/4/4 layout from the
spec), and a closing positioning statement. Distinct violet/blue
radial accents to differentiate from SchoolProduct (emerald) and
Services (cyan).

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 11 — Mount `Solutions` in `src/app/page.tsx`

**Files:**
- Modify: `src/app/page.tsx`

Insert `Solutions` as a static import (matches the pattern of `Implementation` and `Services`), positioned between `Implementation` and `Services`.

- [ ] **Step 1 — Add the static import after the `SchoolProduct` import**

In `src/app/page.tsx`, add immediately after the `SchoolProduct` import line:
```tsx
import Solutions from "@/components/sections/Solutions/Solutions";
```

- [ ] **Step 2 — Render `<Solutions />` between `<Implementation />` and `<Services />`**

In the JSX, replace:
```tsx
      <Implementation />
      <Services />
```
with:
```tsx
      <Implementation />
      <Solutions />
      <Services />
```

- [ ] **Step 3 — Verify final page.tsx contents**

Run:
```bash
cat src/app/page.tsx
```
Expected output should match:
```tsx
import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero/Hero";
import Services from "@/components/sections/Services/Services";
import Implementation from "@/components/sections/Implementation/Implementation";
import SchoolProduct from "@/components/sections/SchoolProduct/SchoolProduct";
import Solutions from "@/components/sections/Solutions/Solutions";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const Portfolio = dynamic(
  () => import("@/components/sections/Portfolio/Portfolio"),
);
const TechStack = dynamic(
  () => import("@/components/sections/TechStack/TechStack"),
);
const Testimonials = dynamic(
  () => import("@/components/sections/Testimonials/Testimonials"),
);
const FAQ = dynamic(() => import("@/components/sections/FAQ/FAQ"));
const Contact = dynamic(() => import("@/components/sections/Contact/Contact"));

export default function Home() {
  return (
    <>
      <Hero />
      <SchoolProduct />
      <Implementation />
      <Solutions />
      <Services />
      <Portfolio />
      <TechStack />
      {/* <Testimonials /> */}
      <FAQ />
      <Contact />
      <WhatsAppButton />
    </>
  );
}
```

- [ ] **Step 4 — Run lint and build**

Run:
```bash
npm run lint && npx next build
```
Expected: both pass.

- [ ] **Step 5 — Commit**

```bash
git add src/app/page.tsx
git commit -m "$(cat <<'EOF'
feat(page): mount Solutions section between Implementation and Services

Static import. Final section order is Hero → SchoolProduct →
Implementation → Solutions → Services → Portfolio → TechStack →
FAQ → Contact (matches the design spec).

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 12 — Update header navigation

**Files:**
- Modify: `src/components/layout/Header.tsx`

Add `Product` (#school-product) as the first nav item, add `Solutions` (#solutions) between About and Services, and remove `Tools` from the desktop nav while keeping it in the mobile menu.

- [ ] **Step 1 — Open and read `src/components/layout/Header.tsx`**

Run:
```bash
cat src/components/layout/Header.tsx
```
Confirm the `navLinks` array is the 6-entry version starting with `{ href: "#implementation", label: "About", isContact: false }`.

- [ ] **Step 2 — Replace the `navLinks` array**

Find this block (currently around lines 24–34):
```tsx
  const navLinks = [
    { href: "#implementation", label: "About", isContact: false },
    { href: "#services", label: "Services", isContact: false },
    { href: "#portfolio", label: "Projects", isContact: false },
    { href: "#tools", label: "Tools", isContact: false },
    { href: "#faq", label: "FAQs", isContact: false },
    { href: "#contact", label: "Get in Quote", isContact: true },
  ].map((link) => ({
    ...link,
    href: isHomePage ? link.href : `/${link.href}`,
  }));
```

Replace with:
```tsx
  const navLinks = [
    { href: "#school-product", label: "Product", isContact: false, mobileOnly: false },
    { href: "#implementation", label: "About", isContact: false, mobileOnly: false },
    { href: "#solutions", label: "Solutions", isContact: false, mobileOnly: false },
    { href: "#services", label: "Services", isContact: false, mobileOnly: false },
    { href: "#portfolio", label: "Projects", isContact: false, mobileOnly: false },
    { href: "#tools", label: "Tools", isContact: false, mobileOnly: true },
    { href: "#faq", label: "FAQs", isContact: false, mobileOnly: false },
    { href: "#contact", label: "Get in Quote", isContact: true, mobileOnly: false },
  ].map((link) => ({
    ...link,
    href: isHomePage ? link.href : `/${link.href}`,
  }));
```

- [ ] **Step 3 — Filter the desktop nav to exclude `mobileOnly` items**

Find this line (currently around line 64):
```tsx
          <ul className="hidden md:flex items-center space-x-8 text-sm font-semibold">
            {navLinks.map((link) => (
```

Replace with:
```tsx
          <ul className="hidden md:flex items-center space-x-6 text-sm font-semibold">
            {navLinks.filter((link) => !link.mobileOnly).map((link) => (
```

(Two changes on these lines: `space-x-8` → `space-x-6` so 7 items fit comfortably, and the `.filter(...)` call so Tools is excluded from desktop.)

- [ ] **Step 4 — Leave the mobile menu render untouched**

The mobile menu loop (around line 107) currently iterates `navLinks.map(...)` and renders all entries. It should stay as-is — that way Tools remains accessible on mobile.

Verify the mobile menu still renders all 8 entries:
```bash
grep -n "navLinks.map" src/components/layout/Header.tsx
```
Expected: one match, inside the `mobile-menu` block. (The desktop block now uses `.filter(...).map(...)`.)

- [ ] **Step 5 — Run lint and build**

Run:
```bash
npm run lint && npx next build
```
Expected: both pass.

- [ ] **Step 6 — Commit**

```bash
git add src/components/layout/Header.tsx
git commit -m "$(cat <<'EOF'
feat(header): add Product + Solutions nav, drop Tools from desktop

Desktop nav (7 items): Product · About · Solutions · Services ·
Projects · FAQs · Get in Quote. "Tools" is marked mobileOnly so it
stays accessible in the mobile menu (8 total) without crowding the
desktop bar. Desktop spacing tightened to space-x-6 to fit 7 items
cleanly.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 13 — Sharpen `softwareAppSchema` in `src/app/layout.tsx`

**Files:**
- Modify: `src/app/layout.tsx` (only the `softwareAppSchema` constant — no other edits)

Per the spec's SEO section, repoint the existing `softwareAppSchema` so it specifically describes Dreamlytix School with the 8-module `featureList`.

- [ ] **Step 1 — Locate the `softwareAppSchema` block**

Run:
```bash
grep -n "softwareAppSchema" src/app/layout.tsx
```
Expected: 3 matches — the const declaration (around line 420), and two references in the JSX `<script>` tag. We only modify the declaration.

- [ ] **Step 2 — Replace the `softwareAppSchema` constant**

Find this block (currently lines 420–445):
```ts
const softwareAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Dreamlytix Management Software",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, Android",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
    description: "Free demo available",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "50",
    bestRating: "5",
    worstRating: "1",
  },
  description:
    "Cloud-based management software with custom admin panels, billing, attendance tracking, reporting & mobile apps for businesses and institutions in India.",
  url: siteUrl,
  provider: {
    "@id": `${siteUrl}/#organization`,
  },
};
```

Replace with:
```ts
const softwareAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Dreamlytix School",
  applicationCategory: "EducationApplication",
  operatingSystem: "Android, iOS, Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
    description: "Free demo available",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "50",
    bestRating: "5",
    worstRating: "1",
  },
  description:
    "Cloud-based school management platform with attendance tracking, exam management, notices, bus tracking, and a white-label parent app — built for schools and institutions in India.",
  featureList: [
    "Attendance tracking",
    "Bus tracking",
    "Exams and results",
    "Notices and announcements",
    "Teacher and staff management",
    "Student and parent management",
    "Daily tasks and homework",
    "Achievements tracking",
  ],
  url: siteUrl,
  provider: {
    "@id": `${siteUrl}/#organization`,
  },
};
```

- [ ] **Step 3 — Confirm nothing else in `layout.tsx` was modified**

Run:
```bash
git diff src/app/layout.tsx | head -80
```
Expected diff: only inside the `softwareAppSchema` constant. No changes to `metadata`, `organizationSchema`, `localBusinessSchema`, `websiteSchema`, `webPageSchema`, `faqSchema`, `serviceSchema`, `breadcrumbSchema`, `siteNavigationSchema`, `RootLayout`, or any imports.

- [ ] **Step 4 — Run lint and build**

Run:
```bash
npm run lint && npx next build
```
Expected: both pass.

- [ ] **Step 5 — Commit**

```bash
git add src/app/layout.tsx
git commit -m "$(cat <<'EOF'
feat(seo): sharpen softwareAppSchema for Dreamlytix School

Repoints the SoftwareApplication JSON-LD specifically at Dreamlytix
School: name, applicationCategory (EducationApplication), platforms
(Android, iOS, Web), updated description, and an 8-item featureList
matching the bento modules. No other layout.tsx changes.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 14 — Final verification (lint + build + dev-server smoke test)

**Files:** none modified

Validate that every acceptance criterion in the spec is met.

- [ ] **Step 1 — Lint clean**

Run:
```bash
npm run lint
```
Expected: passes with no warnings.

- [ ] **Step 2 — Full build clean**

Run:
```bash
npx next build
```
Expected: build completes; the `/` route is statically generated; no TypeScript or Next.js errors.

- [ ] **Step 3 — Verify scope guardrails (no unintended file changes)**

Run:
```bash
git log --name-only --pretty=format: c3ffe6a..HEAD | sort -u | grep -v '^$'
```
Expected output should contain only these paths:
```
docs/superpowers/plans/2026-05-30-school-product-section.md
docs/superpowers/specs/2026-05-30-school-product-section-design.md
public/images/school-product/login.png
src/app/layout.tsx
src/app/page.tsx
src/components/layout/Header.tsx
src/components/sections/SchoolProduct/ModuleTile.tsx
src/components/sections/SchoolProduct/PhoneFrame.tsx
src/components/sections/SchoolProduct/SchoolProduct.tsx
src/components/sections/SchoolProduct/WhiteLabelBand.tsx
src/components/sections/SchoolProduct/data.ts
src/components/sections/Solutions/SolutionCard.tsx
src/components/sections/Solutions/Solutions.tsx
src/components/sections/Solutions/data.ts
```

If any other file is listed, you broke a non-goal — revert that file before finishing.

- [ ] **Step 4 — Start the dev server and smoke-test in a browser**

Run (in a separate terminal or as a background process):
```bash
npm run dev
```
Expected: server starts on `http://localhost:3000`. Open it in a browser and verify visually:

1. The page order, from top to bottom, is: Hero → **Dreamlytix School** → Implementation → **Solutions** → Services → Portfolio → TechStack → FAQ → Contact.
2. In the SchoolProduct section:
   - The phone frame on the right shows the Green View Academy login screen.
   - The phone gently floats (Y-axis bob).
   - The bento grid below renders 8 tiles with the layout `Attendance (2×2) + Bus Tracking (2×2) / Exams (2×1) + Notices (2×1) / Teachers + Students + Daily Tasks + Achievements (1×1 each)` on desktop.
   - The Attendance tile shows a progress ring; Bus Tracking shows a dashed route line.
   - White-label band displays three tinted phone silhouettes.
   - Stats row reads `8 Core Modules · iOS + Android · White-label · 99.9%`.
   - Both "Book a Demo" CTAs scroll the page to `#contact`.
3. In the Solutions section:
   - The hero card "School Management SaaS" spans 2 columns on lg.
   - The "Explore Dreamlytix School →" link on the hero card jumps back to the product section.
   - The "AI Automation & Assistants" card shows the `New · 2026` pill in the top-right corner.
   - The 5 cards lay out as 1+1 on top, 3 on the bottom (lg) and as 2+2+1 on tablet.
4. Header navigation (desktop):
   - Items in order: `Product · About · Solutions · Services · Projects · FAQs · Get in Quote`.
   - `Tools` is NOT visible on desktop.
   - All anchors scroll correctly to their target sections.
5. Header navigation (mobile — narrow the window or use devtools):
   - Hamburger menu opens, showing 8 items including `Tools`.
6. Reduced-motion test: enable the OS "Reduce motion" setting, hard-reload the page. The phone should no longer float, scroll-in animations should be effectively instant, and no jarring motion should occur. (Disable the OS setting after testing.)
7. Inspect the page source: a `<script type="application/ld+json">` tag should contain `"name":"Dreamlytix School"`, `"applicationCategory":"EducationApplication"`, and the 8-item `featureList`.

- [ ] **Step 5 — Stop the dev server**

Press Ctrl-C in the terminal running `npm run dev` (or kill the background process).

- [ ] **Step 6 — No new dependencies sanity check**

Run:
```bash
git diff c3ffe6a..HEAD -- package.json package-lock.json
```
Expected: empty output. If anything is shown, revert (`git checkout c3ffe6a -- package.json package-lock.json`) and reinstall — we must not introduce new dependencies for this feature.

- [ ] **Step 7 — Final summary commit (optional, only if there's anything left to commit)**

If `git status` shows no pending changes after Task 13, you're done — no extra commit needed. If anything dangling appeared during verification (e.g., a stray `.next` artifact accidentally tracked), revert it and verify again.

Final verification complete when all checklist items above pass.

---

## Implementation summary

After all 14 tasks, the repo contains:

- **New files (10 source + 1 asset + 1 plan):**
  - `public/images/school-product/login.png`
  - `src/components/sections/SchoolProduct/data.ts`
  - `src/components/sections/SchoolProduct/PhoneFrame.tsx`
  - `src/components/sections/SchoolProduct/ModuleTile.tsx`
  - `src/components/sections/SchoolProduct/WhiteLabelBand.tsx`
  - `src/components/sections/SchoolProduct/SchoolProduct.tsx`
  - `src/components/sections/Solutions/data.ts`
  - `src/components/sections/Solutions/SolutionCard.tsx`
  - `src/components/sections/Solutions/Solutions.tsx`
  - `docs/superpowers/plans/2026-05-30-school-product-section.md`
- **Modified files (3):**
  - `src/app/page.tsx` — added 2 static imports and 2 JSX sections
  - `src/components/layout/Header.tsx` — nav array updated, desktop filter added, spacing tightened
  - `src/app/layout.tsx` — `softwareAppSchema` constant only
- **Commits:** 13 feature commits (Tasks 1–13) on top of `c3ffe6a`.
- **No new dependencies.** No edits to Hero, Implementation, Services, Portfolio, TechStack, FAQ, Contact, Footer, MotionProvider, WhatsAppButton, AnimatedBackground, `next.config.ts`, `tsconfig.json`, `globals.css`, ESLint config, or CI workflow.
