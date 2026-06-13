import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ConsultationForm from "@/components/sections/ConsultationForm";

export const metadata: Metadata = {
  title: "Book a Consultation | MDC Technology Consultancy",
  description: "Start a conversation about your technology challenge. We respond within one business day.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-20 bg-alabaster min-h-screen">
        {/* Page hero */}
        <div className="bg-depth circuit-bg py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block mb-4 px-3 py-1 rounded-full border border-electric-teal/30 bg-electric-teal/10 text-electric-teal text-xs font-mono tracking-widest uppercase">
              Get in touch
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Start the conversation
            </h1>
            <p className="mt-4 text-sky/80 text-lg">
              Tell us what you&apos;re working on. We&apos;ll come back within one business day.
            </p>
          </div>
        </div>

        <ConsultationForm />
      </main>
      <Footer />
    </>
  );
}
