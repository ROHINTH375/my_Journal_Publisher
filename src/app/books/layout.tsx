import type { Metadata } from "next";
import { PUBLISHER_NAME, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "CrossField Books & E-Book Catalog",
  description: `Scholarly research monographs, academic textbooks, reference works, edited volumes, and digital E-Books published by ${PUBLISHER_NAME}.`,
  alternates: {
    canonical: absoluteUrl("books"),
  },
};

export default function BooksLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
