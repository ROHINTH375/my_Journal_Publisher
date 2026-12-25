"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import Container from "@/components/container";
import { PageLoadingSkeleton } from "@/components/loading-skeleton";
import {
  BOOK_CATEGORIES,
  BOOK_FORMATS,
  adminFetch,
  setStoredToken,
  useEditorSession,
  type Book,
  type BookAuthor,
} from "@/lib/books-api";
import { resolveFileUrl } from "@/lib/site";

type FormState = {
  title: string;
  subtitle: string;
  slug: string;
  category: string;
  format: string;
  isbn: string;
  edition: string;
  publicationYear: string;
  pages: string;
  language: string;
  openAccess: boolean;
  license: string;
  licenseUrl: string;
  price: string;
  subjects: string;
  synopsis: string;
  tableOfContents: string;
  status: "draft" | "published";
  authors: BookAuthor[];
};

const EMPTY_AUTHOR: BookAuthor = { name: "", role: "Author", affiliation: "" };

function makeInitialForm(): FormState {
  return {
    title: "",
    subtitle: "",
    slug: "",
    category: "E-Book",
    format: "E-Book (PDF)",
    isbn: "",
    edition: "First Edition",
    publicationYear: String(new Date().getUTCFullYear()),
    pages: "",
    language: "English",
    openAccess: true,
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    price: "Open Access (Free)",
    subjects: "",
    synopsis: "",
    tableOfContents: "",
    status: "published",
    authors: [{ ...EMPTY_AUTHOR }],
  };
}

