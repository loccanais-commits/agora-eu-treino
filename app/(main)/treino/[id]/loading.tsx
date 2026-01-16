export default function TreinoExecucaoLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white pb-24">
      {/* Header skeleton */}
      <div className="bg-black/40 backdrop-blur-md border-b border-white/10 sticky top-0 z-20">
        <div className="max-w-4xl mx-auto p-4">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-full bg-white/10 animate-pulse" />
            <div className="text-center">
              <div className="h-10 w-24 bg-white/10 animate-pulse rounded" />
            </div>
            <div className="w-10 h-10 rounded-full bg-white/10 animate-pulse" />
          </div>

          {/* Progress bar skeleton */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <div className="h-4 w-32 bg-white/10 animate-pulse rounded" />
              <div className="h-4 w-12 bg-white/10 animate-pulse rounded" />
            </div>
            <div className="h-2 w-full bg-white/10 animate-pulse rounded-full" />
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Exercise Card skeleton */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl overflow-hidden">
          {/* Thumbnail skeleton */}
          <div className="h-64 bg-white/5 animate-pulse" />
          
          {/* Exercise Info skeleton */}
          <div className="p-6 space-y-4">
            <div className="h-8 w-3/4 bg-white/10 animate-pulse rounded" />
            <div className="h-5 w-1/2 bg-white/10 animate-pulse rounded" />
            
            {/* Sets skeleton */}
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div 
                  key={i}
                  className="h-20 bg-white/5 animate-pulse rounded-2xl"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Button skeleton */}
        <div className="h-16 w-full bg-white/10 animate-pulse rounded-lg" />
      </div>
    </div>
  );
}
