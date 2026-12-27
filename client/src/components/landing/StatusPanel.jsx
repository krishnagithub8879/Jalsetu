// Purpose: Displays the landing page status board with live animated totals.
import { RotateCcw } from 'lucide-react';
import NumberTicker from '../ui/NumberTicker';

export default function StatusPanel({ stats, loading, error, onRetry }) {
  const hasStats = !loading && !error && Boolean(stats);
  const total = stats?.total ?? 0;
  const reported = stats?.reported ?? 0;
  const inProgress = stats?.inProgress ?? 0;
  const resolved = stats?.resolved ?? 0;
  const resolvedShare = total > 0 ? Math.round((resolved / total) * 100) : 0;

  return (
    <div className="relative flex min-h-[380px] flex-col items-center justify-center rounded-3xl border border-[#48B8A0]/30 bg-white/70 p-4 shadow-sm sm:min-h-[460px] sm:p-8">
      {/* The glow gives the live board a soft teal focal point. */}
      <div
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#48B8A0]/30 blur-3xl sm:h-80 sm:w-80"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute hidden h-96 w-96 rounded-full border border-[#168AAD]/15 sm:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute hidden h-72 w-72 rounded-full border border-[#123B65]/10 sm:block"
        aria-hidden="true"
      />

      <div
        className="mb-3 self-start rounded-2xl border border-slate-200/90 bg-white px-3.5 py-2 shadow-md sm:absolute sm:left-6 sm:top-6 sm:z-20 sm:mb-0 sm:-rotate-2"
        aria-hidden="true"
      >
        <p className="text-[11px] font-bold tracking-wide text-[#123B65]">
          <span className="text-[#168AAD]">01 / REPORT:</span> Speak up.
        </p>
      </div>

      <div className="relative z-10 w-full max-w-[390px] rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xl sm:p-6">
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#123B65] text-sm font-extrabold tracking-tight text-white">
              J.
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
              WATER STATUS BOARD
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
            <span
              className="h-1.5 w-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse"
              aria-hidden="true"
            />
            LIVE
          </span>
        </div>

        <p className="mt-5 text-2xl font-black tracking-tight text-[#123B65] sm:text-3xl">
          Every report, tracked.
        </p>

        <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
          <div className="rounded-2xl border border-red-100 bg-red-50/70 px-2 py-3">
            <p className="text-[10px] font-bold uppercase tracking-wide text-red-700">
              Reported
            </p>
            <p className="mt-1 text-2xl font-black text-[#172B4D] sm:text-3xl">
              {hasStats ? <NumberTicker value={reported} /> : '—'}
            </p>
          </div>

          <div className="rounded-2xl border border-amber-100 bg-amber-50/80 px-2 py-3">
            <p className="text-[10px] font-bold uppercase tracking-wide text-amber-800">
              In Progress
            </p>
            <p className="mt-1 text-2xl font-black text-[#172B4D] sm:text-3xl">
              {hasStats ? <NumberTicker value={inProgress} /> : '—'}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-100 bg-emerald-50/80 px-2 py-3">
            <p className="text-[10px] font-bold uppercase tracking-wide text-emerald-700">
              Resolved
            </p>
            <p className="mt-1 text-2xl font-black text-[#172B4D] sm:text-3xl">
              {hasStats ? <NumberTicker value={resolved} /> : '—'}
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
            <span>Resolved share</span>
            <span className="font-bold text-[#123B65]">
              {hasStats ? `${resolvedShare}%` : '—'}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#168AAD] to-[#48B8A0] transition-[width] duration-300 motion-reduce:transition-none"
              style={{ width: `${hasStats ? resolvedShare : 0}%` }}
            />
          </div>
        </div>

        {error && (
          <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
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
