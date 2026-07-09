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
            <span>Solutions</span>
          </div>
          <h2
            id="solutions-heading"
            className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl"
          >
            Five{" "}
            <span className="bg-linear-to-r from-violet-400 via-fuchsia-400 to-blue-400 bg-clip-text text-transparent">
              practices
            </span>
            {", One purpose."}
          </h2>
          <p className="mx-auto mt-4 max-w-5xl text-sm text-white/55 md:text-base">
            Building digital products, intelligent systems, and transformative
            experiences for founders, enterprises, and institutions.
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
          className="mx-auto mt-14 max-w-4xl text-center text-base font-medium leading-relaxed text-white/70 md:text-lg"
        >
          Dreamlytix builds modern SaaS platforms, enterprise applications,
          mobile apps, AI-powered solutions, and education technology products
          that help organizations scale digitally.
        </m.p>
      </div>
    </section>
  );
}
