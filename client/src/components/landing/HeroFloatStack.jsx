// Purpose: Composes the hero's real-data glass cards with gentle motion.
import { CalendarDays, MapPin, Percent } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import StatusBadge from '../StatusBadge';
import { Skeleton } from '../ui/skeleton';
import { formatDate } from '../../utils/formatters';
import StatusPanel from './StatusPanel';

function FloatingCard({ children, className, duration = 5.5, delay = 0 }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration, delay, repeat: Infinity, ease: 'easeInOut' }
      }
    >
      {children}
    </motion.div>
  );
}

export default function HeroFloatStack({
  stats,
  statsLoading,
  statsError,
  onRetryStats,
  latestReport,
  reportsLoading,
}) {
  const hasStats = !statsLoading && !statsError && Boolean(stats);
  const total = stats?.total ?? 0;
  const resolved = stats?.resolved ?? 0;
  const resolvedShare = total > 0 ? Math.round((resolved / total) * 100) : 0;

  return (
    <div className="mx-auto grid w-full max-w-xl items-start gap-4 md:grid-cols-[minmax(0,1.2fr)_minmax(210px,0.8fr)]">
      <FloatingCard className="relative z-20 md:row-span-2" duration={5.8}>
        <StatusPanel
          stats={stats}
          loading={statsLoading}
          error={statsError}
          onRetry={onRetryStats}
        />
      </FloatingCard>

      <FloatingCard
        className="relative z-20 hidden md:block"
        duration={6.4}
        delay={0.7}
      >
        <div className="rounded-3xl border border-white/60 bg-white/25 p-5 text-white shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/20">
                <Percent className="h-4 w-4" aria-hidden="true" />
              </span>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-white">
                Resolution pulse
              </p>
            </div>
            <span className="text-2xl font-black">
              {statsLoading ? '—' : hasStats ? `${resolvedShare}%` : '—'}
            </span>
          </div>
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/25">
            <div
              className="h-full rounded-full bg-white transition-[width] duration-500 motion-reduce:transition-none"
              style={{ width: `${hasStats ? resolvedShare : 0}%` }}
            />
          </div>
          <p className="mt-3 text-[11px] font-medium text-white">
            Share of reports marked resolved
          </p>
        </div>
      </FloatingCard>

      <FloatingCard
        className="relative z-20 hidden md:block"
        duration={6.9}
        delay={1.1}
      >
        <div className="rounded-3xl border border-white/60 bg-white/25 p-5 text-white shadow-2xl backdrop-blur-xl">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-white">
            Latest report
          </p>
          {reportsLoading ? (
            <div className="mt-3 space-y-2">
              <Skeleton className="h-5 w-4/5 bg-white/30" />
              <Skeleton className="h-3 w-1/2 bg-white/30" />
            </div>
          ) : latestReport ? (
            <>
              <h3 className="mt-3 line-clamp-2 text-base font-extrabold leading-snug text-white">
                {latestReport.title}
              </h3>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1 text-white/90">
                  <MapPin className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                  {latestReport.city}
                </span>
                <span className="inline-flex items-center gap-1 text-white/90">
                  <CalendarDays className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                  {formatDate(latestReport.date)}
                </span>
              </div>
              <div className="mt-4">
                <StatusBadge status={latestReport.status} />
              </div>
            </>
          ) : (
            <p className="mt-3 text-sm text-white/90">No reports yet.</p>
          )}
        </div>
      </FloatingCard>
    </div>
  );
}
