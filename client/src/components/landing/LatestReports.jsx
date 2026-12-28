// Purpose: Shows the newest real reports in bold cards with status-colored edges.
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Ban,
  Calendar,
  Gauge,
  HelpCircle,
  MapPin,
  RotateCcw,
  Wrench,
} from 'lucide-react';
import ErrorAlert from '../ErrorAlert';
import { Card } from '../ui/card';
import { Skeleton } from '../ui/skeleton';
import { formatDate } from '../../utils/formatters';
import StatusBadge from '../StatusBadge';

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

const STATUS_EDGE_CLASSES = {
  Reported: 'bg-red-500',
  'In Progress': 'bg-orange-500',
  Resolved: 'bg-emerald-500',
};

export default function LatestReports({ reports, loading, error, onRetry }) {
  const latest = [...reports]
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .slice(0, 3);

  return (
    <section className="mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 sm:pb-10 sm:pt-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#168AAD]">
            02 — FRESH FROM THE FIELD
          </p>
          <h2 className="mt-3 text-4xl font-black leading-[1.02] tracking-tight text-[#123B65] sm:text-5xl">
            Issues being tracked right now.
          </h2>
        </div>

        <Link
          to="/reports"
          className="text-sm font-semibold text-[#168AAD] underline-offset-4 transition hover:text-[#123B65] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD] motion-reduce:transition-none"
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
            <Card key={index} className="h-[360px] overflow-hidden">
              <Skeleton className="h-1 rounded-none" />
              <div className="space-y-3 p-5">
                <Skeleton className="h-16 w-full rounded-xl" />
                <Skeleton className="h-3 w-1/2" />
                <Skeleton className="h-5 w-4/5" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </Card>
          ))}
        </div>
      ) : error ? (
        <ErrorAlert
          message={error}
          onRetry={onRetry}
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-800"
          buttonClassName="inline-flex items-center gap-1.5 rounded-xl border border-red-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD] motion-reduce:transition-none"
          retryIcon={RotateCcw}
          wrapRetryLabel
        />
      ) : latest.length === 0 ? (
        <Card className="p-8 text-center text-sm text-slate-600">
          No water issue reports have been logged yet.
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {latest.map((report) => {
            const visual = ISSUE_VISUALS[report.issueType] || ISSUE_VISUALS.Other;
            const IssueIcon = visual.Icon;
            const edgeClass = STATUS_EDGE_CLASSES[report.status] || 'bg-slate-300';

            return (
              <Card
                key={report.id}
                className="flex h-[360px] flex-col overflow-hidden transition duration-200 hover:-translate-y-1 hover:border-[#168AAD]/50 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div className={`h-1 ${edgeClass}`} aria-hidden="true" />

                <div className={`flex items-center justify-between gap-3 px-5 py-4 ${visual.bgClass}`}>
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${visual.iconClass}`}>
                    <IssueIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-right text-[11px] font-bold uppercase tracking-[0.14em] text-[#123B65]">
                    {report.issueType}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#48B8A0]" aria-hidden="true" />
                      {formatDate(report.date)}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#172B4D]">
                      <MapPin className="h-3.5 w-3.5 text-[#168AAD]" aria-hidden="true" />
                      {report.city}
                    </span>
                  </div>

                  <h3 className="text-base font-bold leading-snug text-[#123B65]">
                    {report.title}
                  </h3>

                  <p
                    className="flex-1 text-sm leading-relaxed text-slate-600"
                    style={{
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {report.description}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <StatusBadge status={report.status} />
                    <Link
                      to={`/reports/${report.id}`}
                      className="text-xs font-bold text-[#168AAD] underline-offset-4 transition hover:text-[#123B65] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD] motion-reduce:transition-none"
                    >
                      View report
                    </Link>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </section>
  );
}
