"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GraduationCap } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });

    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push("/onboarding");
  }

  return (
    <main className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between bg-navy text-white p-12">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid place-items-center w-9 h-9 rounded-lg bg-sky/15 text-sky">
            <GraduationCap size={20} />
          </span>
          <span className="font-semibold text-lg">AspireAcademy</span>
        </Link>
        <div>
          <h2 className="text-3xl font-semibold leading-tight mb-3">
            From Dreams<br />to Degrees.
          </h2>
          <p className="text-white/70 max-w-sm">
            Create your free profile to calculate your merit, discover
            matching universities and track scholarships — all in one place.
          </p>
        </div>
        <p className="text-white/40 text-sm">© 2026 AspireAcademy</p>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-semibold text-navy mb-1">Create your account</h1>
          <p className="text-charcoal/60 text-sm mb-8">
            Free forever, no credit card required.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-charcoal/80">Full name</label>
              <input
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-charcoal/15 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue/40 focus:border-blue"
                placeholder="Ayesha Khan"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-charcoal/80">Email</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-charcoal/15 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue/40 focus:border-blue"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-charcoal/80">Password</label>
              <input
                required
                type="password"
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-charcoal/15 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue/40 focus:border-blue"
                placeholder="At least 6 characters"
              />
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue hover:bg-navy transition-colors text-white font-semibold rounded-lg py-2.5 text-sm disabled:opacity-60"
            >
              {loading ? "Creating account…" : "Start Your Journey"}
            </button>
          </form>

          <p className="mt-6 text-sm text-charcoal/60 text-center">
            Already have an account?{" "}
            <Link href="/login" className="text-blue font-medium">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
