export default function Loading() {
  return (
    <div className="p-8 w-full max-w-[1100px] mx-auto">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-8 w-40 animate-pulse rounded bg-slate-200" />
          <div className="h-4 w-64 animate-pulse rounded bg-slate-200" />
        </div>
        <div className="h-10 w-40 animate-pulse rounded-lg bg-slate-200" />
      </div>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex gap-4 border-b border-slate-200 bg-slate-100 p-4">
          {Array.from({ length: 7 }).map((_, index) => (
            <div
              key={index}
              className="h-4 flex-1 animate-pulse rounded bg-slate-200"
            />
          ))}
        </div>
        {Array.from({ length: 6 }).map((_, rowIndex) => (
          <div
            key={rowIndex}
            className="flex gap-4 border-b border-slate-100 p-4 last:border-b-0"
          >
            {Array.from({ length: 7 }).map((_, cellIndex) => (
              <div
                key={cellIndex}
                className="h-4 flex-1 animate-pulse rounded bg-slate-200"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
