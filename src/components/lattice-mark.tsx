import Image from "next/image";

export default function LatticeMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <span className={`relative inline-block shrink-0 ${className}`}>
      <Image src="/logo-mark.png" alt="" fill sizes="64px" className="object-contain" />
    </span>
  );
}
