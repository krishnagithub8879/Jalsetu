import { useNavigate } from 'react-router-dom';
import {
  Calendar,
  Droplet,
  MapPin,
  Trash2,
  User,
} from 'lucide-react';
import { REPORT_STATUSES } from '../mockData';
import StatusBadge from './StatusBadge';

// Format ISO date string (YYYY-MM-DD) into a readable Indian date
function formatDate(dateString) {
  const parsed = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function ReportCard({
  report,
  isAdmin,
  currentUserEmail,
  isUpdating,
  onStatusChange,
  onRequestDelete,
}) {
  const navigate = useNavigate();
  const isOwner =
    Boolean(currentUserEmail) && report.reporterEmail === currentUserEmail;

  const detailPath = `/reports/${report.id}`;

  // Navigate to detail view when card is clicked or activated with Enter
  const handleCardClick = () => {
    navigate(detailPath);
  };

  const handleCardKeyDown = (event) => {
    // Only navigate when pressing Enter on the card itself, not nested controls
    if (event.key === 'Enter' && event.target === event.currentTarget) {
      event.preventDefault();
      navigate(detailPath);
    }
  };

  return (
    <article
      role="link"
      tabIndex={0}
      aria-label={`View details for ${report.title}`}
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
      className="group flex h-full cursor-pointer flex-col gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#168AAD]/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
    >
      {/* Issue type chip + colour-coded status badge */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#168AAD]/10 px-3 py-1 text-xs font-bold text-[#123B65]">
          <Droplet className="h-3.5 w-3.5 text-[#168AAD]" aria-hidden="true" />
          {report.issueType}
        </span>
        <StatusBadge status={report.status} />
      </div>

      {/* Title and 3-line clamped description with consistent min height */}
      <h2 className="min-h-[3rem] text-base font-bold leading-snug text-[#172B4D] transition group-hover:text-[#123B65] sm:text-lg">
        {report.title}
      </h2>
      <p className="line-clamp-3 min-h-[4.25rem] text-sm leading-relaxed text-slate-600">
        {report.description}
      </p>

      {/* Location, reporter, and date metadata on a fixed-label grid */}
      <dl className="space-y-2.5 border-t border-slate-100 pt-3 text-xs sm:text-sm">
        <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-start gap-2">
          <dt className="inline-flex items-center gap-1.5 font-semibold text-slate-500">
            <MapPin
              className="h-3.5 w-3.5 shrink-0 text-[#168AAD]"
              aria-hidden="true"
            />
            <span>Location</span>
          </dt>
          <dd
            title={`${report.area}, ${report.city}`}
            className="min-w-0 truncate font-medium text-[#172B4D]"
          >
            {report.area}, {report.city}
          </dd>
        </div>

        <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-start gap-2">
          <dt className="inline-flex items-center gap-1.5 font-semibold text-slate-500">
            <User
              className="h-3.5 w-3.5 shrink-0 text-[#48B8A0]"
              aria-hidden="true"
            />
            <span>Reporter</span>
          </dt>
          <dd className="flex min-w-0 flex-wrap items-center gap-1.5 break-words font-medium text-[#172B4D]">
            <span>{report.reporterName}</span>
            {isOwner && (
              <span className="inline-block rounded-full bg-[#48B8A0]/20 px-2 py-0.5 text-[11px] font-bold text-[#123B65]">
                You
              </span>
            )}
          </dd>
        </div>

        <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-start gap-2">
          <dt className="inline-flex items-center gap-1.5 font-semibold text-slate-500">
            <Calendar
              className="h-3.5 w-3.5 shrink-0 text-[#168AAD]"
              aria-hidden="true"
            />
            <span>Reported</span>
          </dt>
          <dd className="min-w-0 break-words font-medium text-[#172B4D]">
            {formatDate(report.date)}
          </dd>
        </div>
      </dl>

      {/* Bottom footer pinned with mt-auto so cards align across grid rows */}
      <div className="mt-auto space-y-3 pt-1">
        <div className="flex items-center justify-end border-t border-slate-100 pt-2.5">
          <span className="text-xs font-semibold text-[#168AAD] transition group-hover:text-[#123B65] group-hover:underline">
            View details
          </span>
        </div>

        {/* Admin-only status dropdown and delete button (stopPropagation prevents card click) */}
        {isAdmin && (
          <div
            className="flex items-center justify-between gap-2.5 border-t border-dashed border-slate-200 pt-3"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
          >
            <div className="flex-1">
              <label htmlFor={`status-${report.id}`} className="sr-only">
                Change status for {report.title}
              </label>
              <select
                id={`status-${report.id}`}
                className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#172B4D] transition focus:border-[#168AAD] focus:outline-none focus:ring-2 focus:ring-[#168AAD]/20 disabled:opacity-60"
                value={report.status}
                disabled={isUpdating}
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => onStatusChange(report.id, e.target.value)}
              >
                {REPORT_STATUSES.map((statusOption) => (
                  <option key={statusOption} value={statusOption}>
                    {statusOption}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:border-red-400 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:opacity-60"
              disabled={isUpdating}
              onClick={(e) => {
                e.stopPropagation();
                onRequestDelete(report);
              }}
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Delete
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
