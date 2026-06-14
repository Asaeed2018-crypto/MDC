import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Twitter } from "lucide-react";

const footerLinks = {
  Services: [
    "Cloud Architecture",
    "AI Implementation",
    "Platform & ITSM",
    "Data & Integration",
    "Security & Compliance",
    "Technology Strategy",
  ],
  Company: ["About Us", "Our Process", "Case Studies", "Careers", "Press"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

export default function Footer() {
  return (
    <footer className="bg-depth circuit-bg" role="contentinfo">
      {/* Top border accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-electric-teal/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4" aria-label="MDC home">
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <rect width="36" height="36" rx="8" fill="#1666C2" />
                <path d="M8 26 L14 10 L18 20 L22 10 L28 26" stroke="#00E5FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              </svg>
              <span className="text-xl font-bold text-white">MDC</span>
            </Link>
            <p className="text-sky/80 text-sm leading-relaxed max-w-xs mb-6">
              We help business leaders use technology to cut costs, move faster, and outpace the competition.
              Plain language. Real results.
            </p>

            {/* Contact info */}
            <address className="not-italic space-y-2">
              <a
                href="mailto:hello@mdc.co"
                className="flex items-center gap-2 text-sm text-white/60 hover:text-electric-teal transition-colors"
              >
                <Mail className="w-4 h-4 text-sky" aria-hidden="true" />
                hello@mdc.co
              </a>
              <a
                href="tel:+442012345678"
                className="flex items-center gap-2 text-sm text-white/60 hover:text-electric-teal transition-colors"
              >
                <Phone className="w-4 h-4 text-sky" aria-hidden="true" />
                +44 (0)20 1234 5678
              </a>
              <span className="flex items-center gap-2 text-sm text-white/60">
                <MapPin className="w-4 h-4 text-sky" aria-hidden="true" />
                London, United Kingdom
              </span>
            </address>

            {/* Social */}
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                aria-label="MDC on LinkedIn"
                className="w-9 h-9 rounded-lg bg-white/8 border border-white/10 flex items-center justify-center text-white/60 hover:text-electric-teal hover:border-electric-teal/40 transition-all duration-150"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#"
                aria-label="MDC on X / Twitter"
                className="w-9 h-9 rounded-lg bg-white/8 border border-white/10 flex items-center justify-center text-white/60 hover:text-electric-teal hover:border-electric-teal/40 transition-all duration-150"
              >
                <Twitter className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h3 className="text-xs font-mono font-semibold tracking-[0.15em] uppercase text-electric-teal/80 mb-4">
                {group}
              </h3>
              <ul className="space-y-2" role="list">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/60 hover:text-white transition-colors duration-150"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} MDC Technology Consultancy Ltd. All rights reserved.
          </p>
          <p className="text-xs text-white/30 font-mono">
            Built with precision. Delivered with confidence.
          </p>
        </div>
      </div>
    </footer>
  );
}
