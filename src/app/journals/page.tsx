import type { Metadata } from "next";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { CONTACT_EMAIL, JOURNAL_FULL_TITLE, JOURNAL_URL, PUBLISHER_NAME, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "CrossField Journals",
  description: `Scholarly journal publishing division of ${PUBLISHER_NAME}, featuring ${JOURNAL_FULL_TITLE}.`,
  alternates: { canonical: absoluteUrl("journals") },
};

const JOURNAL_LINKS = [
  { label: "Journal Homepage", href: `${JOURNAL_URL}/` },
  { label: "Submit a Manuscript", href: `${JOURNAL_URL}/submit/` },
  { label: "Aim and Scope", href: `${JOURNAL_URL}/aim-and-scope/` },
  { label: "Editorial Board", href: `${JOURNAL_URL}/board/` },
  { label: "Author Guidelines", href: `${JOURNAL_URL}/guidelines/` },
  { label: "Manuscript Templates (.docx)", href: `${JOURNAL_URL}/manuscript-template/` },
  { label: "Peer Review Policy", href: `${JOURNAL_URL}/peer-review/` },
  { label: "Waiver and Discount Policy", href: `${JOURNAL_URL}/waivers/` },
  { label: "Publication Policies (All 19)", href: `${JOURNAL_URL}/policies/` },
];

export default function JournalsDivisionPage() {
  return (
    <Container className="max-w-5xl py-16">
      <SectionHeading
        as="h1"
        eyebrow="Division 01 · Scholarly Periodicals"
        title="CrossField Journals"
        description={`${PUBLISHER_NAME} develops peer-reviewed open-access scholarly journals designed to connect researchers across disciplines.`}
      />

      <div className="mt-10 border border-rule border-t-2 border-t-teal bg-paper-alt/40 p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">
            Flagship Publication
          </p>
          <span className="border border-rule bg-paper px-3 py-1 font-mono text-[11px] text-ink-soft">
            e-ISSN: Not yet received
          </span>
        </div>

        <h2 className="mt-3 font-serif text-2xl font-semibold text-ink sm:text-3xl">
          {JOURNAL_FULL_TITLE}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft">
          An international, multidisciplinary, single-anonymous peer-reviewed, open-access scholarly
          journal publishing Original Research Articles, Review Articles, and Perspective Articles
          under the Creative Commons Attribution 4.0 International License (CC BY 4.0). All
          manuscripts accepted in the inaugural first two issues receive a 100% APC waiver.
        </p>

        <dl className="mt-6 grid gap-4 border-y border-rule py-5 text-xs sm:grid-cols-3">
          <div>
            <dt className="font-mono uppercase tracking-wide text-ink-soft">Journal URL</dt>
            <dd className="mt-1 font-mono text-ink">{JOURNAL_URL}/</dd>
          </div>
          <div>
            <dt className="font-mono uppercase tracking-wide text-ink-soft">Publication Format</dt>
            <dd className="mt-1 text-ink">Online Open Access (Quarterly · CC BY 4.0)</dd>
          </div>
          <div>
            <dt className="font-mono uppercase tracking-wide text-ink-soft">Editorial Contact</dt>
            <dd className="mt-1 font-mono text-ink">{CONTACT_EMAIL}</dd>
          </div>
        </dl>

        <div className="mt-6">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-soft">
            Direct Journal Navigation
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {JOURNAL_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border border-rule bg-paper px-4 py-3 text-sm font-medium text-teal transition-colors hover:border-teal hover:text-teal-soft"
                >
                  {item.label} &rarr;
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Container>
  );
}
