"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export default function Accordion({ items }: AccordionProps) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="divide-y divide-sky/20 rounded-2xl border border-sky/20 overflow-hidden">
      {items.map((item, i) => (
        <div key={i} className="bg-ice">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            className={clsx(
              "w-full flex items-center justify-between px-6 py-5 text-left",
              "text-depth font-medium hover:bg-sky/10 transition-colors duration-150",
              "focus-visible:outline-2 focus-visible:outline-electric-teal focus-visible:outline-offset-[-2px]"
            )}
          >
            <span className="pr-4">{item.question}</span>
            <ChevronDown
              className={clsx(
                "shrink-0 w-5 h-5 text-signal-blue transition-transform duration-300",
                open === i && "rotate-180"
              )}
              aria-hidden="true"
            />
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <p className="px-6 pb-5 text-slate leading-relaxed">{item.answer}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
