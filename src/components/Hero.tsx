import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.15] pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 1440 700"
      >
        <path
          d="M -50 600 C 250 500, 350 650, 600 500 S 950 250, 1250 320 S 1500 150, 1550 50"
          stroke="#4FB8E8"
          strokeWidth="3"
          fill="none"
          className="path-track"
        />
      </svg>

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 pt-16 pb-24 md:pt-24 md:pb-32 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 text-sky text-sm font-medium bg-sky/10 border border-sky/20 rounded-full px-3 py-1 mb-6">
            <GraduationCap size={16} /> Pakistan&apos;s admission companion
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] tracking-tight">
            From Dreams<br />to Degrees.
          </h1>

          <p className="mt-6 text-white/75 text-lg leading-relaxed max-w-lg">
            Choosing a university and planning your future shouldn&apos;t feel confusing.
            AspireAcademy brings universities, merit calculation, scholarships,
            entry-test guidance, and deadlines together in one place — so you can
            decide with confidence.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-2 bg-sky text-navy font-semibold rounded-lg px-6 py-3.5 hover:bg-white transition-colors"
            >
              Start Your Journey <ArrowRight size={18} />
            </Link>
            <Link
              href="/universities"
              className="inline-flex items-center justify-center gap-2 border border-white/25 rounded-lg px-6 py-3.5 font-medium hover:bg-white/10 transition-colors"
            >
              Explore Universities
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="relative mx-auto max-w-sm aspect-[4/5] rounded-2xl bg-gradient-to-br from-blue/40 to-sky/20 border border-white/10 overflow-hidden shadow-2xl">
            <div className="absolute inset-0 flex flex-col items-center justify-end p-6 text-center">
              <div className="w-28 h-28 rounded-full bg-white/10 border border-white/20 grid place-items-center mb-4">
                <GraduationCap size={48} className="text-sky" />
              </div>
              <p className="text-white/60 text-sm">
                Hero photography placeholder — swap in AspireAcademy&apos;s
                branded student portrait here.
              </p>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-4 md:-left-8 bg-white text-charcoal rounded-xl shadow-xl px-5 py-4 w-56">
            <p className="text-xs text-charcoal/50 mb-1">Merit Score</p>
            <p className="font-mono text-2xl font-semibold text-navy">86.4%</p>
            <p className="text-xs text-blue mt-1">7 matching universities</p>
          </div>
        </div>
      </div>
    </section>
  );
}
