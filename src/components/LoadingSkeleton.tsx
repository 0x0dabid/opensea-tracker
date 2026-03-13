export default function LoadingSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="glass-card">
            <div className="h-10 w-10 rounded-lg bg-white/[0.05]" />
            <div className="mt-4 space-y-2">
              <div className="h-3 w-20 rounded bg-white/[0.05]" />
              <div className="h-7 w-32 rounded bg-white/[0.05]" />
            </div>
          </div>
        ))}
      </div>

      {/* XP Section */}
      <div className="glass-card">
        <div className="h-6 w-40 rounded bg-white/[0.05]" />
        <div className="mt-6 flex justify-center">
          <div className="h-12 w-48 rounded bg-white/[0.05]" />
        </div>
        <div className="mt-6 h-3 rounded-full bg-white/[0.05]" />
        <div className="mt-6 grid grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 rounded-xl bg-white/[0.03]" />
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="glass-card">
        <div className="h-6 w-40 rounded bg-white/[0.05]" />
        <div className="mt-6 h-72 rounded-xl bg-white/[0.03]" />
      </div>
    </div>
  );
}
