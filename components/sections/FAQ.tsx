import SectionHeader from "@/components/ui/SectionHeader";
import Accordion from "@/components/ui/Accordion";

const faqs = [
  {
    question: "How quickly will we see results?",
    answer:
      "Most clients see tangible results within 6 weeks of starting. We deliberately structure work in phases so you're not waiting months to see whether the investment was worth it.",
  },
  {
    question: "We already have an IT team — do we still need you?",
    answer:
      "Yes, and we work well alongside internal teams. We bring outside perspective, specialist skills, and senior experience your team may not have. We transfer everything we do so your team is stronger after we leave.",
  },
  {
    question: "Why not just use one of the big consultancies?",
    answer:
      "Big firms charge premium rates and often staff projects with their most junior people. With MDC, the experts you meet are the experts who do the work — and we tie part of our fee to results, not just time spent.",
  },
  {
    question: "What happens in the first call?",
    answer:
      "A straightforward 45-minute conversation about your situation. We'll ask questions, share our initial thinking, and tell you honestly whether we're the right fit. No hard sell — if we're not right for you, we'll tell you.",
  },
  {
    question: "Do we have to commit to a long contract?",
    answer:
      "No. We work in defined phases with clear deliverables at each stage. You can assess the value after each phase before deciding to continue. Most clients stay because the results speak for themselves.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-alabaster" aria-labelledby="faq-heading">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="08 — FAQ"
          title="Questions we hear from CEOs"
          subtitle="Still unsure? Email us at hello@mdc.co — we respond the same day."
        />
        <Accordion items={faqs} />
      </div>
    </section>
  );
}
