import Link from "next/link";
import Container from "./container";
import LatticeMark from "./lattice-mark";
import {
  CONTACT_EMAIL,
  JOURNAL_URL,
  PUBLISHER_LOCATION,
  PUBLISHER_NAME,
} from "@/lib/site";

export default function PublisherFooter() {
  return (
    <footer
      className="bg-ink text-paper"
      style={{
        backgroundImage: "radial-gradient(rgba(250,249,244,0.14) 1px, transparent 1.5px)",
        backgroundSize: "24px 24px",
      }}
    >
      <Container className="py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-gold">
              CrossField Publishers
            </h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-ink-faint">
              <li>
                <Link href="/" className="hover:text-paper">
                  Corporate Overview
                </Link>
              </li>
              <li>
                <Link href="/journals/" className="hover:text-paper">
                  CrossField Journals
                </Link>
              </li>
              <li>
                <Link href="/services/" className="hover:text-paper">
                  Author &amp; Institutional Services
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-paper">
                  Official Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-gold">
              CrossField Books
            </h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-ink-faint">
              <li>
                <Link href="/books/" className="hover:text-paper">
                  E-Book &amp; Book Catalog
                </Link>
              </li>
              <li>
                <Link href="/books/publish/" className="hover:text-paper">
                  Publish a Book / Monograph
                </Link>
              </li>
              <li>
                <Link href="/books/?category=E-Book" className="hover:text-paper">
                  Open-Access E-Books
                </Link>
              </li>
              <li>
                <Link href="/books/?category=Edited%20Volume" className="hover:text-paper">
                  Edited Volumes
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-gold">
              Flagship Journal
            </h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-ink-faint">
              <li>
                <a
                  href={`${JOURNAL_URL}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-paper"
                >
                  Crossfield Journal Portal
                </a>
              </li>
              <li>
                <a
                  href={`${JOURNAL_URL}/aim-and-scope/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-paper"
                >
                  Aim and Scope
                </a>
              </li>
              <li>
                <a
                  href={`${JOURNAL_URL}/submit/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-paper"
                >
                  Submit a Manuscript
                </a>
              </li>
              <li>
                <a
                  href={`${JOURNAL_URL}/policies/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-paper"
                >
                  Publication Policies
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-gold">
              Registered Office &amp; Admin
            </h3>
            <div className="mt-4 flex flex-col gap-2 text-sm text-ink-faint">
              <p className="text-paper">{PUBLISHER_NAME}</p>
              <p>{PUBLISHER_LOCATION}</p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-mono text-xs text-gold hover:text-paper">
                {CONTACT_EMAIL}
              </a>
              <Link href="/admin/login/" className="mt-2 text-xs text-ink-faint hover:text-paper">
                Book Publishing Admin &rarr;
              </Link>
            </div>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
          <Link href="/" className="flex items-center gap-2">
            <LatticeMark className="h-6 w-6 text-paper" />
            <span className="font-serif text-lg font-semibold tracking-tight text-paper">
              {PUBLISHER_NAME}
            </span>
          </Link>
          <p className="text-center text-xs text-ink-faint sm:text-right">
            &copy; {new Date().getFullYear()} {PUBLISHER_NAME}. Udyam-registered scholarly publishing enterprise.
          </p>
        </Container>
      </div>
    </footer>
  );
}
