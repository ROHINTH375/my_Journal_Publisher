import Image from "next/image";
import type { Book } from "@/lib/books-api";
import { resolveFileUrl } from "@/lib/site";

export default function BookCoverCard({
  book,
  compact = false,
}: {
  book: Pick<Book, "title" | "subtitle" | "category" | "authors" | "coverUrl">;
  compact?: boolean;
}) {
  const coverSrc = resolveFileUrl(book.coverUrl);

  if (coverSrc) {
    return (
      <div className="relative aspect-[3/4] w-full overflow-hidden border border-rule bg-paper-alt">
        <Image
          src={coverSrc}
          alt={`Cover of ${book.title}`}
          fill
          sizes="(max-width: 768px) 100vw, 320px"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex aspect-[3/4] w-full flex-col justify-between border border-rule bg-ink text-paper ${
        compact ? "p-4" : "p-6"
      }`}
      style={{
        backgroundImage: "radial-gradient(rgba(250,249,244,0.12) 1px, transparent 1.5px)",
        backgroundSize: "18px 18px",
      }}
    >
      <div>
        <span className="inline-block border-b border-gold pb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-gold">
          CrossField Books
        </span>
        <p
          className={`mt-4 font-serif font-semibold leading-snug text-paper ${
            compact ? "text-base line-clamp-4" : "text-xl"
          }`}
        >
          {book.title}
        </p>
        {book.subtitle && !compact ? (
          <p className="mt-2 text-xs leading-relaxed text-ink-faint line-clamp-3">
            {book.subtitle}
          </p>
        ) : null}
      </div>
      <div className="border-t border-white/15 pt-3">
        <p className="text-xs text-paper/90 line-clamp-1">
          {book.authors?.map((a) => a.name).join(", ") || "CrossField Publishers"}
        </p>
        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wide text-gold">
          {book.category}
        </p>
      </div>
    </div>
  );
}
