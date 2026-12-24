"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Container from "./container";
import LatticeMark from "./lattice-mark";
import { PUBLISHER_NAME } from "@/lib/site";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/journals/", label: "Journals" },
  { href: "/books/", label: "Books" },
  { href: "/books/publish/", label: "Publish a Book" },
  { href: "/services/", label: "Services" },
  { href: "/contact/", label: "Contact" },
];

export default function PublisherHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper">
      <Container className="flex flex-wrap items-center justify-between gap-6 py-4">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <LatticeMark className="h-9 w-9 text-ink" />
          <div className="leading-tight">
            <span className="block font-serif text-xl font-semibold tracking-tight text-ink">
              {PUBLISHER_NAME}
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
              Academic Journals &amp; Books
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex lg:items-center lg:gap-1" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative px-3 py-2 text-sm transition-colors ${
                  active ? "font-medium text-ink" : "text-ink-soft hover:text-ink"
                }`}
              >
                {link.label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-[1px] h-[2px] bg-teal"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center border border-ink-soft text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="publisher-mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="font-mono text-xs">{open ? "✕" : "☰"}</span>
        </button>
      </Container>

      {open ? (
        <nav
          id="publisher-mobile-nav"
          aria-label="Mobile"
          className="border-t border-rule bg-paper-alt lg:hidden"
        >
          <Container className="flex flex-col py-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-b border-rule/60 py-3 text-sm text-ink last:border-b-0"
              >
                {link.label}
              </Link>
            ))}
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
