"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface StatBlockProps {
  value: string;
  label: string;
  prefix?: string;
  suffix?: string;
}

export default function StatBlock({ value, label, prefix = "", suffix = "" }: StatBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [displayed, setDisplayed] = useState("0");

  useEffect(() => {
    if (!isInView) return;
    const numeric = parseFloat(value.replace(/[^0-9.]/g, ""));
    if (isNaN(numeric)) { setDisplayed(value); return; }

    const duration = 1200;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * numeric;
      setDisplayed(
        numeric % 1 === 0
          ? Math.floor(current).toLocaleString()
          : current.toFixed(1)
      );
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-5xl md:text-6xl font-bold font-mono text-electric-teal teal-text-glow tabular-nums">
        {prefix}{displayed}{suffix}
      </div>
      <div className="mt-3 text-sm font-medium tracking-wide uppercase text-sky">{label}</div>
    </div>
  );
}
