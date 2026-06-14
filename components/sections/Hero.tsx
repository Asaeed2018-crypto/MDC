"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-depth circuit-bg"
      aria-label="Hero"
    >
      {/* Gradient mesh */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] rounded-full bg-signal-blue/15 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-electric-teal/8 blur-[100px]" />
      </div>

      {/* Animated SVG arc / AI motif */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-30"
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Circuit-style arcs */}
        <motion.path
          d="M-100 450 Q360 100 720 450 Q1080 800 1540 450"
          fill="none"
          stroke="#5BA3F5"
          strokeWidth="1"
          strokeDasharray="8 16"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
        />
        <motion.path
          d="M-100 350 Q360 700 720 350 Q1080 0 1540 350"
          fill="none"
          stroke="#1666C2"
          strokeWidth="1"
          strokeDasharray="4 20"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.4 }}
          transition={{ duration: 3, ease: "easeOut", delay: 0.5 }}
        />
        {/* Data nodes */}
        {[
          [240, 200], [720, 130], [1080, 300], [520, 680], [980, 700],
        ].map(([cx, cy], i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy={cy}
            r="3"
            fill="#00E5FF"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.7 }}
            transition={{ delay: 1 + i * 0.15, duration: 0.4 }}
          />
        ))}
        {/* Connector lines */}
        <motion.line x1="240" y1="200" x2="520" y2="680" stroke="#5BA3F5" strokeWidth="0.5" opacity="0.3"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 1.5 }} />
        <motion.line x1="720" y1="130" x2="980" y2="700" stroke="#5BA3F5" strokeWidth="0.5" opacity="0.3"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 1.7 }} />
        <motion.line x1="1080" y1="300" x2="980" y2="700" stroke="#1666C2" strokeWidth="0.5" opacity="0.3"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 1.9 }} />
      </svg>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="inline-block mb-6 px-4 py-1.5 rounded-full border border-electric-teal/30 bg-electric-teal/10 text-electric-teal text-xs font-mono font-semibold tracking-[0.2em] uppercase">
            Technology Consultancy for Leaders
          </span>
        </motion.div>

        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl font-bold text-white text-balance leading-[1.08] tracking-tight"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
        >
          Stop losing ground to{" "}
          <span className="relative inline-block">
            <span className="text-electric-teal teal-text-glow">faster competitors</span>
            <motion.span
              className="absolute -bottom-1 left-0 right-0 h-0.5 bg-electric-teal/60 rounded-full"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              style={{ originX: 0 }}
            />
          </span>
        </motion.h1>

        <motion.p
          className="mt-8 text-lg sm:text-xl text-sky/90 max-w-2xl mx-auto leading-relaxed text-balance"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.25 }}
        >
          AI is reshaping every industry. We help business leaders cut costs, move faster, and
          make smarter decisions — without needing to become technology experts themselves.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
        >
          <Link href="/contact">
            <Button variant="primary" size="lg" className="gap-2">
              Book a Consultation
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Button>
          </Link>
          <a href="#services">
            <Button variant="ghost" size="lg">
              See How We Help
            </Button>
          </a>
        </motion.div>

        {/* Outcome proof-points — lead with results, above the fold */}
        <motion.dl
          className="mt-14 grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.55 }}
        >
          {[
            { value: "$47M+", label: "Saved for clients" },
            { value: "120+", label: "Projects delivered" },
            { value: "6 wks", label: "To first results" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <dt className="text-2xl sm:text-3xl font-bold font-mono text-electric-teal tabular-nums">
                {stat.value}
              </dt>
              <dd className="mt-1 text-xs sm:text-sm text-sky/70">{stat.label}</dd>
            </div>
          ))}
        </motion.dl>

        {/* Scroll cue */}
        <motion.div
          className="mt-14 flex flex-col items-center gap-2 text-white/30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <span className="text-xs tracking-widest uppercase font-mono">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <ChevronDown className="w-5 h-5" aria-hidden="true" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
