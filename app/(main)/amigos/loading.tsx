export default function AmigosLoading() {
  return (
    <div className="min-h-screen bg-background p-6 pb-24">
      {/* Header skeleton */}
      <div className="mb-8">
        <div className="h-10 w-32 bg-muted animate-pulse rounded mb-2" />
        <div className="h-5 w-48 bg-muted animate-pulse rounded" />
      </div>

      {/* Search skeleton */}
      <div className="h-12 bg-card border border-border rounded-xl animate-pulse mb-6" />

      {/* Friends list skeleton */}
      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div 
            key={i}
            className="h-20 bg-card border border-border rounded-xl animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}
