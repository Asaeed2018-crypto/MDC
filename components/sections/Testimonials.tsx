"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";

const testimonials = [
  {
    result: "18 months → 11 weeks",
    quote:
      "MDC compressed our cloud migration timeline from 18 months to 11 weeks without a single production incident. The level of technical depth and commercial awareness in one team is genuinely rare.",
    name: "Sarah Okonkwo",
    title: "CTO",
    company: "Meridian Group",
    initials: "SO",
  },
  {
    result: "Millions saved on lock-in",
    quote:
      "We'd worked with three other consultancies before MDC. The difference is they actually hold an opinion — and it's usually right. They saved us from a vendor lock-in that would have cost us millions.",
    name: "James Whitfield",
    title: "VP Engineering",
    company: "Axion Financial",
    initials: "JW",
  },
  {
    result: "1,200 hours saved per quarter",
    quote:
      "The AI workflow implementation alone saved our operations team 1,200 hours in the first quarter. MDC didn't just implement — they transferred the knowledge so we could continue evolving it ourselves.",
    name: "Priya Nambiar",
    title: "Chief Operating Officer",
    company: "PulseHealth",
    initials: "PN",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-ice" aria-labelledby="testimonials-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="05 — Client Voices"
          title="What our clients say"
          subtitle="We let outcomes do the talking."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <Card className="h-full flex flex-col">
                {/* Lead with the result, not the prose */}
                <p className="text-lg font-bold text-depth mb-4 leading-snug">
                  {t.result}
                </p>
                <Quote className="w-6 h-6 text-signal-blue/40 mb-3 shrink-0" aria-hidden="true" />
                <blockquote className="flex-1">
                  <p className="text-slate text-sm leading-relaxed italic">&ldquo;{t.quote}&rdquo;</p>
                </blockquote>
                <div className="mt-6 flex items-center gap-3 pt-4 border-t border-sky/20">
                  <div className="w-10 h-10 rounded-full bg-signal-blue flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-depth">{t.name}</p>
                    <p className="text-xs text-slate">{t.title} · {t.company}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
