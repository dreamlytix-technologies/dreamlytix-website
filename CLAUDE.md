# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
npm run dev          # Start dev server (uses --webpack flag)
npm run build        # Production build (uses --webpack flag)
npm run start        # Start production server
npm run lint         # Run ESLint (flat config, ESLint 9 — invokes `eslint` directly, not `next lint`)
```

GitHub Actions (`.github/workflows/ci.yml`) runs lint, `tsc --noEmit` and the build on every pull request and push to `main`. Railway builds and deploys `main` automatically, so a red CI run means a broken deploy — fix it before merging.

## Architecture

This is a **Next.js 16 App Router** marketing website for Dreamlytix (school management software company), built with **React 19**, **TypeScript 5** (strict), and **Tailwind CSS 4**.

### Path Alias

`@/*` maps to `./src/*` (configured in tsconfig.json).

### Source Layout

- `src/app/` — App Router pages, layouts, API routes, SEO files (robots.ts, sitemap.ts, opengraph-image.tsx)
- `src/components/sections/` — Page sections, each in its own folder (Hero, Services, Implementation, Portfolio, TechStack, FAQ, Contact)
- `src/components/layout/` — Header and Footer
- `src/components/ui/` — Shared UI components (AnimatedBackground, MotionProvider, WhatsAppButton)

### Page Structure

The home page (`src/app/page.tsx`) composes all section components. Hero, Implementation, Solutions, SchoolProduct, and Services are statically imported; Portfolio, TechStack, FAQ, and Contact use `next/dynamic` for code splitting.

Additional pages: `/privacy-policy`, `/terms-and-conditions`.

### Client vs Server Components

- **Server components:** Root layout (`layout.tsx`) handles metadata and structured data (multiple JSON-LD schemas)
- **Client components:** All interactive components use `"use client"` — Header, Footer, all sections, UI components
- `MotionProvider` wraps the app to provide Framer Motion's `LazyMotion` with `domAnimation` features

### Styling

Tailwind CSS 4 via PostCSS (no tailwind.config — uses CSS-first configuration). Custom animations and glassmorphism utilities are defined in `src/app/globals.css`. The site uses a dark theme by default.

### Key Libraries

- **Framer Motion** — Page animations, wrapped via `MotionProvider` using `LazyMotion`
- **Lucide React** — Icons (both are configured for optimized imports in next.config.ts)

### Security Headers

Comprehensive security headers (CSP, HSTS, X-Frame-Options, etc.) are configured in `next.config.ts` via the `headers()` function.

## Git Conventions

- Branch: `main` is the integration branch, and Railway auto-deploys every push to it.
- Commit messages follow conventional commits format: `feat:`, `fix:`, `chore:`, `refactor:`
