import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import {
  CONTACT_EMAIL,
  JOURNAL_FULL_TITLE,
  JOURNAL_URL,
  PUBLISHER_LOCATION,
  PUBLISHER_NAME,
  PUBLISHER_SITE_URL,
  absoluteUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Registered Office",
  description: `Official contact information and corporate registration details for ${PUBLISHER_NAME}.`,
  alternates: { canonical: absoluteUrl("contact") },
};

export default function ContactPage() {
  return (
    <Container className="max-w-4xl py-16">
      <SectionHeading
        as="h1"
        eyebrow="Official Contact"
        title="Contact CrossField Publishers"
        description="Reach the publishing house for book proposals, institutional collaborations, author services, or journal inquiries."
      />

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="border border-rule bg-paper-alt/40 p-7">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">Publisher</p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">{PUBLISHER_NAME}</h2>
          <dl className="mt-5 space-y-3 text-sm text-ink-soft">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                Publishing Status
              </dt>
              <dd className="text-ink">Independent Scholarly Publisher (Est. 21 Dec 2026)</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                Location
              </dt>
              <dd className="text-ink">{PUBLISHER_LOCATION}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                Official Email
              </dt>
              <dd>
                <a href={`mailto:${CONTACT_EMAIL}`} className="font-mono text-teal hover:underline">
                  {CONTACT_EMAIL}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                Publisher Portal
              </dt>
              <dd className="font-mono text-xs text-ink">{PUBLISHER_SITE_URL}/</dd>
            </div>
          </dl>
        </div>

        <div className="border border-rule bg-paper p-7">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold">
            Publishing Divisions
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">Direct Channels</h2>
          <ul className="mt-5 space-y-4 text-sm text-ink-soft">
            <li className="border-b border-rule pb-3">
              <strong className="block text-ink">Journal Editorial Office</strong>
              <span>{JOURNAL_FULL_TITLE}</span>
              <div className="mt-1">
                <a
                  href={`${JOURNAL_URL}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-teal hover:underline"
                >
                  {JOURNAL_URL}/ &rarr;
                </a>
              </div>
            </li>
            <li className="border-b border-rule pb-3">
              <strong className="block text-ink">CrossField Books &amp; E-Books</strong>
              <span>Monographs, textbooks, edited volumes &amp; ISBN registration</span>
              <div className="mt-1 flex gap-4">
                <Link href="/books/" className="text-xs font-medium text-teal hover:underline">
                  Browse Books &rarr;
                </Link>
                <Link
                  href="/books/publish/"
                  className="text-xs font-medium text-ink-soft hover:text-teal"
                >
                  Submit Proposal
                </Link>
              </div>
            </li>
            <li>
              <strong className="block text-ink">Manuscript &amp; Formatting Services</strong>
              <Link href="/services/" className="mt-1 inline-block text-xs font-medium text-teal hover:underline">
                View services &rarr;
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </Container>
  );
}
