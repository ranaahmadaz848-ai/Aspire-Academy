const stats = [
  { value: "—", label: "Universities listed" },
  { value: "—", label: "Programs covered" },
  { value: "—", label: "Scholarships tracked" },
  { value: "—", label: "Students guided" },
];

export default function Stats() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center md:text-left">
            <p className="font-mono text-3xl md:text-4xl font-semibold text-navy">
              {s.value}
            </p>
            <p className="mt-1 text-sm text-charcoal/55">{s.label}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-xs text-charcoal/40 text-center md:text-left">
        Live figures will appear here once the AspireAcademy database is populated.
      </p>
    </section>
  );
}
