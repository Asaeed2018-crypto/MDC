"use client";

import { motion } from "framer-motion";
import { Zap, Users, LineChart, Lock } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

const differentiators = [
  {
    icon: Zap,
    title: "We speak business, not jargon",
    description:
      "No acronyms, no technical fog. We explain everything in plain language so you can make informed decisions with confidence — not just sign off on things you don't fully understand.",
  },
  {
    icon: Users,
    title: "You get our best people, every time",
    description:
      "The experts you meet at the start are the people who do the work. We never hand projects to junior staff once the contract is signed.",
  },
  {
    icon: LineChart,
    title: "We put our fees on the line",
    description:
      "We're confident enough in our results to tie part of our payment to the outcomes we agree upfront. If we don't deliver, you don't pay in full.",
  },
  {
    icon: Lock,
    title: "Advice you can trust",
    description:
      "We have no deals with technology vendors. When we recommend a solution, it's because it's right for your business — not because we earn a commission.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-alabaster" aria-labelledby="why-us-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: header */}
          <div>
            <SectionHeader
              eyebrow="04 — Why MDC"
              title="A consultancy that works for you, not against you."
              subtitle="Most consultancies bill by the hour and drag projects out. We do the opposite — and we've built our business model to prove it."
              align="left"
            />
          </div>

          {/* Right: differentiator list */}
          <div className="space-y-8">
            {differentiators.map((d, i) => {
              const Icon = d.icon;
              return (
                <motion.div
                  key={d.title}
                  className="flex gap-5"
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="shrink-0 w-10 h-10 rounded-xl bg-signal-blue/10 flex items-center justify-center mt-0.5">
                    <Icon className="w-5 h-5 text-sky" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-depth mb-1">{d.title}</h3>
                    <p className="text-sm text-slate leading-relaxed">{d.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
