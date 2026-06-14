"use client";

import { motion, type Variants } from "framer-motion";
import { Cloud, Brain, Settings, Database, Shield, Lightbulb, Check } from "lucide-react";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";
import { services } from "@/lib/tokens";

const iconMap: Record<string, React.ElementType> = {
  cloud: Cloud,
  ai: Brain,
  platform: Settings,
  data: Database,
  security: Shield,
  strategy: Lightbulb,
};

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-alabaster" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 — What We Do"
          title="We solve the problems that keep you up at night"
          subtitle="Whether it's runaway IT costs, slow operations, or falling behind competitors — we fix it fast and make it last."
        />

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {services.map((service) => {
            const Icon = iconMap[service.id];
            return (
              <motion.div key={service.id} variants={cardVariants}>
                <Card className="h-full group cursor-default flex flex-col">
                  <div className="w-11 h-11 rounded-xl bg-signal-blue/10 flex items-center justify-center mb-5 group-hover:bg-signal-blue/20 transition-colors duration-200">
                    <Icon className="w-5 h-5 text-sky" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-depth mb-2">{service.title}</h3>
                  <p className="text-sm text-slate leading-relaxed">{service.description}</p>
                  {/* Scannable business outcome — the result, stated plainly */}
                  <div className="mt-auto pt-5 flex items-center gap-2 text-sm font-semibold text-depth">
                    <span className="shrink-0 w-5 h-5 rounded-full bg-electric-teal/15 flex items-center justify-center">
                      <Check className="w-3 h-3 text-signal-blue" aria-hidden="true" />
                    </span>
                    {service.outcome}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
