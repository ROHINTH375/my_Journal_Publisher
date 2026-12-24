"use client";

import { useEffect } from "react";
import Link from "next/link";
import Container from "@/components/container";
import LatticeMark from "@/components/lattice-mark";

export default function PublisherErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Publisher error boundary caught:", error);
  }, [error]);

  return (
    <Container className="flex max-w-2xl flex-col items-center py-24 text-center sm:py-32">
      <LatticeMark className="h-14 w-14 text-ink" />
      <p className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-burgundy">
        Something went wrong
      </p>
      <h1 className="mt-3 font-serif text-3xl text-ink sm:text-4xl">
        We couldn&apos;t load this page cleanly.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
        An unexpected error interrupted this view. Please try again or return to CrossField
        Publishers.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <button
          type="button"
          onClick={reset}
          className="border border-teal bg-teal px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-teal-soft"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="border border-ink-soft px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-teal hover:text-teal"
        >
          Publisher Home
        </Link>
      </div>
    </Container>
  );
}
