import Link from "next/link";
import {
  Calculator,
  Search,
  Award,
  Bot,
  BookOpen,
  ClipboardList,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    icon: Calculator,
    title: "Merit Calculator",
    desc: "Enter your academic and entry-test marks to see your aggregate and estimated admission position.",
    href: "/merit-calculator",
  },
  {
    icon: Search,
    title: "University Finder",
    desc: "Explore universities by field, location, fees, merit and type — compare side by side.",
    href: "/universities",
  },
  {
    icon: Award,
    title: "Scholarship Finder",
    desc: "Discover scholarships, check eligibility, and track benefits and deadlines.",
    href: "/scholarships",
  },
  {
    icon: Bot,
    title: "AI Counselor",
    desc: "Ask questions about universities, careers, merit and admissions — in English or Urdu.",
    href: "/counselor",
  },
  {
    icon: BookOpen,
    title: "Exam & Entry Test Hub",
    desc: "MDCAT, ECAT, NET syllabus, test dates, paper patterns and study resources.",
    href: "/exams",
  },
  {
    icon: ClipboardList,
    title: "Application Tracker",
    desc: "Organize applications, track status, manage documents and deadlines in one place.",
    href: "/dashboard",
  },
];

export default function FeatureCards() {
  return (
    <section className="bg-white border-y border-charcoal/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-28">
        <div className="max-w-2xl mb-14">
          <p className="text-blue font-medium text-sm tracking-wide uppercase mb-3">
            Everything in one place
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-navy tracking-tight">
            Built for every stage of the admission journey.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <Link
              key={f.title}
              href={f.href}
              className="group border border-charcoal/10 rounded-2xl p-6 hover:border-blue/40 hover:shadow-lg transition-all bg-paper"
            >
              <div className="w-11 h-11 rounded-xl bg-navy text-sky grid place-items-center mb-5">
                <f.icon size={20} />
              </div>
              <h3 className="font-semibold text-charcoal flex items-center gap-1.5">
                {f.title}
                <ArrowUpRight
                  size={15}
                  className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-blue"
                />
              </h3>
              <p className="mt-2 text-sm text-charcoal/60 leading-relaxed">{f.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
