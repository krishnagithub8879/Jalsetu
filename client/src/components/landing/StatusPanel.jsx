// Purpose: Renders the primary glass water status card in the hero stack.
import { RotateCcw, Waves } from 'lucide-react';
import NumberTicker from '../ui/NumberTicker';

export default function StatusPanel({ stats, loading, error, onRetry }) {
  const hasStats = !loading && !error && Boolean(stats);
  const reported = stats?.reported ?? 0;
  const inProgress = stats?.inProgress ?? 0;
  const resolved = stats?.resolved ?? 0;

  return (
    <div className="rounded-3xl border border-white/40 bg-white/20 p-5 text-white shadow-2xl backdrop-blur-xl sm:p-6">
      <div className="flex items-center justify-between gap-3 border-b border-white/20 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/20">
            <Waves className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/70">
              Live overview
            </p>
            <p className="text-base font-black">Water status board</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
          <span className="h-1.5 w-1.5 rounded-full bg-[#48B8A0] motion-safe:animate-pulse" aria-hidden="true" />
          Live
        </span>
      </div>

      <p className="mt-5 text-2xl font-black tracking-tight sm:text-3xl">
        Every report, tracked.
      </p>

      <div className="mt-5 grid grid-cols-3 gap-2">
        {[
          ['Reported', reported, 'text-red-100'],
          ['In Progress', inProgress, 'text-amber-100'],
          ['Resolved', resolved, 'text-emerald-100'],
        ].map(([label, value, labelClass]) => (
          <div key={label} className="rounded-2xl border border-white/15 bg-white/10 px-2 py-3 text-center">
            <p className={`text-[9px] font-extrabold uppercase tracking-wide ${labelClass}`}>
              {label}
            </p>
            <p className="mt-1 text-2xl font-black">
              {hasStats ? <NumberTicker value={value} /> : '—'}
            </p>
          </div>
        ))}
      </div>

      {error && (
        <div className="mt-4 flex items-center justify-between gap-2 rounded-2xl border border-red-200/50 bg-red-950/20 px-3 py-2 text-xs text-white">
          <span>Could not load live stats.</span>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1 font-bold underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Retry
          </button>
        </div>
      )}
    </div>
  );
}
