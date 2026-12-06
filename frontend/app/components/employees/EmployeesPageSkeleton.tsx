import { tableWrapperClass } from "@/app/config/ui";

type EmployeesPageSkeletonProps = {
  withHeaderAction?: boolean;
  withInvitations?: boolean;
};

export default function EmployeesPageSkeleton({
  withHeaderAction = false,
  withInvitations = false,
}: EmployeesPageSkeletonProps) {
  return (
    <div className="p-8 w-full max-w-[1100px] mx-auto">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-8 w-48 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
          <div className="h-4 w-72 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
        </div>
        {withHeaderAction ? (
          <div className="h-10 w-48 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-700" />
        ) : null}
      </div>
      <div className={tableWrapperClass}>
        <div className="flex gap-4 border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 p-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-4 flex-1 animate-pulse rounded bg-slate-200 dark:bg-slate-700"
            />
          ))}
        </div>
        {Array.from({ length: 5 }).map((_, rowIndex) => (
          <div
            key={rowIndex}
            className="flex gap-4 border-b border-slate-100 dark:border-slate-800 p-4 last:border-b-0"
          >
            {Array.from({ length: 4 }).map((_, cellIndex) => (
              <div
                key={cellIndex}
                className="h-4 flex-1 animate-pulse rounded bg-slate-200 dark:bg-slate-700"
              />
            ))}
          </div>
        ))}
      </div>
      {withInvitations ? (
        <div className="mt-8 space-y-3">
          <div className="h-6 w-56 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
          <div className="h-32 animate-pulse rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900" />
        </div>
      ) : null}
    </div>
  );
}
