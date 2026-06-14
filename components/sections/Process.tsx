"use client";

import { motion } from "framer-motion";
import { Search, Pencil, Rocket, TrendingUp } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Understand",
    description:
      "We spend time understanding your business — what's working, what isn't, and where the biggest opportunities are. No assumptions, no templates.",
    duration: "1–2 weeks",
    deliverable: "A ranked list of your biggest opportunities",
  },
  {
    number: "02",
    icon: Pencil,
    title: "Plan",
    description:
      "We produce a clear plan with defined costs, timelines, and expected returns. You see exactly what you're getting before anything starts.",
    duration: "2–4 weeks",
    deliverable: "A costed plan with expected return",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Deliver",
    description:
      "We build and implement with your team alongside us — so you stay in control and your people are confident running things after we leave.",
    duration: "Ongoing",
    deliverable: "Working solutions, live in your business",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Measure",
    description:
      "We track the results against what we promised and stay accountable until you're satisfied. No disappearing after the invoice is paid.",
    duration: "2–4 weeks",
    deliverable: "Proof of the return on your investment",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-ice" aria-labelledby="process-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 — How We Work"
          title="Clear steps. No surprises. Results you can see."
          subtitle="You'll always know where your money is going and what it's producing. Here's exactly how an engagement works."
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
                  <p className="text-sm text-slate leading-relaxed mb-4">{step.description}</p>

                  {/* What the client walks away with at this gate */}
                  <p className="text-xs font-semibold text-depth mb-3 px-2">
                    <span className="block text-[10px] font-mono uppercase tracking-widest text-signal-blue/70 mb-1">
                      What you get
                    </span>
                    {step.deliverable}
                  </p>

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
