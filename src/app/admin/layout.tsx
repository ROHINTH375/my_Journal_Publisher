import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Publishing Admin",
  robots: { index: false, follow: false },
};

export default function PublisherAdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
