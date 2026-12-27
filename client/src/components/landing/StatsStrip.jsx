// Purpose: Shows the four live report totals that overlap the hero edge.
import { AlertTriangle, CheckCircle2, Clock3, Layers3 } from 'lucide-react';
import NumberTicker from '../ui/NumberTicker';
import { Card } from '../ui/card';
import { Skeleton } from '../ui/skeleton';

const STAT_ITEMS = [
  { key: 'total', label: 'Total', Icon: Layers3, accent: 'text-[#123B65]', bar: 'bg-[#123B65]' },
  { key: 'reported', label: 'Reported', Icon: AlertTriangle, accent: 'text-red-600', bar: 'bg-red-500' },
  { key: 'inProgress', label: 'In Progress', Icon: Clock3, accent: 'text-amber-700', bar: 'bg-amber-500' },
  { key: 'resolved', label: 'Resolved', Icon: CheckCircle2, accent: 'text-[#168AAD]', bar: 'bg-[#48B8A0]' },
];

export default function StatsStrip({ stats, loading, error }) {
  const hasStats = !loading && !error && Boolean(stats);

  return (
    <div className="relative z-20 mx-auto -mt-10 max-w-7xl px-4 sm:-mt-14 sm:px-6">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {STAT_ITEMS.map(({ key, label, Icon, accent, bar }) => (
          <Card
            key={key}
            className="relative min-h-[132px] overflow-hidden border-white/80 p-4 shadow-xl sm:min-h-[148px] sm:p-5"
          >
            <div className={`absolute inset-x-0 top-0 h-1 ${bar}`} aria-hidden="true" />
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-500 sm:text-xs">
                  {label}
                </p>
                <div className="mt-3 text-3xl font-black tracking-tight text-[#172B4D] sm:text-4xl">
                  {loading ? (
                    <Skeleton className="h-10 w-16" />
                  ) : hasStats ? (
                    <NumberTicker value={stats[key] ?? 0} />
                  ) : (
                    '—'
                  )}
                </div>
              </div>
              <Icon className={`h-6 w-6 ${accent}`} aria-hidden="true" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
