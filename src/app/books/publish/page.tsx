import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { CONTACT_EMAIL, PUBLISHER_NAME, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Publish a Book with CrossField Books",
  description: `Book proposal guidelines, ISBN registration, E-Book production, and editorial review at ${PUBLISHER_NAME}.`,
  alternates: { canonical: absoluteUrl("books/publish") },
};

const BOOK_TYPES = [
  {
    name: "E-Books (Open Access & Digital)",
    desc: "Fast-turnaround digital scholarly books published in searchable PDF and EPUB editions with permanent bibliographic metadata.",
  },
  {
    name: "Research Monographs",
    desc: "Single- or multi-authored deep research studies across sciences, engineering, humanities, social sciences, and interdisciplinary domains.",
  },
  {
    name: "Academic Textbooks",
    desc: "Structured undergraduate and postgraduate course textbooks authored by experienced faculty and subject specialists.",
  },
  {
    name: "Edited Volumes & Conference Books",
    desc: "Coordinated thematic collections and peer-reviewed conference chapter volumes managed with named volume editors.",
  },
];

const STEPS = [
  "Submit Book Proposal (Title, Synopsis, Tentative Table of Contents, Target Audience, & Author/Editor CVs)",
  "Editorial & Scope Evaluation (Assessed for scholarly contribution, originality, and market/academic fit)",
  "Manuscript Submission & Peer Review (Single-anonymous or external chapter evaluation before final acceptance)",
  "Copyediting, Cover Layout & ISBN Registration (Prepared for digital PDF/EPUB and print-on-demand formats)",
  "Publication in CrossField Books Catalog (Live book landing page, citation export, and distribution)",
];

export default function PublishBookPage() {
  return (
    <Container className="max-w-5xl py-16">
      <SectionHeading
        as="h1"
        eyebrow="CrossField Books · Author & Editor Guide"
        title="Publish a Book or E-Book"
        description={`${PUBLISHER_NAME} welcomes scholarly book proposals from researchers, faculty members, volume editors, and academic conferences.`}
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {BOOK_TYPES.map((type) => (
          <div key={type.name} className="border border-rule bg-paper-alt/40 p-6">
            <h2 className="font-serif text-xl font-semibold text-ink">{type.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{type.desc}</p>
          </div>
        ))}
      </div>

      <section className="mt-14 border-t border-rule pt-10">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Book Publishing Workflow
        </h2>
        <ol className="mt-6 space-y-4">
          {STEPS.map((step, i) => (
            <li key={i} className="flex gap-4 border border-rule bg-paper p-4 text-sm">
              <span className="font-mono text-xs font-semibold text-teal">0{i + 1}</span>
              <span className="text-ink">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14 border border-rule bg-paper-alt p-8">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Submit a Book Proposal
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
          Send your proposed title, 300-word synopsis, tentative chapter outline, sample chapter (if
          available), and short academic biographies of authors/editors to our publishing desk.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=CrossField%20Books%20Proposal`}
            className="border border-teal bg-teal px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-teal-soft"
          >
            Email Proposal to {CONTACT_EMAIL}
          </a>
          <Link
            href="/books/"
            className="border border-ink-soft px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-teal hover:text-teal"
          >
            Browse Published Books
          </Link>
        </div>
      </section>
    </Container>
  );
}
