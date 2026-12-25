// Renders the profile page recent reports panel.
import { Link } from 'react-router-dom';
import { Calendar, MapPin, PlusCircle } from 'lucide-react';
import StatusBadge from '../StatusBadge';
import { formatDate } from '../../utils/formatters';

export default function ProfileRecentReports({ isAdmin, reports }) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 lg:col-span-7">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-[#123B65]">
            {isAdmin ? 'Recently reported across the platform' : 'My recent reports'}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            {isAdmin
              ? 'Latest 5 water issues logged across cities'
              : 'Your latest 5 submitted water issue reports'}
          </p>
        </div>

        <Link
          to={isAdmin ? '/reports' : '/reports?mine=1'}
          className="text-xs font-bold text-[#168AAD] underline-offset-4 transition hover:text-[#123B65] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
        >
          {isAdmin ? 'View all reports' : 'View all my reports'}
        </Link>
      </div>

      {reports.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-slate-200 bg-[#F4F8FB]/70 px-6 py-10 text-center">
          <p className="text-sm font-medium text-slate-600">
            {isAdmin
              ? 'No reports have been submitted yet.'
              : 'You have not submitted any water issue reports yet.'}
          </p>
          <Link
            to="/new"
            className="inline-flex items-center gap-2 rounded-xl bg-[#123B65] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0f3154] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
          >
            <PlusCircle className="h-4 w-4" aria-hidden="true" />
            Report an Issue
          </Link>
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {reports.map((report) => (
            <li key={report.id}>
              <Link
                to={`/reports/${report.id}`}
                className="flex flex-col gap-2 py-3.5 transition hover:bg-[#F4F8FB]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD] sm:flex-row sm:items-center sm:justify-between sm:rounded-xl sm:px-3"
              >
                <div className="min-w-0 space-y-1">
                  <p className="truncate text-sm font-bold text-[#123B65]">
                    {report.title}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin
                        className="h-3.5 w-3.5 text-[#168AAD]"
                        aria-hidden="true"
                      />
                      {report.city}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar
                        className="h-3.5 w-3.5 text-[#48B8A0]"
                        aria-hidden="true"
                      />
                      {formatDate(report.date)}
                    </span>
                  </div>
                </div>

                <div className="shrink-0">
                  <StatusBadge status={report.status} />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
