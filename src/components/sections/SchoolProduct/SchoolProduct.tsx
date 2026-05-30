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
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-2 gap-4 md:grid-cols-4"
          >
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
          </m.div>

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
