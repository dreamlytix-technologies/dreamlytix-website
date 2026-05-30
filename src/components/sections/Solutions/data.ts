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
