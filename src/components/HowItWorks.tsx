const steps = [
  { n: "01", title: "Create your profile", desc: "Sign up free in under a minute." },
  { n: "02", title: "Add academic information", desc: "Matric, FSc, A-Levels or equivalent." },
  { n: "03", title: "Calculate your merit", desc: "See your aggregate for any program." },
  { n: "04", title: "Discover matching universities", desc: "Filtered by field, city, fee and merit." },
  { n: "05", title: "Find scholarships", desc: "Check eligibility and deadlines." },
  { n: "06", title: "Track exams & deadlines", desc: "MDCAT, ECAT, NET and more." },
  { n: "07", title: "Manage applications", desc: "One tracker for every university." },
  { n: "08", title: "Get personalized guidance", desc: "Ask the AI Counselor anytime." },
];

export default function HowItWorks() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-28">
      <div className="max-w-2xl mb-14">
        <p className="text-blue font-medium text-sm tracking-wide uppercase mb-3">
          How AspireAcademy works
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold text-navy tracking-tight">
          Eight steps from confusion to a confident decision.
        </h2>
      </div>

      <div className="relative">
        <div
          className="hidden md:block absolute top-6 left-0 right-0 h-px bg-gradient-to-r from-navy/15 via-blue/30 to-sky/40"
          aria-hidden
        />
        <div className="grid md:grid-cols-4 gap-x-6 gap-y-10">
          {steps.map((s) => (
            <div key={s.n} className="relative">
              <div className="w-12 h-12 rounded-full bg-white border-2 border-blue/30 grid place-items-center font-mono text-blue font-semibold relative z-10">
                {s.n}
              </div>
              <h3 className="mt-4 font-semibold text-charcoal">{s.title}</h3>
              <p className="mt-1.5 text-sm text-charcoal/60 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
