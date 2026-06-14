"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle, AlertCircle } from "lucide-react";
import { contactSchema, type ContactFormData } from "@/lib/validators";
import { FormInput, FormTextarea, FormSelect } from "@/components/ui/FormInput";
import Button from "@/components/ui/Button";
import SectionHeader from "@/components/ui/SectionHeader";

const serviceOptions = [
  { value: "cloud", label: "Cloud Architecture" },
  { value: "ai", label: "AI Implementation" },
  { value: "platform", label: "Platform & ITSM Advisory" },
  { value: "data", label: "Data & Integration" },
  { value: "security", label: "Security & Compliance" },
  { value: "strategy", label: "Technology Strategy" },
  { value: "other", label: "Other / Not sure yet" },
];

type Status = "idle" | "loading" | "success" | "error";

export default function ConsultationForm() {
  const [status, setStatus] = useState<Status>("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("API error");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 bg-alabaster" aria-labelledby="contact-heading">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="07 — Get Started"
          title="Let's talk about your business"
          subtitle="Tell us what's slowing you down or costing you money. We'll respond within one business day with our honest take."
        />

        <div className="bg-white rounded-3xl border border-sky/20 shadow-xl shadow-sky/5 p-8 md:p-12">
          {status === "success" ? (
            <div className="flex flex-col items-center gap-4 py-12 text-center">
              <CheckCircle className="w-14 h-14 text-electric-teal" aria-hidden="true" />
              <h3 className="text-2xl font-bold text-depth">Message received</h3>
              <p className="text-slate max-w-sm">
                Thanks for reaching out. We&apos;ll review your request and get back to you within one business day.
              </p>
              <Button
                variant="secondary"
                size="md"
                className="mt-4"
                onClick={() => setStatus("idle")}
              >
                Send another message
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              aria-label="Consultation request form"
            >
              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-center gap-3 mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700"
                >
                  <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <p className="text-sm">
                    Something went wrong. Please try again or email us directly at{" "}
                    <a href="mailto:hello@mdc.co" className="underline">hello@mdc.co</a>.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <FormInput
                  id="name"
                  label="Full name *"
                  placeholder="Jane Smith"
                  autoComplete="name"
                  error={errors.name?.message}
                  {...register("name")}
                />
                <FormInput
                  id="email"
                  label="Work email *"
                  type="email"
                  placeholder="jane@company.com"
                  autoComplete="email"
                  error={errors.email?.message}
                  {...register("email")}
                />
                <FormInput
                  id="company"
                  label="Company *"
                  placeholder="Acme Corp"
                  autoComplete="organization"
                  error={errors.company?.message}
                  {...register("company")}
                />
                <FormSelect
                  id="service"
                  label="Service of interest *"
                  options={serviceOptions}
                  error={errors.service?.message}
                  {...register("service")}
                />
                <FormTextarea
                  id="message"
                  label="Tell us about your challenge *"
                  placeholder="Describe your current situation, what you're trying to achieve, and any constraints we should know about…"
                  error={errors.message?.message}
                  className="sm:col-span-2"
                  {...register("message")}
                />
              </div>

              <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={status === "loading"}
                  className="w-full sm:w-auto"
                >
                  {status === "loading" ? "Sending…" : "Send enquiry"}
                </Button>
                <p className="text-xs text-slate/60">
                  No jargon. No obligation. Just an honest conversation about whether we can help.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
