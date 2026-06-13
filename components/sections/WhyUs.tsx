"use client";

import { motion } from "framer-motion";
import { Zap, Users, LineChart, Lock } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

const differentiators = [
  {
    icon: Zap,
    title: "AI-native, not AI-adjacent",
    description:
      "We don't bolt AI onto legacy thinking. Every engagement is designed from the ground up for the AI-accelerated world — from architecture to team operating model.",
  },
  {
    icon: Users,
    title: "Senior delivery, always",
    description:
      "No bait-and-switch. The people you meet in discovery are the people who build your solution. No junior subcontracting after the SOW is signed.",
  },
  {
    icon: LineChart,
    title: "Outcome contracts available",
    description:
      "We're confident enough in our delivery to tie a portion of our fees to the results we agree on upfront. Aligned incentives make better work.",
  },
  {
    icon: Lock,
    title: "Vendor-independent advice",
    description:
      "We hold no reseller or referral agreements with cloud or SaaS vendors. Our recommendations are based purely on what's right for your problem.",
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
              title="The consultancy model is broken. We fixed it."
              subtitle="Most consultancies optimise for headcount and day rates. We optimise for your outcomes. Here's what that looks like in practice."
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
