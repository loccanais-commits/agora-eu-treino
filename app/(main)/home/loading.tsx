export default function HomeLoading() {
  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header skeleton */}
      <div className="bg-card border-b border-border">
        <div className="max-w-4xl mx-auto p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-muted animate-pulse" />
              <div className="space-y-2">
                <div className="h-3 w-12 bg-muted animate-pulse rounded" />
                <div className="h-5 w-32 bg-muted animate-pulse rounded" />
              </div>
            </div>
            <div className="w-10 h-10 rounded-full bg-muted animate-pulse" />
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Stats skeleton */}
        <div className="grid grid-cols-2 gap-4">
          <div className="h-28 bg-card border border-border rounded-xl animate-pulse" />
          <div className="h-28 bg-card border border-border rounded-xl animate-pulse" />
        </div>

        {/* Calendar skeleton */}
        <div className="h-32 bg-card border border-border rounded-xl animate-pulse" />

        {/* Workout card skeleton */}
        <div className="h-48 bg-card border border-border rounded-xl animate-pulse" />
      </div>
    </div>
  );
}
