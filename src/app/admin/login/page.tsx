"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import Container from "@/components/container";
import { adminFetch, setStoredToken } from "@/lib/books-api";

export default function PublisherAdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await adminFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.msg || "Sign in failed. Check your credentials.");
        return;
      }
      if (data.token) {
        setStoredToken(data.token);
      }
      router.replace("/admin/");
    } catch {
      setError("Network error while connecting to the publishing backend.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Container className="max-w-md py-20">
      <div className="border border-rule bg-paper-alt/40 p-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">
          CrossField Publishers
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-ink">
          Book Publishing Admin
        </h1>
        <p className="mt-2 text-sm text-ink-soft">
          Sign in to create, upload, edit, and publish E-Books &amp; books in the CrossField Books
          catalog.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error ? (
            <p className="border border-burgundy/40 bg-paper p-3 text-xs text-burgundy">{error}</p>
          ) : null}

          <div>
            <label htmlFor="admin-email" className="block font-mono text-xs uppercase text-ink">
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="editor@crossfieldjournal.org"
              className="mt-1.5 w-full border border-ink-soft bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-teal focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block font-mono text-xs uppercase text-ink">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full border border-ink-soft bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-teal focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full border border-teal bg-teal px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-teal-soft disabled:opacity-60"
          >
            {submitting ? "Signing in…" : "Sign In to Book Admin"}
          </button>
        </form>
      </div>
    </Container>
  );
}
