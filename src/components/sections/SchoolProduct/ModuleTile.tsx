"use client";

import { m } from "framer-motion";
import type { Module } from "./data";

type ModuleTileProps = {
  readonly module: Module;
  readonly index: number;
};

const sizeClasses: Record<Module["size"], string> = {
  large: "md:col-span-1 lg:col-span-3 lg:row-span-2",
  medium: "md:col-span-1 lg:col-span-2 lg:row-span-1",
  standard: "md:col-span-1 lg:col-span-2 lg:row-span-1",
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
      <m.circle
        cx="50"
        cy="50"
        r="40"
        stroke="url(#school-ring-grad)"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
        strokeDasharray="251.2"
        initial={{ strokeDashoffset: 251.2 }}
        whileInView={{ strokeDashoffset: 50 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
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
