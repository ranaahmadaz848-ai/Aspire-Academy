"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GraduationCap } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <Link href="/" className="flex items-center gap-2 justify-center mb-8">
          <span className="grid place-items-center w-9 h-9 rounded-lg bg-navy text-sky">
            <GraduationCap size={20} />
          </span>
          <span className="font-semibold text-lg text-navy">AspireAcademy</span>
        </Link>

        <h1 className="text-2xl font-semibold text-navy mb-1 text-center">Welcome back</h1>
        <p className="text-charcoal/60 text-sm mb-8 text-center">
          Log in to your dashboard.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-charcoal/15 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue/40 focus:border-blue"
              placeholder="••••••••"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue hover:bg-navy transition-colors text-white font-semibold rounded-lg py-2.5 text-sm disabled:opacity-60"
          >
            {loading ? "Logging in…" : "Log In"}
          </button>
        </form>

        <p className="mt-6 text-sm text-charcoal/60 text-center">
          New to AspireAcademy?{" "}
          <Link href="/signup" className="text-blue font-medium">
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}
