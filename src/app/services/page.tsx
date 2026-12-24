import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { CONTACT_EMAIL, PUBLISHER_NAME, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Author & Institutional Services",
  description: `Manuscript analysis, template formatting, conference publishing, and institutional collaboration services from ${PUBLISHER_NAME}.`,
  alternates: { canonical: absoluteUrl("services") },
};

const SERVICES = [
  {
    title: "Manuscript Analysis Services",
    desc: "Structural clarity assessment, abstract and keyword alignment check, reference completeness verification, and pre-submission readiness notes.",
    note: "Strictly optional and completely independent of peer review and editorial acceptance.",
  },
  {
    title: "Template Formatting Services",
    desc: "Professional typesetting and layout preparation according to journal or book templates, APA 7th edition reference styling, table/figure styling, and final PDF/EPUB readiness.",
    note: "Does not influence peer review outcome or editorial decisions.",
  },
  {
    title: "Book & E-Book Production",
    desc: "End-to-end editorial preparation, cover layout, digital PDF/EPUB generation, and ISBN registration support for scholarly books, textbooks, and monographs.",
    note: "Available for authored manuscripts and edited academic volumes.",
  },
  {
    title: "Institutional & Conference Publishing",
    desc: "Exploratory partnerships with universities, departments, and conference organizers for edited proceedings, institutional monograph series, and journal development.",
    note: "Every arrangement follows documented editorial governance and COPE standards.",
  },
];

export default function ServicesPage() {
  return (
    <Container className="max-w-5xl py-16">
      <SectionHeading
        as="h1"
        eyebrow="Publishing Support"
        title="Author & Institutional Services"
        description={`${PUBLISHER_NAME} provides optional scholarly publishing support and institutional partnership programmes alongside our journal and book divisions.`}
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {SERVICES.map((svc) => (
          <section key={svc.title} className="border border-rule bg-paper-alt/40 p-6">
            <h2 className="font-serif text-xl font-semibold text-ink">{svc.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{svc.desc}</p>
            <p className="mt-4 border-t border-rule pt-3 font-mono text-[11px] text-teal">
              {svc.note}
            </p>
          </section>
        ))}
      </div>

      <div className="mt-12 border border-rule bg-paper-alt p-8">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Request Service Information or Collaboration
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
          Contact our editorial &amp; publishing office directly to discuss manuscript formatting,
          E-Book production, or institutional publishing collaborations. Using author support services
          is never mandatory and has zero bearing on peer review decisions.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=Publishing%20Services%20Inquiry`}
            className="border border-teal bg-teal px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-teal-soft"
          >
            Email {CONTACT_EMAIL}
          </a>
          <Link
            href="/books/publish/"
            className="border border-ink-soft px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-teal hover:text-teal"
          >
            Book Publishing Programme
          </Link>
        </div>
      </div>
    </Container>
  );
}
