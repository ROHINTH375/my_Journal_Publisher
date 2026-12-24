import type { Metadata } from "next";
import { PUBLISHER_NAME, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book Details — CrossField Books",
  description: `Bibliographic details, synopsis, and digital downloads from ${PUBLISHER_NAME}.`,
  alternates: {
    canonical: absoluteUrl("books/detail"),
  },
};

export default function BookDetailLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
