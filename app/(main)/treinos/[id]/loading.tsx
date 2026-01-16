export default function WorkoutPreviewLoading() {
  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header skeleton */}
      <div className="bg-card border-b border-border sticky top-0 z-10 shadow-sm">
        <div className="max-w-4xl mx-auto p-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-muted animate-pulse" />
            <div className="flex-1 space-y-2">
              <div className="h-6 w-48 bg-muted animate-pulse rounded" />
              <div className="h-4 w-64 bg-muted animate-pulse rounded" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Info card skeleton */}
        <div className="h-32 bg-card border border-border rounded-xl animate-pulse" />

        {/* Exercise list skeleton */}
        <div className="space-y-2">
          <div className="h-6 w-32 bg-muted animate-pulse rounded mb-4" />
          {[1, 2, 3, 4].map((i) => (
            <div 
              key={i}
              className="h-28 bg-card border border-border rounded-xl animate-pulse"
            />
          ))}
        </div>
      </div>

      {/* Button skeleton fixo */}
      <div className="fixed bottom-20 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent">
        <div className="max-w-4xl mx-auto">
          <div className="w-full h-14 bg-muted animate-pulse rounded-lg" />
        </div>
      </div>
    </div>
  );
}
