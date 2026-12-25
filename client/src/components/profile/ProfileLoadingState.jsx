// Renders the profile page loading skeleton.
export default function ProfileLoadingState({ isAdmin }) {
  return (
    <section className="space-y-6" aria-label="Loading profile">
      {/* Header skeleton */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
        <div className="h-16 w-16 shrink-0 rounded-full bg-slate-200 motion-safe:animate-pulse sm:h-20 sm:w-20" />
        <div className="flex-1 space-y-2.5">
          <div className="h-6 w-48 rounded bg-slate-200 motion-safe:animate-pulse" />
          <div className="h-4 w-56 rounded bg-slate-100 motion-safe:animate-pulse" />
        </div>
      </div>

      {/* Stat cards skeleton */}
      <div
        className={`grid grid-cols-1 gap-3 sm:gap-4 ${
          isAdmin ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'
        }`}
      >
        {(isAdmin ? [0, 1, 2, 3] : [0, 1, 2]).map((item) => (
          <div
            key={item}
            className="h-28 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"
          >
            <div className="h-3 w-24 rounded bg-slate-200 motion-safe:animate-pulse" />
            <div className="mt-4 h-7 w-12 rounded bg-slate-200 motion-safe:animate-pulse" />
          </div>
        ))}
      </div>

      {/* Edit & recent reports skeleton */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="h-64 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm lg:col-span-5" />
        <div className="h-64 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm lg:col-span-7" />
      </div>
    </section>
  );
}
