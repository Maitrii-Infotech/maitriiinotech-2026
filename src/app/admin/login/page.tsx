"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      let data: { ok?: boolean; error?: string } = {};
      try {
        data = await res.json();
      } catch {
        throw new Error(`Server returned status ${res.status}`);
      }

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Login failed");
      }

      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-2xl border border-maitrii-navy/10 bg-bg p-8 shadow-lg"
      >
        <h1 className="font-rader text-2xl text-maitrii-navy">Admin Login</h1>
        <p className="mt-1 mb-6 font-narrow text-sm text-maitrii-navy/60">
          Maitrii Infotech internal panel
        </p>

        <div className="mb-4">
          <label className="mb-1 block font-mono text-xs uppercase tracking-wide text-maitrii-navy">
            Email
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border-2 border-maitrii-navy/10 bg-bg px-3 py-2.5 font-narrow text-sm text-fg focus:border-maitrii-red focus:outline-none"
            placeholder="admin@maitriiinfotech.com"
          />
        </div>

        <div className="mb-6">
          <label className="mb-1 block font-mono text-xs uppercase tracking-wide text-maitrii-navy">
            Password
          </label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border-2 border-maitrii-navy/10 bg-bg px-3 py-2.5 font-narrow text-sm text-fg focus:border-maitrii-red focus:outline-none"
            placeholder="••••••••"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-gradient-coral py-2.5 font-mono text-xs uppercase tracking-wide text-white disabled:opacity-60"
        >
          {isSubmitting ? "Signing in..." : "Sign In"}
        </button>

        {error && (
          <p className="mt-4 text-center font-narrow text-sm text-maitrii-red-dark">{error}</p>
        )}
      </form>
    </div>
  );
}
