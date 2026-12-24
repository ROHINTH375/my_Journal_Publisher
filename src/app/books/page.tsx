"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import BookCoverCard from "@/components/book-cover-card";
import { BOOK_CATEGORIES, fetchPublishedBooks, type Book } from "@/lib/books-api";
import { resolveFileUrl } from "@/lib/site";

function BooksCatalogInner() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "all";

  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState(initialCategory);

  useEffect(() => {
    let active = true;
    fetchPublishedBooks()
      .then((list) => {
        if (active) setBooks(list);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : "Could not load catalog.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((book) => {
      if (categoryFilter !== "all" && book.category !== categoryFilter) return false;
      if (!q) return true;
      const hay = [
        book.title,
        book.subtitle,
        book.isbn,
        book.synopsis,
        ...book.subjects,
        ...book.authors.map((a) => `${a.name} ${a.affiliation}`),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [books, query, categoryFilter]);

  return (
    <Container className="py-16">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-rule pb-8">
        <SectionHeading
          as="h1"
          eyebrow="Division 02 · CrossField Books"
          title="Books & E-Book Catalog"
          description="Scholarly research monographs, academic textbooks, reference works, edited volumes, and digital E-Books published by CrossField Publishers."
        />
        <Link
          href="/books/publish/"
          className="shrink-0 border border-teal bg-teal px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-teal-soft"
        >
          Publish a Book &rarr;
        </Link>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex-1">
          <label htmlFor="book-search" className="sr-only">
            Search books by title, author, subject, or ISBN
          </label>
          <input
            id="book-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, author, ISBN, or subject…"
            className="w-full border border-ink-soft bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-soft focus:border-teal focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="book-category" className="sr-only">
            Filter by book category
          </label>
          <select
            id="book-category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full border border-ink-soft bg-paper px-4 py-3 text-sm text-ink focus:border-teal focus:outline-none sm:w-64"
          >
            <option value="all">All categories</option>
            {BOOK_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-80 animate-pulse border border-rule bg-paper-alt/50" />
          ))}
        </div>
      ) : error ? (
        <p className="mt-10 border border-burgundy/40 bg-paper-alt p-6 text-sm text-burgundy">
          {error}
        </p>
      ) : filtered.length === 0 ? (
        <div className="mt-10 border border-dashed border-rule bg-paper-alt/30 p-10 text-center">
          <p className="font-serif text-xl text-ink">
            {books.length === 0 ? "No books published yet" : "No matching books found"}
          </p>
          <p className="mx-auto mt-2 max-w-xl text-sm text-ink-soft">
            {books.length === 0
              ? "Titles published in the CrossField Books Admin panel appear here immediately."
              : "Try clearing your search query or switching the category filter."}
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <Link
              href="/books/publish/"
              className="border border-teal bg-teal px-5 py-2.5 text-sm font-medium text-paper hover:bg-teal-soft"
            >
              Submit a Book Proposal
            </Link>
            <Link
              href="/admin/login/"
              className="border border-ink-soft px-5 py-2.5 text-sm font-medium text-ink hover:border-teal hover:text-teal"
            >
              Admin Sign In
            </Link>
          </div>
        </div>
      ) : (
        <>
          <p className="mt-4 font-mono text-xs text-ink-soft" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "title" : "titles"} available
          </p>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((book) => {
              const ebookHref = resolveFileUrl(book.ebookUrl);
              return (
                <article
                  key={book._id}
                  className="flex flex-col justify-between border border-rule bg-paper p-5 transition-colors hover:border-teal"
                >
                  <div>
                    <Link
                      href={`/books/detail/?slug=${encodeURIComponent(book.slug)}`}
                      className="block"
                    >
                      <BookCoverCard book={book} compact />
                    </Link>
                    <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wide">
                      <span className="text-gold">{book.category}</span>
                      <span className="text-rule">|</span>
                      <span className="text-ink-soft">{book.format}</span>
                    </div>
                    <Link
                      href={`/books/detail/?slug=${encodeURIComponent(book.slug)}`}
                      className="mt-1.5 block"
                    >
                      <h2 className="font-serif text-xl font-semibold text-teal hover:text-teal-soft">
                        {book.title}
                      </h2>
                    </Link>
                    {book.subtitle ? (
                      <p className="mt-0.5 text-xs text-ink-soft">{book.subtitle}</p>
                    ) : null}
                    <p className="mt-2 text-xs font-medium text-ink">
                      {book.authors.map((a) => `${a.name} (${a.role})`).join(", ")}
                    </p>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-soft">
                      {book.synopsis}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-rule pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-ink-soft">
                      <span>{book.isbn ? `ISBN: ${book.isbn}` : `Year: ${book.publicationYear}`}</span>
                      <span>{book.openAccess ? "Open Access" : book.price || "Digital"}</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-3">
                      <Link
                        href={`/books/detail/?slug=${encodeURIComponent(book.slug)}`}
                        className="border border-ink-soft px-3 py-1.5 text-xs font-medium text-ink hover:border-teal hover:text-teal"
                      >
                        Book Details
                      </Link>
                      {ebookHref ? (
                        <a
                          href={ebookHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border border-teal bg-teal px-3 py-1.5 text-xs font-medium text-paper hover:bg-teal-soft"
                        >
                          Download E-Book
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}
    </Container>
  );
}

export default function BooksCatalogPage() {
  return (
    <Suspense
      fallback={
        <Container className="py-16">
          <div className="h-64 animate-pulse border border-rule bg-paper-alt/50" />
        </Container>
      }
    >
      <BooksCatalogInner />
    </Suspense>
  );
}
