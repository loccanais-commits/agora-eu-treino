export default function EquipamentosLoading() {
  return (
    <div className="p-4 space-y-6">
      {/* Header skeleton */}
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-muted animate-pulse" />
        <div className="space-y-2">
          <div className="h-7 w-56 bg-muted animate-pulse rounded" />
          <div className="h-5 w-72 bg-muted animate-pulse rounded" />
        </div>
      </div>

      {/* Grid skeleton */}
      <div className="grid gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div 
            key={i}
            className="h-28 bg-card border border-border rounded-xl animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}
