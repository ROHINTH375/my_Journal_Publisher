export default function SectionHeading({
  as = "h2",
  eyebrow,
  title,
  description,
}: {
  as?: "h1" | "h2";
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  const Heading = as;
  const headingClass =
    as === "h1"
      ? "font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-5xl"
      : "font-serif text-2xl font-semibold leading-tight text-ink sm:text-3xl";

  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">{eyebrow}</p>
      ) : null}
      <Heading className={`${eyebrow ? "mt-2" : ""} ${headingClass}`}>{title}</Heading>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-ink-soft">{description}</p>
      ) : null}
    </div>
  );
}
