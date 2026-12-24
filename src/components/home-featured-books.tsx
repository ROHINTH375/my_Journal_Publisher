"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import BookCoverCard from "./book-cover-card";
import { fetchPublishedBooks, type Book } from "@/lib/books-api";
import { resolveFileUrl } from "@/lib/site";

export default function HomeFeaturedBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchPublishedBooks()
      .then((list) => {
        if (active) setBooks(list.slice(0, 3));
      })
      .catch(() => {
        if (active) setBooks([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {[0, 1, 2].map((idx) => (
          <div key={idx} className="h-64 animate-pulse border border-rule bg-paper-alt/50 p-5" />
        ))}
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="mt-8 border border-rule bg-paper-alt/40 p-8">
        <p className="font-serif text-xl text-ink">Inaugural CrossField Books Catalogue Preparing</p>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
          CrossField Books is welcoming proposals for peer-reviewed research monographs, academic
          textbooks, reference works, edited volumes, and open-access E-Books. Forthcoming scholarly
          titles and E-Books will be featured in this catalogue upon publication.
        </p>
        <div className="mt-5 flex flex-wrap gap-4">
          <Link
            href="/books/publish/"
            className="border border-teal bg-teal px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-teal-soft"
          >
            Submit a Book Proposal
          </Link>
          <Link
            href="/books/"
            className="border border-ink-soft px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-teal hover:text-teal"
          >
            Browse Books Division
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {books.map((book) => {
        const ebookHref = resolveFileUrl(book.ebookUrl);
        return (
          <article
            key={book._id}
            className="flex flex-col justify-between border border-rule bg-paper p-5 transition-colors hover:border-teal"
          >
            <div>
              <Link href={`/books/detail/?slug=${encodeURIComponent(book.slug)}`} className="block">
                <BookCoverCard book={book} compact />
              </Link>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-wide text-gold">
                {book.category} · {book.format}
              </p>
              <Link href={`/books/detail/?slug=${encodeURIComponent(book.slug)}`} className="mt-1 block">
                <h3 className="font-serif text-lg font-semibold text-teal hover:text-teal-soft">
                  {book.title}
                </h3>
              </Link>
              <p className="mt-1 text-xs text-ink-soft">
                {book.authors.map((a) => `${a.name} (${a.role})`).join(", ")}
              </p>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-soft">
                {book.synopsis}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-3 text-xs">
              <Link
                href={`/books/detail/?slug=${encodeURIComponent(book.slug)}`}
                className="font-medium text-teal hover:text-teal-soft"
              >
                View details &rarr;
              </Link>
              {ebookHref ? (
                <a
                  href={ebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] text-ink hover:text-teal"
                >
                  Download E-Book
                </a>
              ) : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}
