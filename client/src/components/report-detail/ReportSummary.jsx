// Renders the report title, description, and metadata details.
import {
  Calendar,
  Clock,
  Droplet,
  Hash,
  MapPin,
  User,
} from 'lucide-react';
import StatusBadge from '../StatusBadge';
import { formatDate } from '../../utils/formatters';

export default function ReportSummary({ report, isOwner, lastUpdatedValue }) {
  return (
    <>
      {/* Header: Issue type chip + status badge + full title */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#168AAD]/10 px-3 py-1 text-xs font-bold text-[#123B65]">
            <Droplet
              className="h-3.5 w-3.5 text-[#168AAD]"
              aria-hidden="true"
            />
            {report.issueType}
          </span>
          <StatusBadge status={report.status} />
        </div>

        <h1 className="text-2xl font-extrabold leading-snug tracking-tight text-[#123B65] sm:text-3xl">
          {report.title}
        </h1>
      </div>

      {/* Full untruncated description */}
      <div className="space-y-1.5 border-t border-slate-100 pt-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Description
        </h2>
        <p className="whitespace-pre-line text-sm leading-relaxed text-[#172B4D] sm:text-base">
          {report.description}
        </p>
      </div>

      {/* Details Grid */}
      <dl className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200/80 bg-[#F4F8FB] p-4 sm:grid-cols-2 sm:p-5">
        <div className="flex items-start gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-[#123B65] shadow-sm">
            <Hash className="h-4 w-4 text-[#168AAD]" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Report ID
            </dt>
            <dd className="mt-0.5 break-all text-sm font-bold text-[#172B4D]">
              {report.id}
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-[#123B65] shadow-sm">
            <MapPin className="h-4 w-4 text-[#168AAD]" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Location
            </dt>
            <dd className="mt-0.5 text-sm font-bold text-[#172B4D]">
              {report.area}, {report.city}
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-[#123B65] shadow-sm">
            <User className="h-4 w-4 text-[#48B8A0]" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Reported by
            </dt>
            <dd className="mt-0.5 flex flex-wrap items-center gap-1.5 text-sm font-bold text-[#172B4D]">
              <span>{report.reporterName}</span>
              {isOwner && (
                <span className="rounded-full bg-[#48B8A0]/20 px-2 py-0.5 text-[11px] font-bold text-[#123B65]">
                  You
                </span>
              )}
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-[#123B65] shadow-sm">
            <Calendar
              className="h-4 w-4 text-[#168AAD]"
              aria-hidden="true"
            />
          </span>
          <div className="min-w-0">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Date submitted
            </dt>
            <dd className="mt-0.5 text-sm font-bold text-[#172B4D]">
              {formatDate(report.date)}
            </dd>
          </div>
        </div>

        {/* Only render Last updated if the field exists in the report data */}
        {lastUpdatedValue && (
          <div className="flex items-start gap-3 sm:col-span-2">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-[#123B65] shadow-sm">
              <Clock className="h-4 w-4 text-[#48B8A0]" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Last updated
              </dt>
              <dd className="mt-0.5 text-sm font-bold text-[#172B4D]">
                {formatDate(lastUpdatedValue)}
              </dd>
            </div>
          </div>
        )}
      </dl>
    </>
  );
}
