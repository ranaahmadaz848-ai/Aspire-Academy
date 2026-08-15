"use client";

import Link from "next/link";
import { useState } from "react";
import { GraduationCap, Menu, X } from "lucide-react";

const navLinks = [
  { href: "/universities", label: "University Finder" },
  { href: "/merit-calculator", label: "Merit Calculator" },
  { href: "/scholarships", label: "Scholarships" },
  { href: "/exams", label: "Exams & Guides" },
  { href: "/counselor", label: "AI Counselor" },
  { href: "/blog", label: "Blog" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <div className="sticky top-0 z-50">
      <div className="bg-navy text-paper text-sm px-4 py-2 flex items-center justify-center text-center gap-2">
        <span>📢 Scholarship deadline alerts &amp; MDCAT updates now live.</span>
        <Link href="/exams" className="underline underline-offset-2 whitespace-nowrap">
          See updates
        </Link>
      </div>

      <header className="bg-white/95 backdrop-blur border-b border-charcoal/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="grid place-items-center w-9 h-9 rounded-lg bg-navy text-sky">
              <GraduationCap size={20} strokeWidth={2.25} />
            </span>
            <span className="font-semibold text-lg tracking-tight text-navy">
              AspireAcademy
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-[15px] text-charcoal/80">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-navy transition-colors">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-charcoal/80 hover:text-navy px-3 py-2"
            >
              Log In
            </Link>
            <Link
              href="/signup"
              className="text-sm font-medium text-navy border border-navy/20 rounded-lg px-3 py-2 hover:bg-navy/5"
            >
              Create Account
            </Link>
            <Link
              href="/signup"
              className="text-sm font-semibold text-white bg-blue hover:bg-navy transition-colors rounded-lg px-4 py-2"
            >
              Start Your Journey
            </Link>
          </div>

          <button
            className="lg:hidden p-2 text-navy"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden border-t border-charcoal/10 px-4 py-4 flex flex-col gap-1 bg-white">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="py-2.5 text-charcoal/85 border-b border-charcoal/5"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <div className="flex gap-3 pt-4">
              <Link
                href="/login"
                className="flex-1 text-center text-sm font-medium border border-navy/20 rounded-lg py-2.5 text-navy"
              >
                Log In
              </Link>
              <Link
                href="/signup"
                className="flex-1 text-center text-sm font-semibold text-white bg-blue rounded-lg py-2.5"
              >
                Start Your Journey
              </Link>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
