"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
import Container from "@/components/container";
import { adminFetch, setStoredToken } from "@/lib/books-api";

function PublisherAdminLoginInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const resetToken = searchParams.get("token") || "";
  const resetEmail = searchParams.get("email") || "";

  const [mode, setMode] = useState<"login" | "forgot" | "reset">(
    resetToken && resetEmail ? "reset" : "login"
  );
  const [email, setEmail] = useState(resetEmail);
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setError("");
    setNotice("");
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

  async function handleForgot(e: FormEvent) {
    e.preventDefault();
    setError("");
    setNotice("");
    setSubmitting(true);
    try {
      const res = await adminFetch("/api/auth/password/forgot", {
        method: "POST",
        body: JSON.stringify({ email, portal: "publisher" }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.msg || "Could not send reset email.");
      } else {
        setNotice(data.msg || "If an admin account exists for that email, a reset link has been sent.");
      }
    } catch {
      setError("Network error while connecting to the publishing backend.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleReset(e: FormEvent) {
    e.preventDefault();
    setError("");
    setNotice("");
    if (newPassword.length < 10) {
      setError("Admin password must be at least 10 characters.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await adminFetch("/api/auth/password/reset", {
        method: "POST",
        body: JSON.stringify({ email: resetEmail || email, token: resetToken, newPassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.msg || "Password reset failed.");
      } else {
        setNotice(data.msg || "Password reset — you can now sign in.");
        setPassword("");
        setNewPassword("");
        setMode("login");
      }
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
          {mode === "forgot"
            ? "Reset Admin Password"
            : mode === "reset"
              ? "Set New Admin Password"
              : "Book Publishing Admin"}
        </h1>
        <p className="mt-2 text-sm text-ink-soft">
          {mode === "forgot"
            ? "Enter your admin email to receive a 1-hour password reset link."
            : mode === "reset"
              ? `Resetting password for ${resetEmail || email}`
              : "Sign in to create, upload, edit, and publish E-Books & books in the CrossField Books catalog."}
        </p>

        {notice ? (
          <p className="mt-4 border border-teal/40 bg-paper p-3 text-xs text-teal">{notice}</p>
        ) : null}

        {mode === "forgot" ? (
          <form onSubmit={handleForgot} className="mt-6 space-y-4">
            {error ? (
              <p className="border border-burgundy/40 bg-paper p-3 text-xs text-burgundy">{error}</p>
            ) : null}
            <div>
              <label htmlFor="forgot-email" className="block font-mono text-xs uppercase text-ink">
                Admin Email
              </label>
              <input
                id="forgot-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full border border-ink-soft bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-teal focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full border border-teal bg-teal px-5 py-3 text-sm font-medium text-paper hover:bg-teal-soft disabled:opacity-60"
            >
              {submitting ? "Sending…" : "Send Reset Link"}
            </button>
            <button
              type="button"
              onClick={() => {
                setError("");
                setMode("login");
              }}
              className="text-xs text-ink-soft hover:text-teal"
            >
              &larr; Back to sign in
            </button>
          </form>
        ) : mode === "reset" ? (
          <form onSubmit={handleReset} className="mt-6 space-y-4">
            {error ? (
              <p className="border border-burgundy/40 bg-paper p-3 text-xs text-burgundy">{error}</p>
            ) : null}
            <div>
              <label htmlFor="new-password" className="block font-mono text-xs uppercase text-ink">
                New Password (min. 10 chars)
              </label>
              <input
                id="new-password"
                type="password"
                required
                minLength={10}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="mt-1.5 w-full border border-ink-soft bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-teal focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full border border-teal bg-teal px-5 py-3 text-sm font-medium text-paper hover:bg-teal-soft disabled:opacity-60"
            >
              {submitting ? "Saving…" : "Reset Admin Password"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleLogin} className="mt-6 space-y-4">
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
            <button
              type="button"
              onClick={() => {
                setError("");
                setNotice("");
                setMode("forgot");
              }}
              className="text-xs text-teal hover:underline"
            >
              Forgot password?
            </button>
          </form>
        )}
      </div>
    </Container>
  );
}

export default function PublisherAdminLoginPage() {
  return (
    <Suspense fallback={<Container className="max-w-md py-20 text-sm text-ink-soft">Loading…</Container>}>
      <PublisherAdminLoginInner />
    </Suspense>
  );
}
