export default function PerfilLoading() {
  return (
    <div className="min-h-screen bg-background p-6 pb-24">
      {/* Avatar skeleton */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-24 h-24 rounded-full bg-muted animate-pulse mb-4" />
        <div className="h-7 w-40 bg-muted animate-pulse rounded mb-2" />
        <div className="h-5 w-56 bg-muted animate-pulse rounded" />
      </div>

      {/* Cards skeleton */}
      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div 
            key={i}
            className="h-16 bg-card border border-border rounded-xl animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}
