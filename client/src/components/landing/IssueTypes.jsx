// Purpose: Displays supported water issue categories and their counts.
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Ban,
  Gauge,
  HelpCircle,
  Wrench,
} from 'lucide-react';

// Five numbered water issue categories matching the shared issue constants.
const ISSUE_TYPE_CARDS = [
  {
    number: '01',
    eyebrow: 'WATER QUALITY',
    type: 'Contaminated Water',
    description: 'Muddy, discoloured, foul-smelling, or unsafe tap water.',
    Icon: AlertTriangle,
    iconStyle: 'bg-red-50 text-red-600',
    spanClass: 'lg:col-span-2',
  },
  {
    number: '02',
    eyebrow: 'SUPPLY OUTAGE',
    type: 'No Supply',
    description: 'Complete municipal water cut-off or missed supply schedules.',
    Icon: Ban,
    iconStyle: 'bg-amber-50 text-amber-700',
    spanClass: '',
  },
  {
    number: '03',
    eyebrow: 'INFRASTRUCTURE',
    type: 'Pipe Leakage',
    description: 'Burst mains, leaking valves, or water wasting onto streets.',
    Icon: Wrench,
    iconStyle: 'bg-[#168AAD]/10 text-[#168AAD]',
    spanClass: '',
  },
  {
    number: '04',
    eyebrow: 'FLOW & PRESSURE',
    type: 'Low Pressure',
    description: 'Weak water flow unable to reach household taps or tanks.',
    Icon: Gauge,
    iconStyle: 'bg-[#123B65]/10 text-[#123B65]',
    spanClass: '',
  },
  {
    number: '05',
    eyebrow: 'GENERAL',
    type: 'Other',
    description: 'Damaged meter covers, drainage risks, or other water issues.',
    Icon: HelpCircle,
    iconStyle: 'bg-[#48B8A0]/20 text-[#123B65]',
    spanClass: '',
  },
];

/**
 * Section 01: Grid of five numbered water issue category cards.
 * Shows live per-category report counts computed from getReports().
 */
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
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Section top: eyebrow + two-line heading on left, short paragraph on right */}
      <div className="mb-8 grid gap-4 md:grid-cols-2 md:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#168AAD]">
            01 — WHAT YOU CAN REPORT
          </p>
          <h2 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-[#123B65] sm:text-4xl">
            <span className="block">Every water problem</span>
            <span className="block">deserves a record.</span>
          </h2>
        </div>

        <p className="max-w-md text-sm leading-relaxed text-slate-600 md:justify-self-end sm:text-base">
          Choose a category below to filter active and resolved neighbourhood
          reports across cities.
        </p>
      </div>

      {/* 5 numbered cards; first card spans two columns on desktop */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ISSUE_TYPE_CARDS.map(
          ({ number, eyebrow, type, description, Icon, iconStyle, spanClass }) => {
            return (
              <div
                key={type}
                className={`flex flex-col justify-between gap-5 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#168AAD]/50 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${spanClass}`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-extrabold tracking-[0.16em] text-[#48B8A0]">
                        {number}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                        {eyebrow}
                      </span>
                    </div>

                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${iconStyle}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-lg font-bold tracking-tight text-[#123B65]">
                      {type}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <Link
                    to={`/reports?type=${encodeURIComponent(type)}`}
                    className="text-xs font-bold text-[#168AAD] underline-offset-4 transition hover:text-[#123B65] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
                  >
                    View reports
                  </Link>

                  {showCounts ? (
                    <span className="rounded-full bg-[#F4F8FB] px-2.5 py-1 text-[11px] font-semibold text-[#172B4D]">
                      {countsByType[type] ?? 0}{' '}
                      {(countsByType[type] ?? 0) === 1 ? 'report' : 'reports'}
                    </span>
                  ) : (
                    <span className="rounded-full bg-[#F4F8FB] px-2.5 py-1 text-[11px] font-semibold text-[#172B4D]">
                      —
                    </span>
                  )}
                </div>
              </div>
            );
          }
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
