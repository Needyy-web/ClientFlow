import { tableWrapperClass } from "@/app/config/ui";

type OrdersPageSkeletonProps = {
  withHeaderAction?: boolean;
};

export default function OrdersPageSkeleton({
  withHeaderAction = false,
}: OrdersPageSkeletonProps) {
  return (
    <div className="p-8 w-full max-w-[1100px] mx-auto">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-8 w-40 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
          <div className="h-4 w-64 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
        </div>
        {withHeaderAction ? (
          <div className="h-10 w-40 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-700" />
        ) : null}
      </div>
      <div className={tableWrapperClass}>
        <div className="flex gap-4 border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 p-4">
          {Array.from({ length: 7 }).map((_, index) => (
            <div
              key={index}
              className="h-4 flex-1 animate-pulse rounded bg-slate-200 dark:bg-slate-700"
            />
          ))}
        </div>
        {Array.from({ length: 6 }).map((_, rowIndex) => (
          <div
            key={rowIndex}
            className="flex gap-4 border-b border-slate-100 dark:border-slate-800 p-4 last:border-b-0"
          >
            {Array.from({ length: 7 }).map((_, cellIndex) => (
              <div
                key={cellIndex}
                className="h-4 flex-1 animate-pulse rounded bg-slate-200 dark:bg-slate-700"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
