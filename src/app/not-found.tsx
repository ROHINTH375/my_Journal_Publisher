import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFoundPage() {
  return (
    <Container className="max-w-2xl py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">404</p>
      <h1 className="mt-3 font-serif text-3xl text-ink">Page not found</h1>
      <p className="mt-3 text-sm text-ink-soft">
        The requested page could not be found on CrossField Publishers.
      </p>
      <div className="mt-6 flex justify-center gap-4">
        <Link
          href="/"
          className="border border-teal bg-teal px-5 py-2.5 text-sm font-medium text-paper hover:bg-teal-soft"
        >
          Publisher Home
        </Link>
        <Link
          href="/books/"
          className="border border-ink-soft px-5 py-2.5 text-sm font-medium text-ink hover:border-teal hover:text-teal"
        >
          Books Catalog
        </Link>
      </div>
    </Container>
  );
}
