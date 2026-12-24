"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Container from "@/components/container";
import BookCoverCard from "@/components/book-cover-card";
import { fetchPublishedBookBySlug, type Book } from "@/lib/books-api";
import { PUBLISHER_NAME, resolveFileUrl, safeExternalUrl } from "@/lib/site";

function BookDetailInner() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug") ?? "";

  const [book, setBook] = useState<Book | null>(null);
  const [loadedSlug, setLoadedSlug] = useState<string | null>(null);
  const [copied, setCopied] = useState<string>("");
  const loading = Boolean(slug) && loadedSlug !== slug;

  useEffect(() => {
    if (!slug) return;
    let active = true;
    fetchPublishedBookBySlug(slug)
      .then((res) => {
        if (active) setBook(res);
      })
      .catch(() => {
        if (active) setBook(null);
      })
      .finally(() => {
        if (active) setLoadedSlug(slug);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <Container className="max-w-5xl py-16">
        <div className="h-96 animate-pulse border border-rule bg-paper-alt/50" />
      </Container>
    );
  }

  if (!book) {
    return (
      <Container className="max-w-3xl py-20 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">CrossField Books</p>
        <h1 className="mt-3 font-serif text-3xl text-ink">Book not found</h1>
        <p className="mt-3 text-sm text-ink-soft">
          The requested book record is unavailable or still in draft status.
        </p>
        <Link
          href="/books/"
          className="mt-6 inline-block border border-teal bg-teal px-5 py-2.5 text-sm font-medium text-paper hover:bg-teal-soft"
        >
          Back to Books Catalog
        </Link>
      </Container>
    );
  }

  const ebookHref = resolveFileUrl(book.ebookUrl);
  const epubHref = resolveFileUrl(book.epubUrl);
  const licenseHref = safeExternalUrl(book.licenseUrl);
  const authorLine = book.authors.map((a) => a.name).join(", ");
  const apaCitation = `${authorLine} (${book.publicationYear}). ${book.title}${
    book.subtitle ? `: ${book.subtitle}` : ""
  }. ${PUBLISHER_NAME}.${book.isbn ? ` ISBN ${book.isbn}.` : ""}`;
  const bibtexCitation = `@book{${book.slug.replace(/[^a-z0-9]/gi, "_")},
  title     = {${book.title}${book.subtitle ? `: ${book.subtitle}` : ""}},
  author    = {${book.authors.map((a) => a.name).join(" and ")}},
  publisher = {${PUBLISHER_NAME}},
  year      = {${book.publicationYear}}${book.isbn ? `,\n  isbn      = {${book.isbn}}` : ""}
}`;

  async function copyText(label: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  }

  return (
    <Container className="max-w-5xl py-16">
      <Link href="/books/" className="font-mono text-xs text-teal hover:underline">
        &larr; Back to Books Catalog
      </Link>

      <div className="mt-8 grid gap-10 md:grid-cols-[260px_1fr] md:items-start">
        <div className="space-y-4">
          <BookCoverCard book={book} />
          {ebookHref ? (
            <a
              href={ebookHref}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full border border-teal bg-teal px-4 py-3 text-center text-sm font-medium text-paper transition-colors hover:bg-teal-soft"
            >
              Download E-Book (PDF / Primary)
            </a>
          ) : null}
          {epubHref ? (
            <a
              href={epubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full border border-ink-soft bg-paper px-4 py-2.5 text-center text-sm font-medium text-ink transition-colors hover:border-teal hover:text-teal"
            >
              Download EPUB Edition
            </a>
          ) : null}
        </div>

        <div>
          <p className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.14em]">
            <span className="text-gold">{book.category}</span>
            <span className="text-rule">|</span>
            <span className="text-teal">{book.format}</span>
            <span className="text-rule">|</span>
            <span className="text-ink-soft">
              {book.openAccess ? "Open Access" : book.price || "Digital Edition"}
            </span>
          </p>

          <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            {book.title}
          </h1>
          {book.subtitle ? (
            <p className="mt-2 font-serif text-lg text-ink-soft">{book.subtitle}</p>
          ) : null}

          <div className="mt-6 space-y-2 border-y border-rule py-4">
            {book.authors.map((person, idx) => (
              <div key={`${person.name}-${idx}`} className="text-sm">
                <span className="font-medium text-ink">{person.name}</span>{" "}
                <span className="font-mono text-[11px] uppercase text-teal">({person.role})</span>
                {person.affiliation ? (
                  <span className="text-ink-soft"> — {person.affiliation}</span>
                ) : null}
              </div>
            ))}
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-4 border border-rule bg-paper-alt/40 p-5 text-xs sm:grid-cols-3">
            <div>
              <dt className="font-mono uppercase text-ink-soft">Publisher</dt>
              <dd className="mt-1 font-medium text-ink">{PUBLISHER_NAME}</dd>
            </div>
            <div>
              <dt className="font-mono uppercase text-ink-soft">ISBN</dt>
              <dd className="mt-1 font-mono text-ink">{book.isbn || "Pending assignment"}</dd>
            </div>
            <div>
              <dt className="font-mono uppercase text-ink-soft">Year / Edition</dt>
              <dd className="mt-1 text-ink">
                {book.publicationYear} · {book.edition}
              </dd>
            </div>
            <div>
              <dt className="font-mono uppercase text-ink-soft">Pages</dt>
              <dd className="mt-1 text-ink">{book.pages ? `${book.pages} pages` : "Digital"}</dd>
            </div>
            <div>
              <dt className="font-mono uppercase text-ink-soft">Language</dt>
              <dd className="mt-1 text-ink">{book.language}</dd>
            </div>
            <div>
              <dt className="font-mono uppercase text-ink-soft">License / Access</dt>
              <dd className="mt-1 text-ink">
                {licenseHref ? (
                  <a
                    href={licenseHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal hover:underline"
                  >
                    {book.license}
                  </a>
                ) : (
                  book.license
                )}
              </dd>
            </div>
          </dl>

          <section className="mt-8">
            <h2 className="font-serif text-xl font-semibold text-ink">Synopsis</h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink-soft">
              {book.synopsis}
            </p>
          </section>

          {book.subjects.length > 0 ? (
            <section className="mt-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-ink-soft">
                Subjects &amp; Keywords
              </h2>
              <div className="mt-2 flex flex-wrap gap-2">
                {book.subjects.map((subj) => (
                  <span
                    key={subj}
                    className="border border-rule bg-paper-alt px-3 py-1 font-mono text-xs text-ink"
                  >
                    {subj}
                  </span>
                ))}
              </div>
            </section>
          ) : null}

          {book.tableOfContents.length > 0 ? (
            <section className="mt-8 border-t border-rule pt-6">
              <h2 className="font-serif text-xl font-semibold text-ink">Table of Contents</h2>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-ink-soft">
                {book.tableOfContents.map((ch, idx) => (
                  <li key={idx}>{ch}</li>
                ))}
              </ol>
            </section>
          ) : null}

          <section className="mt-8 border border-rule bg-paper-alt/40 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-teal">
                Cite This Book
              </h2>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => copyText("APA", apaCitation)}
                  className="border border-rule bg-paper px-3 py-1 font-mono text-[11px] text-ink hover:border-teal"
                >
                  {copied === "APA" ? "Copied APA!" : "Copy APA"}
                </button>
                <button
                  type="button"
                  onClick={() => copyText("BibTeX", bibtexCitation)}
                  className="border border-rule bg-paper px-3 py-1 font-mono text-[11px] text-ink hover:border-teal"
                >
                  {copied === "BibTeX" ? "Copied BibTeX!" : "Copy BibTeX"}
                </button>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-ink">{apaCitation}</p>
          </section>
        </div>
      </div>
    </Container>
  );
}

export default function BookDetailPage() {
  return (
    <Suspense
      fallback={
        <Container className="max-w-5xl py-16">
          <div className="h-96 animate-pulse border border-rule bg-paper-alt/50" />
        </Container>
      }
    >
      <BookDetailInner />
    </Suspense>
  );
}
