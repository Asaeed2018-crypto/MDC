"use client";

import { motion } from "framer-motion";
import { Search, Pencil, Rocket, TrendingUp } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Discover",
    description:
      "We run structured discovery workshops to map your current state, identify friction, and uncover strategic opportunities most consultancies miss.",
    duration: "1–2 weeks",
  },
  {
    number: "02",
    icon: Pencil,
    title: "Design",
    description:
      "Architecture decisions, technology selection, and a detailed delivery roadmap — built collaboratively with your team, not handed over in a PDF.",
    duration: "2–4 weeks",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Deliver",
    description:
      "Embedded delivery in short sprints with observable progress. We ship working software, not slide decks.",
    duration: "Ongoing",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Optimise",
    description:
      "Post-delivery we measure against the outcomes we committed to, tune for performance, and hand over to your team with confidence.",
    duration: "2–4 weeks",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-ice" aria-labelledby="process-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 — How We Work"
          title="A process engineered for speed and certainty"
          subtitle="Four phases. No wasted cycles. Measurable outcomes at every gate."
        />

        {/* Desktop: horizontal connector */}
        <div className="relative">
          {/* Connector line (hidden on mobile) */}
          <div
            className="absolute top-10 left-[calc(12.5%+1.5rem)] right-[calc(12.5%+1.5rem)] h-px bg-gradient-to-r from-signal-blue via-electric-teal to-signal-blue hidden lg:block"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="relative flex flex-col items-center text-center"
                >
                  {/* Step circle */}
                  <div className="relative z-10 w-20 h-20 rounded-full bg-depth border-2 border-signal-blue flex items-center justify-center mb-6 shadow-lg shadow-signal-blue/20">
                    <Icon className="w-7 h-7 text-electric-teal" aria-hidden="true" />
                  </div>

                  <span className="text-xs font-mono text-electric-teal/70 tracking-widest uppercase mb-1">
                    {step.number}
                  </span>
                  <h3 className="text-xl font-bold text-depth mb-2">{step.title}</h3>
                  <p className="text-sm text-slate leading-relaxed mb-3">{step.description}</p>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-signal-blue/10 text-signal-blue border border-signal-blue/20">
                    {step.duration}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
