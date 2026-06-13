"use client";

import { motion } from "framer-motion";

// Replace with real client logos (SVG or next/image)
const logos = [
  "Meridian Group",
  "Vantage AI",
  "NorthStar Logistics",
  "Axion Financial",
  "PulseHealth",
  "ClearLayer",
  "Orbis Solutions",
  "Pinnacle Retail",
];

export default function TrustBar() {
  return (
    <section
      className="bg-alabaster border-y border-sky/15 py-10 overflow-hidden"
      aria-label="Trusted by"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <p className="text-xs font-mono tracking-[0.2em] uppercase text-slate/60">
          Trusted by technology leaders across industries
        </p>
      </div>

      {/* Marquee strip */}
      <div className="relative flex overflow-x-hidden">
        <motion.div
          className="flex gap-12 shrink-0"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          aria-hidden="true"
        >
          {[...logos, ...logos].map((name, i) => (
            <div
              key={i}
              className="shrink-0 flex items-center justify-center px-8 py-3 rounded-xl bg-ice border border-sky/20 min-w-[160px]"
            >
              <span className="text-sm font-semibold text-slate/70 whitespace-nowrap">
                {name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
