// Purpose: Displays colourful live issue categories as reusable filter cards.
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Ban,
  Gauge,
  HelpCircle,
  Wrench,
} from 'lucide-react';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';

const ISSUE_TYPE_CARDS = [
  {
    number: '01',
    eyebrow: 'WATER QUALITY',
    type: 'Contaminated Water',
    description: 'Muddy, discoloured, foul-smelling, or unsafe tap water.',
    Icon: AlertTriangle,
    iconStyle: 'bg-red-50 text-red-600',
    glowClass: 'bg-red-200/50',
    spanClass: 'lg:col-span-2',
  },
  {
    number: '02',
    eyebrow: 'SUPPLY OUTAGE',
    type: 'No Supply',
    description: 'Complete municipal water cut-off or missed supply schedules.',
    Icon: Ban,
    iconStyle: 'bg-amber-50 text-amber-700',
    glowClass: 'bg-amber-200/50',
    spanClass: '',
  },
  {
    number: '03',
    eyebrow: 'INFRASTRUCTURE',
    type: 'Pipe Leakage',
    description: 'Burst mains, leaking valves, or water wasting onto streets.',
    Icon: Wrench,
    iconStyle: 'bg-[#168AAD]/10 text-[#168AAD]',
    glowClass: 'bg-[#168AAD]/20',
    spanClass: '',
  },
  {
    number: '04',
    eyebrow: 'FLOW & PRESSURE',
    type: 'Low Pressure',
    description: 'Weak water flow unable to reach household taps or tanks.',
    Icon: Gauge,
    iconStyle: 'bg-[#123B65]/10 text-[#123B65]',
    glowClass: 'bg-slate-200/70',
    spanClass: '',
  },
  {
    number: '05',
    eyebrow: 'GENERAL',
    type: 'Other',
    description: 'Damaged meter covers, drainage risks, or other water issues.',
    Icon: HelpCircle,
    iconStyle: 'bg-[#48B8A0]/20 text-[#123B65]',
    glowClass: 'bg-[#48B8A0]/30',
    spanClass: '',
  },
];

export default function IssueTypes({
  stats,
  statsLoading,
  statsError,
  onRetryStats,
}) {
  const countsByType = (stats?.byIssueType || []).reduce((acc, entry) => {
    acc[entry.issueType] = entry.count;
    return acc;
  }, {});

  const showCounts = !statsLoading && !statsError && Boolean(stats);

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="mb-8 grid gap-4 md:grid-cols-2 md:items-end">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#168AAD]">
            01 — WHAT YOU CAN REPORT
          </p>
          <h2 className="mt-3 text-4xl font-black leading-[1.02] tracking-tight text-[#123B65] sm:text-5xl">
            <span className="block">Every water problem</span>
            <span className="block">deserves a record.</span>
          </h2>
        </div>

        <p className="max-w-md text-base leading-relaxed text-slate-600 md:justify-self-end sm:text-lg">
          Choose a category below to filter active and resolved neighbourhood
          reports across cities.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ISSUE_TYPE_CARDS.map(
          ({ number, eyebrow, type, description, Icon, iconStyle, glowClass, spanClass }) => (
            <Card
              key={type}
              className={`group relative flex min-h-[250px] flex-col overflow-hidden border-slate-200/80 p-5 transition duration-200 hover:-translate-y-1 hover:border-[#168AAD]/40 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6 ${spanClass}`}
            >
              <div className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl transition-opacity duration-200 group-hover:opacity-100 motion-reduce:transition-none ${glowClass}`} aria-hidden="true" />
              <div className="flex flex-1 flex-col gap-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className="border-[#48B8A0]/40 px-2 text-[#48B8A0]"
                    >
                      {number}
                    </Badge>
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      {eyebrow}
                    </span>
                  </div>

                  <span
                    className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl ${iconStyle}`}
                  >
                    <Icon className="h-8 w-8" aria-hidden="true" />
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-xl font-extrabold tracking-tight text-[#123B65]">
                    {type}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {description}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <Link
                  to={`/reports?type=${encodeURIComponent(type)}`}
                  className="text-xs font-bold text-[#168AAD] underline-offset-4 transition hover:text-[#123B65] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD] motion-reduce:transition-none"
                >
                  View reports
                </Link>

                <Badge variant="secondary" className="whitespace-nowrap">
                  {showCounts
                    ? `${countsByType[type] ?? 0} ${(countsByType[type] ?? 0) === 1 ? 'report' : 'reports'}`
                    : '—'}
                </Badge>
              </div>
            </Card>
          )
        )}
      </div>

      {statsError && (
        <div
          className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-medium text-red-800"
          role="alert"
        >
          <span>Issue-type counts could not be loaded.</span>
          <button
            type="button"
            onClick={onRetryStats}
            className="font-bold underline underline-offset-2 hover:text-red-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
          >
            Retry
          </button>
        </div>
      )}
    </section>
  );
}
