export default function TreinosLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6 pb-24">
      {/* Header skeleton */}
      <div className="mb-8">
        <div className="h-10 w-48 bg-muted animate-pulse rounded mb-2" />
        <div className="h-5 w-64 bg-muted animate-pulse rounded" />
      </div>

      {/* Cards skeleton */}
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div 
            key={i}
            className="h-40 bg-card border border-border rounded-xl animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}
