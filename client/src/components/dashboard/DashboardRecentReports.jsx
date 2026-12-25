// Renders the dashboard list of the five newest reports.
import { Link } from 'react-router-dom';
import { Calendar, MapPin } from 'lucide-react';
import StatusBadge from '../StatusBadge';
import { formatDate } from '../../utils/formatters';

export default function DashboardRecentReports({ reports }) {
  return (
    <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#172B4D]">Recent Reports</h2>
          <p className="text-xs text-slate-500">
            Latest 5 water issues logged across India
          </p>
        </div>
        <Link
          to="/reports"
          className="text-xs font-semibold text-[#168AAD] transition hover:text-[#123B65] hover:underline sm:text-sm"
        >
          View all
        </Link>
      </div>

      <ul className="divide-y divide-slate-100">
        {reports.map((report) => (
          <li key={report.id}>
            {/* Link each recent report item to its detail page */}
            <Link
              to={`/reports/${report.id}`}
              className="group -mx-2 flex flex-col gap-2 rounded-xl px-2 py-3 transition hover:bg-[#F4F8FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD] sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <div className="min-w-0 space-y-1">
                <p className="truncate text-sm font-semibold text-[#172B4D] transition group-hover:text-[#123B65]">
                  {report.title}
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <MapPin
                      className="h-3.5 w-3.5 text-[#168AAD]"
                      aria-hidden="true"
                    />
                    {report.area}, {report.city}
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
    </article>
  );
}
