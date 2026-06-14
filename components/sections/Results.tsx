"use client";

import SectionHeader from "@/components/ui/SectionHeader";
import StatBlock from "@/components/ui/StatBlock";

const stats = [
  { value: "47", prefix: "$", suffix: "M+", label: "Client cost savings delivered" },
  { value: "120", suffix: "+", label: "Projects delivered on time" },
  { value: "6", suffix: " wks", label: "Average time-to-first-value" },
  { value: "98", suffix: "%", label: "Client satisfaction score" },
];

export default function Results() {
  return (
    <section id="results" className="py-24 bg-depth circuit-bg" aria-labelledby="results-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 — Our Impact"
          title="Real results for real businesses"
          subtitle="We measure success the same way you do — in money saved, time recovered, and growth unlocked."
          light
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat) => (
            <StatBlock
              key={stat.label}
              value={stat.value}
              prefix={stat.prefix}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>

        {/* Divider accent */}
        <div className="mt-20 h-px bg-gradient-to-r from-transparent via-electric-teal/30 to-transparent" aria-hidden="true" />

        <p className="mt-8 text-center text-sm text-sky/60 font-mono">
          Based on aggregate project outcomes 2020–2025
        </p>
      </div>
    </section>
  );
}
