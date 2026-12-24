import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono, Fraunces } from "next/font/google";
import PublisherHeader from "@/components/publisher-header";
import PublisherFooter from "@/components/publisher-footer";
import {
  CONTACT_EMAIL,
  JOURNAL_URL,
  PUBLISHER_NAME,
  PUBLISHER_SITE_URL,
  absoluteUrl,
  safeJsonLd,
} from "@/lib/site";
import "./globals.css";

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${PUBLISHER_SITE_URL}/#organization`,
  name: PUBLISHER_NAME,
  url: PUBLISHER_SITE_URL,
  email: CONTACT_EMAIL,
  logo: `${PUBLISHER_SITE_URL}/logo-mark.png`,
  foundingDate: "2026-12-21",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Salem",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  department: [
    {
      "@type": "Organization",
      name: "CrossField Journals",
      url: JOURNAL_URL,
    },
    {
      "@type": "Organization",
      name: "CrossField Books",
      url: absoluteUrl("books"),
    },
  ],
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PUBLISHER_SITE_URL),
  title: {
    default: `${PUBLISHER_NAME} — Scholarly Journals & Books`,
    template: `%s — ${PUBLISHER_NAME}`,
  },
  description:
    "CrossField Publishers is an independent Udyam-registered scholarly publishing enterprise operating CrossField Journals and CrossField Books.",
  openGraph: {
    type: "website",
    siteName: PUBLISHER_NAME,
    title: `${PUBLISHER_NAME} — Scholarly Journals & Books`,
    description:
      "Independent academic publisher of Crossfield: A Journal of Interdisciplinary Research and CrossField Books (monographs, textbooks, reference works, and E-Books).",
    url: absoluteUrl(),
    images: [`${PUBLISHER_SITE_URL}/og-image.png`],
  },
  alternates: {
    canonical: absoluteUrl(),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plexMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper font-sans text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(ORGANIZATION_JSON_LD) }}
        />
        <PublisherHeader />
        <main className="flex-1">{children}</main>
        <PublisherFooter />
      </body>
    </html>
  );
}
