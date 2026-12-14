# 🌙 Dreamlytix

**You Dream, We Build.**

Dreamlytix is an emerging IT services company dedicated to turning ideas into scalable digital solutions.  
We specialize in building modern web applications, enterprise tools, and data-driven products that help businesses grow smarter and faster.

---

### 🚀 Vision

To bridge the gap between _dreams and technology_ by crafting reliable, innovative, and user-centric software solutions.

---

### 💡 What We Do

- Web & Mobile App Development
- UI/UX Design
- Cloud & DevOps Solutions
- Data Analytics & Automation
- IT Consulting & Product Strategy

---

### 🛠️ Tech Stack (Planned)

- **Frontend:** React, Next.js, Tailwind CSS
- **Backend:** Node.js, Express, MongoDB
- **Tools:** Docker, AWS, CI/CD, GitHub Actions

---

### 📁 Project Structure

```text
dreamlytix-web/
├── public/                            # Static assets served at /
│   ├── images/
│   │   ├── hero-logo.png
│   │   ├── founder.jpg
│   │   └── school-product/
│   │       └── login.png              # Dreamlytix School app screenshot
│   └── manifest.json                  # PWA manifest
│
├── src/
│   ├── app/                           # Next.js 16 App Router
│   │   ├── privacy-policy/page.tsx
│   │   ├── terms-and-conditions/page.tsx
│   │   ├── layout.tsx                 # Root layout, metadata, JSON-LD schemas
│   │   ├── page.tsx                   # Home (composes all sections)
│   │   ├── globals.css                # Tailwind 4 + custom utilities/animations
│   │   ├── opengraph-image.tsx        # Dynamic OG image
│   │   ├── robots.ts                  # robots.txt
│   │   └── sitemap.ts                 # sitemap.xml
│   │
│   └── components/
│       ├── layout/
│       │   └── Header.tsx             # Fixed nav + mobile menu
│       │
│       ├── sections/                  # Page sections, each in its own folder
│       │   ├── Hero/Hero.tsx
│       │   ├── Implementation/Implementation.tsx
│       │   ├── Solutions/             # 5 service categories
│       │   │   ├── Solutions.tsx
│       │   │   ├── SolutionCard.tsx
│       │   │   └── data.ts
│       │   ├── SchoolProduct/         # Flagship product spotlight
│       │   │   ├── SchoolProduct.tsx
│       │   │   ├── PhoneFrame.tsx
│       │   │   ├── ModuleTile.tsx
│       │   │   ├── WhiteLabelBand.tsx
│       │   │   └── data.ts
│       │   ├── Services/Services.tsx  # Website + Admin + Mobile bundle (tabs)
│       │   ├── Portfolio/Portfolio.tsx
│       │   ├── TechStack/TechStack.tsx
│       │   ├── FAQ/FAQ.tsx
│       │   └── Contact/Contact.tsx
│       │
│       └── ui/                        # Shared UI primitives
│           ├── AnimatedBackground.tsx
│           ├── MotionProvider.tsx     # Framer Motion LazyMotion boundary
│           └── WhatsAppButton.tsx
│
├── CLAUDE.md                          # Project guidance for AI agents
├── eslint.config.mjs                  # ESLint 9 (flat config)
├── next.config.ts                     # Security headers, image optimization
├── postcss.config.mjs                 # Tailwind 4 via @tailwindcss/postcss
├── tsconfig.json                      # Strict TS, @/* → src/* path alias
└── package.json                       # Scripts: dev, build, start, lint
```

**Path alias:** `@/*` resolves to `./src/*` (configured in `tsconfig.json`).

**Section render order on the home page** (`src/app/page.tsx`):
`Hero → Implementation → Solutions → SchoolProduct → Services → Portfolio → TechStack → FAQ → Contact`. Hero, Implementation, Solutions, SchoolProduct, and Services are statically imported; Portfolio, TechStack, FAQ, and Contact use `next/dynamic` for code splitting.

---

### ⚙️ Environment variables

No `.env` file is committed. Create `.env.local` for local work and set the same names in
Railway for the deployed site. Both are optional — the site builds and runs without them.

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Web3Forms access key for the contact form. The form reports it is unavailable when unset. |
| `VITE_GA_MEASUREMENT_ID` | Google Analytics 4 measurement ID (`G-…`). Read server-side in `layout.tsx`; analytics is skipped when unset. |

Adding a script, font, image host or API means allowing it in the
Content-Security-Policy in `next.config.ts`, or the browser will block it.

### 📫 Contact

For collaboration or inquiries, reach out at **info@dreamlytix.com**.

---

© 2025 Dreamlytix. All rights reserved.
