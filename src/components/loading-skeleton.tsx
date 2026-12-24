export function PageLoadingSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-6 py-12" role="status" aria-label="Loading content">
      <div className="space-y-3">
        <div className="h-3 w-32 animate-pulse bg-paper-alt" />
        <div className="h-8 w-72 max-w-full animate-pulse bg-paper-alt" />
      </div>
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="h-24 animate-pulse border border-rule bg-paper-alt/55" />
        ))}
      </div>
    </div>
  );
}
