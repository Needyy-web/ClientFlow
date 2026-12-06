export default function Loading() {
  return (
    <div className="p-8 w-full max-w-[1100px] mx-auto">
      <div className="mb-6 space-y-2">
        <div className="h-8 w-40 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
        <div className="h-4 w-64 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
      </div>
      <div className="h-64 animate-pulse rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900" />
    </div>
  );
}
