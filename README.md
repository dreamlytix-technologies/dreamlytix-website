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
│   │   ├── api/
│   │   │   └── contact/route.ts       # Contact form (Nodemailer + rate limit)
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
│       │   ├── Testimonials/Testimonials.tsx
│       │   ├── FAQ/FAQ.tsx
│       │   └── Contact/Contact.tsx
│       │
│       └── ui/                        # Shared UI primitives
│           ├── AnimatedBackground.tsx
│           ├── MotionProvider.tsx     # Framer Motion LazyMotion boundary
│           └── WhatsAppButton.tsx
│
├── docs/
│   └── superpowers/                   # Design specs & implementation plans
│       ├── specs/                     # Feature design specs
│       └── plans/                     # Step-by-step implementation plans
│
├── .github/workflows/ci.yml           # Lint + build on push/PR to main
├── CLAUDE.md                          # Project guidance for AI agents
├── eslint.config.mjs                  # ESLint 9 (flat config)
├── next.config.ts                     # Security headers, image optimization
├── postcss.config.mjs                 # Tailwind 4 via @tailwindcss/postcss
├── tsconfig.json                      # Strict TS, @/* → src/* path alias
├── package.json                       # Scripts: dev, build, start, lint
└── .env.example                       # SMTP_EMAIL / SMTP_PASSWORD template
```

**Path alias:** `@/*` resolves to `./src/*` (configured in `tsconfig.json`).

**Section render order on the home page** (`src/app/page.tsx`):
`Hero → Implementation → Solutions → SchoolProduct → Services → Portfolio → TechStack → FAQ → Contact`. Hero, Implementation, Solutions, SchoolProduct, and Services are statically imported; the rest use `next/dynamic` for code splitting.

---

### 📫 Contact

For collaboration or inquiries, reach out at **info@dreamlytix.com** (placeholder).

---

© 2025 Dreamlytix. All rights reserved.
