export function LoadingSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading games">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-2xl border border-[#DCE6F2] bg-white shadow-sm"
        >
          <div className="aspect-video w-full animate-pulse bg-[#E6EFF8]" />
          <div className="space-y-3 p-5">
            <div className="h-4 w-24 animate-pulse rounded bg-[#E6EFF8]" />
            <div className="h-5 w-3/4 animate-pulse rounded bg-[#DCE6F2]" />
            <div className="h-4 w-full animate-pulse rounded bg-[#EEF4FB]" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-[#EEF4FB]" />
            <div className="flex items-center justify-between pt-2">
              <div className="h-6 w-20 animate-pulse rounded bg-[#DCE6F2]" />
              <div className="h-9 w-28 animate-pulse rounded-xl bg-[#E6EFF8]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
