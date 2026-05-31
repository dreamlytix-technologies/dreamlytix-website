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
            Logo, colors, school name — we configure the entire app to feel like
            your institution&apos;s own product. Teachers/Parents download{" "}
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
