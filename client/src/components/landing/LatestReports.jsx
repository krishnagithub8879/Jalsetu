import { Link } from 'react-router-dom';
import {
  AlertCircle,
  AlertTriangle,
  Ban,
  Calendar,
  Gauge,
  HelpCircle,
  MapPin,
  RotateCcw,
  Wrench,
} from 'lucide-react';
import StatusBadge from '../StatusBadge';

// Map each issue type to its Lucide icon and soft tinted header styling
const ISSUE_VISUALS = {
  'Contaminated Water': {
    Icon: AlertTriangle,
    bgClass: 'bg-red-50/80',
    iconClass: 'bg-white text-red-600 shadow-sm',
  },
  'No Supply': {
    Icon: Ban,
    bgClass: 'bg-amber-50/80',
    iconClass: 'bg-white text-amber-700 shadow-sm',
  },
  'Pipe Leakage': {
    Icon: Wrench,
    bgClass: 'bg-[#168AAD]/10',
    iconClass: 'bg-white text-[#168AAD] shadow-sm',
  },
  'Low Pressure': {
    Icon: Gauge,
    bgClass: 'bg-[#123B65]/10',
    iconClass: 'bg-white text-[#123B65] shadow-sm',
  },
  Other: {
    Icon: HelpCircle,
    bgClass: 'bg-[#48B8A0]/15',
    iconClass: 'bg-white text-[#123B65] shadow-sm',
  },
};

// Format ISO date string (YYYY-MM-DD) into a readable date
function formatDate(dateString) {
  const parsed = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Section 02: Shows the 3 newest reports from getReports() as story-style cards,
 * with loading skeletons, an empty state, and an error state with retry.
 */
export default function LatestReports({ reports, loading, error, onRetry }) {
  // Sort defensively by date descending and pick the 3 newest items
  const latest = [...reports]
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .slice(0, 3);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#168AAD]">
            02 — FRESH FROM THE FIELD
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#123B65] sm:text-4xl">
            Issues being tracked right now.
          </h2>
        </div>

        <Link
          to="/reports"
          className="text-sm font-semibold text-[#168AAD] underline-offset-4 transition hover:text-[#123B65] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
        >
          Explore all reports
        </Link>
      </div>

      {loading ? (
        <div
          className="grid grid-cols-1 gap-5 md:grid-cols-3"
          role="status"
          aria-live="polite"
          aria-label="Loading latest reports"
        >
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm"
            >
              <div className="h-20 bg-slate-100 motion-safe:animate-pulse" />
              <div className="space-y-3 p-5">
                <div className="h-3 w-1/2 rounded bg-slate-100 motion-safe:animate-pulse" />
                <div className="h-5 w-4/5 rounded bg-slate-100 motion-safe:animate-pulse" />
                <div className="h-4 w-full rounded bg-slate-100 motion-safe:animate-pulse" />
                <div className="h-4 w-2/3 rounded bg-slate-100 motion-safe:animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-800"
          role="alert"
        >
          <span className="inline-flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            {error}
          </span>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 rounded-xl border border-red-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Retry</span>
          </button>
        </div>
      ) : latest.length === 0 ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-8 text-center text-sm text-slate-600 shadow-sm">
          No water issue reports have been logged yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {latest.map((report) => {
            const visual = ISSUE_VISUALS[report.issueType] || ISSUE_VISUALS.Other;
            const IssueIcon = visual.Icon;

            return (
              <article
                key={report.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#168AAD]/50 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                {/* Tinted top story header */}
                <div
                  className={`flex items-center justify-between gap-3 px-5 py-4 ${visual.bgClass}`}
                >
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${visual.iconClass}`}
                  >
                    <IssueIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#123B65]">
                    {report.issueType}
                  </span>
                </div>

                {/* Card body */}
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Calendar
                        className="h-3.5 w-3.5 text-[#48B8A0]"
                        aria-hidden="true"
                      />
                      {formatDate(report.date)}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#172B4D]">
                      <MapPin
                        className="h-3.5 w-3.5 text-[#168AAD]"
                        aria-hidden="true"
                      />
                      {report.city}
                    </span>
                  </div>

                  <h3 className="text-base font-bold leading-snug text-[#123B65]">
                    {report.title}
                  </h3>

                  <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {report.description}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <StatusBadge status={report.status} />

                    <Link
                      to={`/reports/${report.id}`}
                      className="text-xs font-bold text-[#168AAD] underline-offset-4 transition hover:text-[#123B65] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
                    >
                      View report
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
