"use client";

import { m } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Solution } from "./data";

type SolutionCardProps = {
  readonly solution: Solution;
  readonly index: number;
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
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:bg-white/[0.07] ${isHero ? "md:col-span-2 lg:col-span-2" : ""}`}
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
