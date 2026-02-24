"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";

const footerLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms and Conditions", href: "/terms" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-border bg-card/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left side - Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-foreground/60">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-primary transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Center - Copyright */}
          <div className="text-sm text-foreground/40">
            © {new Date().getFullYear()} Bitcoin Association Switzerland
          </div>

          {/* Right side - Back to top */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-sm text-foreground/60 hover:text-primary transition-colors duration-200"
          >
            <span>Back to Top</span>
            <div className="p-1.5 rounded-full border border-border group-hover:border-primary group-hover:bg-primary/10 transition-all">
              <ArrowUp className="h-3.5 w-3.5" />
            </div>
          </button>
        </div>
      </div>

      {/* Decorative bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
    </footer>
  );
}
