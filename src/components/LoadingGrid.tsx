function SkeletonCard() {
  return (
    <div className="bg-white border border-[var(--color-border)] rounded-2xl overflow-hidden flex flex-col">
      <div className="aspect-square animate-shimmer" />
      <div className="p-4 flex flex-col gap-3">
        <div className="h-3 w-16 rounded-full animate-shimmer" />
        <div className="space-y-1.5">
          <div className="h-4 w-full rounded animate-shimmer" />
          <div className="h-4 w-3/4 rounded animate-shimmer" />
        </div>
        <div className="space-y-1">
          <div className="h-3 w-full rounded animate-shimmer" />
          <div className="h-3 w-5/6 rounded animate-shimmer" />
          <div className="h-3 w-2/3 rounded animate-shimmer" />
        </div>
        <div className="flex gap-1 items-center">
          {[...Array(5)].map((_, i) => <div key={i} className="w-3 h-3 rounded-sm animate-shimmer" />)}
          <div className="h-3 w-20 ml-1 rounded animate-shimmer" />
        </div>
        <div className="flex items-end justify-between pt-3 border-t border-[var(--color-border)]">
          <div className="space-y-1">
            <div className="h-5 w-20 rounded animate-shimmer" />
            <div className="h-3 w-14 rounded animate-shimmer" />
          </div>
          <div className="h-5 w-16 rounded-full animate-shimmer" />
        </div>
      </div>
    </div>
  )
}

export function LoadingGrid({ count = 8 }: { count?: number }) {
  return (
    <div>
      <div className="flex items-center justify-between py-4 border-b border-[var(--color-border)] mb-6">
        <div className="h-4 w-24 rounded animate-shimmer" />
        <div className="flex gap-2">
          {[...Array(4)].map((_, i) => <div key={i} className="h-7 w-20 rounded-full animate-shimmer" />)}
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {Array.from({ length: count }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    </div>
  )
}