function slugPreview(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function PublisherBookAdminPage() {
  const router = useRouter();
  const editor = useEditorSession();

  const [books, setBooks] = useState<Book[]>([]);
  const [loadingBooks, setLoadingBooks] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(makeInitialForm);

  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [ebookFile, setEbookFile] = useState<File | null>(null);
  const [epubFile, setEpubFile] = useState<File | null>(null);

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; msg: string } | null>(null);
  const [showPwModal, setShowPwModal] = useState(false);
  const [pwForm, setPwForm] = useState({ currentPassword: "", newPassword: "" });
  const [pwMsg, setPwMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [savingPw, setSavingPw] = useState(false);

  async function loadBooks() {
    setLoadingBooks(true);
    try {
      const res = await adminFetch("/api/admin/books");
      if (res.status === 401) {
        router.replace("/admin/login/");
        return;
      }
      if (!res.ok) throw new Error("Failed to load books");
      setBooks(await res.json());
    } catch (err) {
      setFeedback({
        type: "err",
        msg: err instanceof Error ? err.message : "Could not load book list.",
      });
    } finally {
      setLoadingBooks(false);
    }
  }

  useEffect(() => {
    if (editor === null) {
      router.replace("/admin/login/");
      return;
    }
    if (!editor) return;
    let active = true;
    adminFetch("/api/admin/books")
      .then(async (res) => {
        if (!active) return;
        if (res.status === 401) {
          router.replace("/admin/login/");
          return;
        }
        if (!res.ok) throw new Error("Failed to load books");
        setBooks(await res.json());
      })
      .catch((err) => {
        if (active) {
          setFeedback({
            type: "err",
            msg: err instanceof Error ? err.message : "Could not load book list.",
          });
        }
      })
      .finally(() => {
        if (active) setLoadingBooks(false);
      });
    return () => {
      active = false;
    };
  }, [editor, router]);

  function resetForm() {
    setEditingId(null);
    setForm(makeInitialForm());
    setCoverFile(null);
    setEbookFile(null);
    setEpubFile(null);
  }

  function startEdit(book: Book) {
    setEditingId(book._id);
    setForm({
      title: book.title,
      subtitle: book.subtitle || "",
      slug: book.slug,
      category: book.category,
      format: book.format,
      isbn: book.isbn || "",
      edition: book.edition || "First Edition",
      publicationYear: String(book.publicationYear || new Date().getUTCFullYear()),
      pages: book.pages ? String(book.pages) : "",
      language: book.language || "English",
      openAccess: book.openAccess !== false,
      license: book.license || "CC BY 4.0",
      licenseUrl: book.licenseUrl || "https://creativecommons.org/licenses/by/4.0/",
      price: book.price || "",
      subjects: (book.subjects || []).join(", "),
      synopsis: book.synopsis || "",
      tableOfContents: (book.tableOfContents || []).join("\n"),
      status: book.status === "published" ? "published" : "draft",
      authors: book.authors.length ? book.authors : [{ ...EMPTY_AUTHOR }],
    });
    setCoverFile(null);
    setEbookFile(null);
    setEpubFile(null);
    setFeedback(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFeedback(null);
    const validAuthors = form.authors.filter((a) => a.name.trim());
    if (!form.title.trim() || !form.synopsis.trim() || validAuthors.length === 0) {
      setFeedback({
        type: "err",
        msg: "Please fill Title, Synopsis, and at least one Author/Editor name.",
      });
      return;
    }

    setSaving(true);
    try {
      const fd = new FormData();
      fd.append("title", form.title.trim());
      fd.append("subtitle", form.subtitle.trim());
      fd.append("slug", (form.slug.trim() || slugPreview(form.title)).trim());
      fd.append("category", form.category);
      fd.append("format", form.format);
      fd.append("isbn", form.isbn.trim());
      fd.append("edition", form.edition.trim());
      fd.append("publicationYear", form.publicationYear.trim());
      fd.append("pages", form.pages.trim());
      fd.append("language", form.language.trim());
      fd.append("openAccess", String(form.openAccess));
      fd.append("license", form.license.trim());
      fd.append("licenseUrl", form.licenseUrl.trim());
      fd.append("price", form.price.trim());
      fd.append("subjects", form.subjects);
      fd.append("synopsis", form.synopsis.trim());
      fd.append("tableOfContents", form.tableOfContents);
      fd.append("status", form.status);
      fd.append("authors", JSON.stringify(validAuthors));

      if (coverFile) fd.append("cover", coverFile);
      if (ebookFile) fd.append("ebook", ebookFile);
      if (epubFile) fd.append("epub", epubFile);

      const url = editingId ? `/api/admin/books/${editingId}` : "/api/admin/books";
      const method = editingId ? "PUT" : "POST";

      const res = await adminFetch(url, { method, body: fd });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "err", msg: data.msg || "Could not save book." });
        return;
      }

      setFeedback({
        type: "ok",
        msg: editingId
          ? `Updated "${data.title}" (${data.status}).`
          : `Created "${data.title}" (${data.status}).`,
      });
      resetForm();
      await loadBooks();
    } catch {
      setFeedback({ type: "err", msg: "Network error while saving book." });
    } finally {
      setSaving(false);
    }
  }

  async function toggleStatus(book: Book) {
    const next = book.status === "published" ? "draft" : "published";
    const res = await adminFetch(`/api/admin/books/${book._id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status: next }),
    });
    if (res.ok) {
      await loadBooks();
    }
  }

  async function deleteBook(book: Book) {
    if (!window.confirm(`Delete "${book.title}" and its uploaded files permanently?`)) return;
    const res = await adminFetch(`/api/admin/books/${book._id}`, { method: "DELETE" });
    if (res.ok) {
      if (editingId === book._id) resetForm();
      await loadBooks();
    }
  }

  async function handleLogout() {
    await adminFetch("/api/auth/logout", { method: "POST" });
    setStoredToken(null);
    router.replace("/admin/login/");
  }

  async function handleChangePassword(e: FormEvent) {
    e.preventDefault();
    setPwMsg(null);
    if (pwForm.newPassword.length < 10) {
      setPwMsg({ ok: false, text: "Admin password must be at least 10 characters." });
      return;
    }
    setSavingPw(true);
    try {
      const res = await adminFetch("/api/auth/me/password", {
        method: "PATCH",
        body: JSON.stringify(pwForm),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setPwMsg({ ok: false, text: data.msg || "Could not update password." });
        return;
      }
      if (data.token) setStoredToken(data.token);
      setPwForm({ currentPassword: "", newPassword: "" });
      setPwMsg({ ok: true, text: "Password updated cleanly (older sessions signed out)." });
    } catch {
      setPwMsg({ ok: false, text: "Network error while changing password." });
    } finally {
      setSavingPw(false);
    }
  }

  if (editor === undefined) {
    return (
      <Container>
        <PageLoadingSkeleton rows={4} />
      </Container>
    );
  }
  if (!editor) return null;

  return (
    <Container className="py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">
            CrossField Books · Publisher Admin
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-ink">
            E-Book &amp; Book Publishing Panel
          </h1>
          <p className="mt-1 text-xs text-ink-soft">Signed in as {editor.email}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/books/"
            className="border border-ink-soft px-4 py-2 text-xs font-medium text-ink hover:border-teal hover:text-teal"
          >
            View Live Books Catalog &rarr;
          </Link>
          <button
            type="button"
            onClick={() => {
              setShowPwModal((v) => !v);
              setPwMsg(null);
            }}
            className="border border-rule bg-paper-alt px-4 py-2 text-xs text-ink hover:border-teal hover:text-teal"
          >
            {showPwModal ? "Close Password" : "Change Password"}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="border border-rule bg-paper-alt px-4 py-2 text-xs text-ink-soft hover:border-burgundy hover:text-burgundy"
          >
            Sign Out
          </button>
        </div>
      </div>

      {showPwModal ? (
        <form
          onSubmit={handleChangePassword}
          className="mt-6 grid gap-3 border border-rule bg-paper-alt/50 p-5 sm:grid-cols-3 sm:items-end"
        >
          <div>
            <label className="block font-mono text-[11px] uppercase text-ink-soft">
              Current Password
            </label>
            <input
              type="password"
              required
              value={pwForm.currentPassword}
              onChange={(e) => setPwForm((f) => ({ ...f, currentPassword: e.target.value }))}
              className="mt-1 w-full border border-rule bg-paper px-3 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label className="block font-mono text-[11px] uppercase text-ink-soft">
              New Password (min. 10 chars)
            </label>
            <input
              type="password"
              required
              minLength={10}
              value={pwForm.newPassword}
              onChange={(e) => setPwForm((f) => ({ ...f, newPassword: e.target.value }))}
              className="mt-1 w-full border border-rule bg-paper px-3 py-2 text-sm text-ink"
            />
          </div>
          <button
            type="submit"
            disabled={savingPw}
            className="border border-teal bg-teal px-4 py-2 text-xs font-medium text-paper hover:bg-teal-soft disabled:opacity-60"
          >
            {savingPw ? "Updating…" : "Update Admin Password"}
          </button>
          {pwMsg ? (
            <p className={`sm:col-span-3 text-xs ${pwMsg.ok ? "text-teal" : "text-burgundy"}`}>
              {pwMsg.text}
            </p>
          ) : null}
        </form>
      ) : null}

      {feedback ? (
        <div
          className={`mt-6 border p-4 text-sm ${
            feedback.type === "ok"
              ? "border-teal/40 bg-paper-alt text-teal"
              : "border-burgundy/40 bg-paper-alt text-burgundy"
          }`}
        >
          {feedback.msg}
        </div>
      ) : null}

      <section className="mt-8 border border-rule bg-paper-alt/35 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-serif text-2xl font-semibold text-ink">
            {editingId ? "Edit Book / E-Book Details" : "Publish a New Book / E-Book"}
          </h2>
          {editingId ? (
            <button
              type="button"
              onClick={resetForm}
              className="border border-rule bg-paper px-3 py-1.5 text-xs text-ink-soft hover:text-ink"
            >
              Cancel Editing
            </button>
          ) : null}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-xs uppercase text-ink">Book Title *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => {
                  const val = e.target.value;
                  setForm((f) => ({
                    ...f,
                    title: val,
                    slug: editingId ? f.slug : slugPreview(val),
                  }));
                }}
                placeholder="Foundations of Interdisciplinary Research"
                className="mt-1.5 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-xs uppercase text-ink">Subtitle</label>
              <input
                type="text"
                value={form.subtitle}
                onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                placeholder="Theory, Methods, and Practice"
                className="mt-1.5 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-xs uppercase text-ink">URL Slug</label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="foundations-of-interdisciplinary-research"
                className="mt-1.5 w-full border border-ink-soft bg-paper px-3 py-2 font-mono text-xs text-ink focus:border-teal focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-xs uppercase text-ink">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="mt-1.5 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
                >
                  {BOOK_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-mono text-xs uppercase text-ink">Format</label>
                <select
                  value={form.format}
                  onChange={(e) => setForm({ ...form, format: e.target.value })}
                  className="mt-1.5 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
                >
                  {BOOK_FORMATS.map((fmt) => (
                    <option key={fmt} value={fmt}>
                      {fmt}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Authors / Editors */}
          <div className="border border-rule bg-paper p-4">
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs uppercase text-ink">Authors / Editors *</p>
              <button
                type="button"
                onClick={() =>
                  setForm((f) => ({ ...f, authors: [...f.authors, { ...EMPTY_AUTHOR }] }))
                }
                className="border border-teal px-2.5 py-1 text-xs font-medium text-teal hover:bg-teal hover:text-paper"
              >
                + Add Author / Editor
              </button>
            </div>
            <div className="mt-3 space-y-3">
              {form.authors.map((author, idx) => (
                <div key={idx} className="grid gap-2 sm:grid-cols-[2fr_1fr_2fr_auto]">
                  <input
                    type="text"
                    placeholder="Full Name (e.g. Dr. A. Kumar)"
                    value={author.name}
                    onChange={(e) => {
                      const next = [...form.authors];
                      next[idx] = { ...next[idx], name: e.target.value };
                      setForm({ ...form, authors: next });
                    }}
                    className="border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
                  />
                  <select
                    value={author.role}
                    onChange={(e) => {
                      const next = [...form.authors];
                      next[idx] = {
                        ...next[idx],
                        role: e.target.value as BookAuthor["role"],
                      };
                      setForm({ ...form, authors: next });
                    }}
                    className="border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
                  >
                    <option value="Author">Author</option>
                    <option value="Editor">Editor</option>
                    <option value="Contributor">Contributor</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Affiliation / Institution"
                    value={author.affiliation}
                    onChange={(e) => {
                      const next = [...form.authors];
                      next[idx] = { ...next[idx], affiliation: e.target.value };
                      setForm({ ...form, authors: next });
                    }}
                    className="border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
                  />
                  {form.authors.length > 1 ? (
                    <button
                      type="button"
                      onClick={() =>
                        setForm((f) => ({
                          ...f,
                          authors: f.authors.filter((_, i) => i !== idx),
                        }))
                      }
                      className="border border-rule px-3 py-2 text-xs text-burgundy hover:border-burgundy"
                    >
                      Remove
                    </button>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            <div>
              <label className="block font-mono text-xs uppercase text-ink">
                ISBN-13 (only if assigned)
              </label>
              <input
                type="text"
                value={form.isbn}
                onChange={(e) => setForm({ ...form, isbn: e.target.value })}
                placeholder="978-..."
                className="mt-1.5 w-full border border-ink-soft bg-paper px-3 py-2 font-mono text-xs text-ink focus:border-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-xs uppercase text-ink">Edition</label>
              <input
                type="text"
                value={form.edition}
                onChange={(e) => setForm({ ...form, edition: e.target.value })}
                className="mt-1.5 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-xs uppercase text-ink">Year</label>
              <input
                type="number"
                value={form.publicationYear}
                onChange={(e) => setForm({ ...form, publicationYear: e.target.value })}
                className="mt-1.5 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-xs uppercase text-ink">Pages</label>
              <input
                type="number"
                value={form.pages}
                onChange={(e) => setForm({ ...form, pages: e.target.value })}
                placeholder="240"
                className="mt-1.5 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block font-mono text-xs uppercase text-ink">Language</label>
              <input
                type="text"
                value={form.language}
                onChange={(e) => setForm({ ...form, language: e.target.value })}
                className="mt-1.5 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-xs uppercase text-ink">License</label>
              <input
                type="text"
                value={form.license}
                onChange={(e) => setForm({ ...form, license: e.target.value })}
                className="mt-1.5 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-xs uppercase text-ink">
                Price / Access Label
              </label>
              <input
                type="text"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="Open Access (Free)"
                className="mt-1.5 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <label className="flex items-center gap-2 text-sm text-ink">
              <input
                type="checkbox"
                checked={form.openAccess}
                onChange={(e) => {
                  const oa = e.target.checked;
                  setForm((f) => ({
                    ...f,
                    openAccess: oa,
                    license: oa ? "CC BY 4.0" : "All Rights Reserved",
                    licenseUrl: oa ? "https://creativecommons.org/licenses/by/4.0/" : "",
                    price: oa ? "Open Access (Free)" : f.price === "Open Access (Free)" ? "" : f.price,
                  }));
                }}
              />
              Open-Access Book (free download)
            </label>

            <label className="flex items-center gap-2 text-sm text-ink">
              <span className="font-mono text-xs uppercase">Publish Status:</span>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value as "draft" | "published" })
                }
                className="border border-ink-soft bg-paper px-3 py-1.5 text-sm"
              >
                <option value="published">Published (live on catalog)</option>
                <option value="draft">Draft (hidden from public)</option>
              </select>
            </label>
          </div>

          <div>
            <label className="block font-mono text-xs uppercase text-ink">
              Subjects / Keywords (comma-separated)
            </label>
            <input
              type="text"
              value={form.subjects}
              onChange={(e) => setForm({ ...form, subjects: e.target.value })}
              placeholder="Interdisciplinary Research, Data Science, Higher Education"
              className="mt-1.5 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-mono text-xs uppercase text-ink">Synopsis / Abstract *</label>
            <textarea
              required
              rows={4}
              value={form.synopsis}
              onChange={(e) => setForm({ ...form, synopsis: e.target.value })}
              placeholder="Enter full book synopsis or editorial overview..."
              className="mt-1.5 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-mono text-xs uppercase text-ink">
              Table of Contents (one chapter per line)
            </label>
            <textarea
              rows={4}
              value={form.tableOfContents}
              onChange={(e) => setForm({ ...form, tableOfContents: e.target.value })}
              placeholder={"Chapter 1: Introduction\nChapter 2: Methodology\nChapter 3: Case Studies"}
              className="mt-1.5 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
            />
          </div>

          <div className="grid gap-4 border border-rule bg-paper p-4 sm:grid-cols-3">
            <div>
              <label className="block font-mono text-xs uppercase text-ink">
                Cover Image (.jpg / .png / .webp)
              </label>
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.webp,image/*"
                onChange={(e) => setCoverFile(e.target.files?.[0] ?? null)}
                className="mt-2 block w-full text-xs text-ink-soft"
              />
            </div>
            <div>
              <label className="block font-mono text-xs uppercase text-ink">
                Primary E-Book File (.pdf / .epub)
              </label>
              <input
                type="file"
                accept=".pdf,.epub,application/pdf,application/epub+zip"
                onChange={(e) => setEbookFile(e.target.files?.[0] ?? null)}
                className="mt-2 block w-full text-xs text-ink-soft"
              />
            </div>
            <div>
              <label className="block font-mono text-xs uppercase text-ink">
                Optional EPUB File (.epub)
              </label>
              <input
                type="file"
                accept=".epub,application/epub+zip"
                onChange={(e) => setEpubFile(e.target.files?.[0] ?? null)}
                className="mt-2 block w-full text-xs text-ink-soft"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={saving}
              className="border border-teal bg-teal px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-teal-soft disabled:opacity-60"
            >
              {saving
                ? "Uploading & Saving…"
                : editingId
                  ? "Update Book Record"
                  : form.status === "published"
                    ? "Publish Book Now"
                    : "Save Draft"}
            </button>
            {editingId ? (
              <button
                type="button"
                onClick={resetForm}
                className="border border-ink-soft px-5 py-3 text-sm font-medium text-ink"
              >
                New Book
              </button>
            ) : null}
          </div>
        </form>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          All Books &amp; E-Books ({books.length})
        </h2>

        {loadingBooks ? (
          <div className="mt-4 space-y-3" role="status" aria-label="Loading books">
            {[0, 1, 2].map((idx) => (
              <div key={idx} className="h-24 animate-pulse border border-rule bg-paper-alt/50" />
            ))}
          </div>
        ) : books.length === 0 ? (
          <p className="mt-4 border border-dashed border-rule p-8 text-center text-sm text-ink-soft">
            No books entered yet. Use the form above to publish your first E-Book.
          </p>
        ) : (
          <div className="mt-4 space-y-4">
            {books.map((book) => {
              const ebookHref = resolveFileUrl(book.ebookUrl);
              return (
                <div
                  key={book._id}
                  className="flex flex-col justify-between gap-4 border border-rule bg-paper p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase">
                      <span
                        className={`px-2 py-0.5 ${
                          book.status === "published"
                            ? "bg-teal text-paper"
                            : "bg-paper-alt text-ink-soft"
                        }`}
                      >
                        {book.status}
                      </span>
                      <span className="text-gold">{book.category}</span>
                      <span className="text-ink-soft">{book.format}</span>
                      {book.isbn ? <span className="text-ink-soft">ISBN {book.isbn}</span> : null}
                    </div>
                    <h3 className="mt-1.5 font-serif text-xl font-semibold text-ink">{book.title}</h3>
                    <p className="mt-1 text-xs text-ink-soft">
                      {book.authors.map((a) => `${a.name} (${a.role})`).join(", ")} ·{" "}
                      {book.publicationYear}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => startEdit(book)}
                      className="border border-ink-soft px-3 py-1.5 text-xs font-medium text-ink hover:border-teal hover:text-teal"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleStatus(book)}
                      className="border border-rule bg-paper-alt px-3 py-1.5 text-xs text-ink hover:border-teal"
                    >
                      {book.status === "published" ? "Move to Draft" : "Publish"}
                    </button>
                    {book.status === "published" ? (
                      <Link
                        href={`/books/detail/?slug=${encodeURIComponent(book.slug)}`}
                        className="border border-teal px-3 py-1.5 text-xs font-medium text-teal hover:bg-teal hover:text-paper"
                      >
                        View Live
                      </Link>
                    ) : null}
                    {ebookHref ? (
                      <a
                        href={ebookHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-rule px-3 py-1.5 text-xs text-ink-soft hover:text-ink"
                      >
                        File
                      </a>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => deleteBook(book)}
                      className="border border-rule px-3 py-1.5 text-xs text-burgundy hover:border-burgundy"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </Container>
  );
}
