export default function LatticeMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="32" height="32" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 6V30M24 6V30M6 12H30M6 24H30" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
      <rect x="10" y="10" width="4" height="4" fill="#5b3a99" />
      <rect x="22" y="10" width="4" height="4" fill="#b5622a" />
      <rect x="10" y="22" width="4" height="4" fill="#b5622a" />
      <rect x="22" y="22" width="4" height="4" fill="#5b3a99" />
    </svg>
  );
}
