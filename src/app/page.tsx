import Link from "next/link";
import Container from "@/components/container";
import HomeFeaturedBooks from "@/components/home-featured-books";
import {
  CONTACT_EMAIL,
  JOURNAL_FULL_TITLE,
  JOURNAL_URL,
  PUBLISHER_ESTABLISHED,
  PUBLISHER_LOCATION,
  PUBLISHER_NAME,
  PUBLISHER_NIC,
} from "@/lib/site";

const METRICS = [
  { value: "21 Dec 2026", label: "Established" },
  { value: "Udyam Micro", label: "Registered Enterprise" },
  { value: "NIC 58132", label: "Journals & Periodicals" },
  { value: "Salem, India", label: "Registered Location" },
];

const CORPORATE_FACTS = [
  { label: "Publisher Name", value: PUBLISHER_NAME },
  {
    label: "Legal Registration",
    value: `Sole proprietorship established ${PUBLISHER_ESTABLISHED}; Udyam Micro Enterprise registration issued 22 December 2026.`,
  },
  { label: "Registered Location", value: PUBLISHER_LOCATION },
  { label: "Primary Activity", value: PUBLISHER_NIC },
  { label: "Flagship Journal", value: `${JOURNAL_FULL_TITLE} (${JOURNAL_URL}/)` },
  {
    label: "Publishing Divisions",
    value: "CrossField Journals (open-access periodicals) & CrossField Books (E-Books, monographs, textbooks, edited volumes)",
  },
  { label: "Official Email", value: CONTACT_EMAIL },
];

const PRINCIPLES = [
  {
    n: "01",
    title: "Editorial Independence",
    desc: "Peer-review and acceptance decisions are governed strictly by academic merit, independent of APCs, waivers, or commercial services.",
  },
  {
    n: "02",
    title: "Transparent Standards",
    desc: "We never claim ISSN, ISBN, DOI, or database indexing status ahead of formal assignment and verification.",
  },
  {
    n: "03",
    title: "Open Knowledge Access",
    desc: "CrossField Journals publishes under CC BY 4.0 open access, and CrossField Books supports open-access and affordable academic E-Books.",
  },
  {
    n: "04",
    title: "Author & Partner Support",
    desc: "Optional manuscript analysis, template formatting, conference publishing, and institutional collaboration programmes.",
  },
];

export default function PublisherHomePage() {
  return (
    <>
      <section className="border-b border-rule bg-paper">
        <Container className="py-16 lg:py-24">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">
            Independent Scholarly Publisher · India
          </p>
          <h1 className="mt-4 max-w-4xl font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl lg:text-6xl">
            Publishing trustworthy interdisciplinary journals and academic books.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
            {PUBLISHER_NAME} is an Udyam-registered academic publishing enterprise dedicated to
            transparent editorial workflows, open-access research dissemination, scholarly
            monographs, and digital E-Book publishing.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/books/"
              className="border border-teal bg-teal px-6 py-3 text-sm font-medium text-paper transition-colors hover:border-teal-soft hover:bg-teal-soft"
            >
              Explore CrossField Books
            </Link>
            <a
              href={`${JOURNAL_URL}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-ink-soft px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-teal hover:text-teal"
            >
              Visit Crossfield Journal &rarr;
            </a>
            <Link
              href="/books/publish/"
              className="border border-rule bg-paper-alt px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-teal hover:text-teal"
            >
              Publish a Book
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-rule pt-8 sm:grid-cols-4">
            {METRICS.map((m) => (
              <div key={m.label}>
                <p className="inline-block border-b-2 border-gold font-mono text-xl font-medium text-ink sm:text-2xl">
                  {m.value}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-rule bg-paper-alt">
        <Container className="py-16">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">Our Divisions</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-ink">
            Journals &amp; Books Programmes
          </h2>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="flex flex-col justify-between border border-rule border-t-2 border-t-teal bg-paper p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-teal">
                    Division 01
                  </span>
                  <span className="border border-rule bg-paper-alt px-2.5 py-0.5 font-mono text-[10px] uppercase text-ink-soft">
                    Open-Access Periodical
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-ink">
                  CrossField Journals
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  Flagship periodical:{" "}
                  <strong className="font-medium text-ink">{JOURNAL_FULL_TITLE}</strong>.
                  Single-anonymous peer review across engineering, sciences, humanities, health,
                  and social sciences under CC BY 4.0.
                </p>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-ink-soft">
                  <li>Original Research, Review &amp; Perspective Articles</li>
                  <li>100% inaugural APC waiver for first two issues</li>
                  <li>OJS editorial workflow &amp; Google Scholar metadata</li>
                </ul>
              </div>
              <div className="mt-6 flex flex-wrap gap-5 border-t border-rule pt-4 text-sm font-medium">
                <a
                  href={`${JOURNAL_URL}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal hover:text-teal-soft"
                >
                  Open Crossfield Journal &rarr;
                </a>
                <Link href="/journals/" className="text-ink-soft hover:text-teal">
                  Division details
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between border border-rule border-t-2 border-t-gold bg-paper p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-gold">
                    Division 02
                  </span>
                  <span className="border border-rule bg-paper-alt px-2.5 py-0.5 font-mono text-[10px] uppercase text-ink-soft">
                    E-Books &amp; Monographs
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-ink">
                  CrossField Books
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  Dedicated academic book and digital E-Book publishing division supporting authors,
                  volume editors, and institutions from manuscript review through ISBN registration
                  and distribution.
                </p>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-ink-soft">
                  <li>Open-Access &amp; Digital E-Books (PDF &amp; EPUB)</li>
                  <li>Research Monographs, Textbooks &amp; Reference Works</li>
                  <li>Edited Volumes, Conference Books &amp; ISBN Registration</li>
                </ul>
              </div>
              <div className="mt-6 flex flex-wrap gap-5 border-t border-rule pt-4 text-sm font-medium">
                <Link href="/books/" className="text-teal hover:text-teal-soft">
                  Browse Books Catalog &rarr;
                </Link>
                <Link href="/books/publish/" className="text-ink-soft hover:text-teal">
                  Publish a Book
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-rule bg-paper">
        <Container className="py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">
                CrossField Books Catalog
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-ink">
                Latest Books &amp; E-Books
              </h2>
            </div>
            <Link href="/books/" className="text-sm font-medium text-teal hover:text-teal-soft">
              View full catalog &rarr;
            </Link>
          </div>
          <HomeFeaturedBooks />
        </Container>
      </section>

      <section className="border-b border-rule bg-paper-alt/60">
        <Container className="py-16">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">Corporate Profile</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-ink">
            Publisher at a Glance
          </h2>
          <dl className="mt-6 divide-y divide-rule border border-rule bg-paper">
            {CORPORATE_FACTS.map((row) => (
              <div
                key={row.label}
                className="grid gap-1 px-5 py-4 sm:grid-cols-[220px_1fr] sm:gap-6"
              >
                <dt className="font-mono text-xs uppercase tracking-wide text-ink-soft">
                  {row.label}
                </dt>
                <dd className="text-sm leading-relaxed text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-paper">
        <Container className="py-16">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">Governance</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-ink">
            Operating Principles
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((p) => (
              <div key={p.n} className="border border-rule bg-paper-alt/40 p-5">
                <span className="font-mono text-xs text-gold">{p.n}</span>
                <h3 className="mt-2 font-serif text-lg font-semibold text-ink">{p.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-soft">{p.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
