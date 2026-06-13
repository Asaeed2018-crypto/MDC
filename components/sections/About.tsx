"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

const team = [
  {
    initials: "AL",
    name: "Alex Lawson",
    title: "Founder & Managing Director",
    bio: "15 years leading technology transformation at FTSE 100 firms and high-growth scale-ups. Previously engineering director at [Company].",
    colour: "bg-signal-blue",
  },
  {
    initials: "MK",
    name: "Maya Krishnan",
    title: "Head of AI & Data",
    bio: "Former ML lead at [Company]. Specialises in bringing enterprise AI from proof-of-concept to production at scale.",
    colour: "bg-slate",
  },
  {
    initials: "TW",
    name: "Thomas Walcott",
    title: "Cloud Architecture Lead",
    bio: "AWS Distinguished Solutions Architect. Designed cloud migrations across financial services, logistics, and healthcare.",
    colour: "bg-sky",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-depth circuit-bg" aria-labelledby="about-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">
          <SectionHeader
            eyebrow="06 — About MDC"
            title="Built by practitioners, not pitch artists"
            align="left"
            light
          />
          <div>
            <p className="text-sky/80 leading-relaxed mb-6">
              MDC was founded on a single conviction: that the technology consultancy model needed
              disrupting as much as the industries it serves. We built a firm of senior practitioners
              who have shipped real products, led engineering organisations, and made the hard
              technology decisions — not just advised on them from the outside.
            </p>
            <p className="text-sky/60 leading-relaxed mb-8">
              We&apos;re deliberately boutique. We take on a limited number of engagements at any given
              time so that every client gets our best thinking and our most experienced people.
            </p>
            <Link href="/contact">
              <Button variant="primary" size="md">
                Work with us
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Team grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/8 transition-colors duration-200"
            >
              <div className={`w-14 h-14 rounded-full ${member.colour} flex items-center justify-center text-white font-bold text-lg mb-4`}>
                {member.initials}
              </div>
              <h3 className="font-semibold text-white mb-0.5">{member.name}</h3>
              <p className="text-xs text-electric-teal/80 font-mono mb-3">{member.title}</p>
              <p className="text-sm text-sky/70 leading-relaxed">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
