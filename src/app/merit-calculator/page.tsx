"use client";

import { useMemo, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Calculator } from "lucide-react";

// Common Pakistani merit formulas (editable/expandable per university later)
const FORMULAS = {
  engineering: { label: "Engineering (ECAT-based)", matric: 0.1, fsc: 0.4, test: 0.5 },
  medical: { label: "Medical (MDCAT-based)", matric: 0.1, fsc: 0.5, test: 0.4 },
  general: { label: "General / Business", matric: 0.1, fsc: 0.6, test: 0.3 },
} as const;

type FormulaKey = keyof typeof FORMULAS;

export default function MeritCalculatorPage() {
  const [formulaKey, setFormulaKey] = useState<FormulaKey>("engineering");
  const [matric, setMatric] = useState("");
  const [fsc, setFsc] = useState("");
  const [test, setTest] = useState("");

  const formula = FORMULAS[formulaKey];

  const aggregate = useMemo(() => {
    const m = parseFloat(matric);
    const f = parseFloat(fsc);
    const t = parseFloat(test);
    if ([m, f, t].some((v) => Number.isNaN(v))) return null;
    const score = m * formula.matric + f * formula.fsc + t * formula.test;
    return Math.round(score * 100) / 100;
  }, [matric, fsc, test, formula]);

  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 md:px-8 py-16">
        <div className="flex items-center gap-3 mb-2">
          <span className="grid place-items-center w-10 h-10 rounded-xl bg-navy text-sky">
            <Calculator size={20} />
          </span>
          <h1 className="text-2xl md:text-3xl font-semibold text-navy">Merit Calculator</h1>
        </div>
        <p className="text-charcoal/60 mb-10">
          Enter your marks to estimate your aggregate. Formulas are approximate —
          always confirm the exact weighting on your target university&apos;s official page.
        </p>

        <div className="bg-white border border-charcoal/10 rounded-2xl p-6 md:p-8">
          <label className="text-sm font-medium text-charcoal/80">Program type</label>
          <select
            value={formulaKey}
            onChange={(e) => setFormulaKey(e.target.value as FormulaKey)}
            className="mt-1.5 mb-6 w-full rounded-lg border border-charcoal/15 px-3.5 py-2.5 text-sm bg-white"
          >
            {Object.entries(FORMULAS).map(([key, f]) => (
              <option key={key} value={key}>
                {f.label} — {f.matric * 100}% / {f.fsc * 100}% / {f.test * 100}%
              </option>
            ))}
          </select>

          <div className="grid sm:grid-cols-3 gap-4">
            <Field label="Matric %" value={matric} onChange={setMatric} />
            <Field label="FSc / A-Level %" value={fsc} onChange={setFsc} />
            <Field label="Entry Test %" value={test} onChange={setTest} />
          </div>

          <div className="mt-8 rounded-xl bg-paper border border-charcoal/10 p-6 text-center">
            <p className="text-sm text-charcoal/55 mb-1">Your estimated aggregate</p>
            <p className="font-mono text-4xl font-semibold text-navy">
              {aggregate !== null ? `${aggregate}%` : "—"}
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="text-sm font-medium text-charcoal/80">{label}</label>
      <input
        type="number"
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-lg border border-charcoal/15 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue/40 focus:border-blue"
        placeholder="0–100"
      />
    </div>
  );
}
