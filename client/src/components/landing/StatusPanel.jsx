// Purpose: Displays landing page summary counts and a retry action.
import { RotateCcw } from 'lucide-react';

/**
 * Right-column Hero visual: a layered Water Status Board built purely with Tailwind shapes.
 * Displays live Reported, In Progress, and Resolved counts plus the computed resolved share.
 */
export default function StatusPanel({ stats, loading, error, onRetry }) {
  const hasStats = !loading && !error && Boolean(stats);
  const total = stats?.total ?? 0;
  const reported = stats?.reported ?? 0;
  const inProgress = stats?.inProgress ?? 0;
  const resolved = stats?.resolved ?? 0;

  // Guard against division by zero when computing the resolved share percentage
  const resolvedShare = total > 0 ? Math.round((resolved / total) * 100) : 0;

  return (
    <div className="relative flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-slate-200/70 bg-white/60 p-5 sm:min-h-[410px] sm:p-10">
      {/* Soft teal glow behind the status board */}
      <div
        className="pointer-events-none absolute h-56 w-56 rounded-full bg-[#48B8A0]/25 blur-3xl sm:h-64 sm:w-64"
        aria-hidden="true"
      />

      {/* Two faint concentric orbit rings (hidden on small mobile screens for clarity) */}
      <div
        className="pointer-events-none absolute hidden h-80 w-80 rounded-full border border-[#168AAD]/15 sm:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute hidden h-60 w-60 rounded-full border border-[#123B65]/10 sm:block"
        aria-hidden="true"
      />

      {/* Floating note 1 (top-left on tablet/desktop) */}
      <div
        className="mb-3 self-start rounded-2xl border border-slate-200/90 bg-white px-3.5 py-2 shadow-md sm:absolute sm:left-6 sm:top-6 sm:z-20 sm:mb-0 sm:-rotate-2"
        aria-hidden="true"
      >
        <p className="text-[11px] font-bold tracking-wide text-[#123B65]">
          <span className="text-[#168AAD]">01 / REPORT:</span> Speak up.
        </p>
      </div>

      {/* Main white panel card */}
      <div className="relative z-10 w-full max-w-[330px] rounded-2xl border border-slate-200/90 bg-white p-5 shadow-lg">
        {/* Top row: "J." mini logo, board label, and LIVE badge */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#123B65] text-xs font-extrabold tracking-tight text-white">
              J.
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
              WATER STATUS BOARD
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
            <span
              className="h-1.5 w-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse"
              aria-hidden="true"
            />
            LIVE
          </span>
        </div>

        {/* Big phrase */}
        <p className="mt-4 text-xl font-extrabold tracking-tight text-[#123B65]">
          Every report, tracked.
        </p>

        {/* Three live numbers from getStats() */}
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl border border-slate-100 bg-red-50/60 px-2 py-2.5">
            <p className="text-[10px] font-bold uppercase tracking-wide text-red-700">
              Reported
            </p>
            <p className="mt-1 text-lg font-extrabold text-[#172B4D]">
              {hasStats ? reported : '—'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-100 bg-amber-50/70 px-2 py-2.5">
            <p className="text-[10px] font-bold uppercase tracking-wide text-amber-800">
              In Progress
            </p>
            <p className="mt-1 text-lg font-extrabold text-[#172B4D]">
              {hasStats ? inProgress : '—'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-100 bg-emerald-50/70 px-2 py-2.5">
            <p className="text-[10px] font-bold uppercase tracking-wide text-emerald-700">
              Resolved
            </p>
            <p className="mt-1 text-lg font-extrabold text-[#172B4D]">
              {hasStats ? resolved : '—'}
            </p>
          </div>
        </div>

        {/* Thin progress bar showing resolved share */}
        <div className="mt-4 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
            <span>Resolved share</span>
            <span className="font-bold text-[#123B65]">
              {hasStats ? `${resolvedShare}%` : '—'}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#168AAD] to-[#48B8A0] transition-[width] duration-300 motion-reduce:transition-none"
              style={{
                width: `${hasStats ? resolvedShare : 0}%`,
              }}
            />
          </div>
        </div>

        {/* Small retry link if getStats() fails */}
        {error && (
          <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
            <span>Could not load live stats.</span>
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-1 font-bold underline underline-offset-2 hover:text-red-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Retry
            </button>
          </div>
        )}
      </div>

      {/* Floating note 2 (bottom-right on tablet/desktop) */}
      <div
        className="mt-3 self-end rounded-2xl border border-slate-200/90 bg-white px-3.5 py-2 shadow-md sm:absolute sm:bottom-6 sm:right-6 sm:z-20 sm:mt-0 sm:rotate-2"
        aria-hidden="true"
      >
        <p className="text-[11px] font-bold tracking-wide text-[#123B65]">
          <span className="text-[#48B8A0]">02 / TRACK:</span> See it through.
        </p>
      </div>
    </div>
  );
}
