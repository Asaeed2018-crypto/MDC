import SectionHeader from "@/components/ui/SectionHeader";
import Accordion from "@/components/ui/Accordion";

const faqs = [
  {
    question: "How long does a typical engagement take?",
    answer:
      "It depends on scope, but most of our engagements deliver first tangible value within 6 weeks. Full transformation programmes typically run 3–6 months. We design phases so you can evaluate before committing to later stages.",
  },
  {
    question: "Do you work with companies that already have an internal tech team?",
    answer:
      "Yes — the majority of our engagements are alongside existing engineering teams, not instead of them. We're here to add capability, velocity, and independent perspective, then transfer knowledge so your team can own the outcome.",
  },
  {
    question: "How are you different from a big-four consultancy?",
    answer:
      "Three main differences: we only staff senior engineers and architects (no junior resourcing); we hold no vendor agreements so our advice is genuinely independent; and we'll tie part of our fees to outcomes if the scope allows. Fewer PowerPoints, more working software.",
  },
  {
    question: "What does the initial consultation involve?",
    answer:
      "A 45-minute call to understand your situation and objectives. We'll come prepared with questions, and at the end you'll have a clear sense of how we'd approach the problem and whether we're the right fit. No sales pitch.",
  },
  {
    question: "Can you help with a specific phase, or do we need to engage end-to-end?",
    answer:
      "We're flexible. Some clients bring us in purely for architecture review and design; others want embedded delivery. We can scope an engagement for any phase of the technology lifecycle.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-alabaster" aria-labelledby="faq-heading">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="08 — FAQ"
          title="Common questions"
          subtitle="Anything else? Reach us at hello@mdc.co"
        />
        <Accordion items={faqs} />
      </div>
    </section>
  );
}
