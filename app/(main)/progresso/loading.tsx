export default function ProgressoLoading() {
  return (
    <div className="min-h-screen bg-background p-6 pb-24">
      {/* Header skeleton */}
      <div className="mb-8">
        <div className="h-10 w-48 bg-muted animate-pulse rounded mb-2" />
        <div className="h-5 w-64 bg-muted animate-pulse rounded" />
      </div>

      {/* Stats skeleton */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="h-28 bg-card border border-border rounded-xl animate-pulse" />
        <div className="h-28 bg-card border border-border rounded-xl animate-pulse" />
      </div>

      {/* Calendar skeleton */}
      <div className="h-64 bg-card border border-border rounded-xl animate-pulse mb-6" />

      {/* Chart skeleton */}
      <div className="h-48 bg-card border border-border rounded-xl animate-pulse" />
    </div>
  );
}
