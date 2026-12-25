// Renders loading, not-found, and fetch-error states for report details.
import { Link } from 'react-router-dom';
import { Droplets } from 'lucide-react';
import EmptyState from '../EmptyState';
import ErrorAlert from '../ErrorAlert';
import LoadingState from '../LoadingState';

export function LoadingReportState({ backLink }) {
  return (
    <section className="space-y-5">
      {backLink}
      <LoadingState message="Loading water report details..." />
    </section>
  );
}

export function ReportNotFoundState({ backLink }) {
  return (
    <section className="space-y-5">
      {backLink}
      <EmptyState
        className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-6 py-16 text-center shadow-sm"
        icon={Droplets}
        iconClassName="grid h-12 w-12 place-items-center rounded-full bg-[#168AAD]/10 text-[#123B65]"
        title="Report not found"
        titleTag="h1"
        titleClassName="text-xl font-bold text-[#123B65]"
        message={
          <>
            The water issue report you are looking for does not exist or may
            have been removed.
          </>
        }
        messageClassName="max-w-md text-sm text-slate-600"
        action={
          <Link
            to="/reports"
            className="mt-2 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#123B65] to-[#168AAD] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-[#0f3154] hover:to-[#127494] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
          >
            Back to Reports
          </Link>
        }
      />
    </section>
  );
}

export function ReportErrorState({ backLink, message, onRetry }) {
  return (
    <section className="space-y-5">
      {backLink}
      <ErrorAlert
        message={message}
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-800"
        actions={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onRetry}
              className="rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100"
            >
              Retry
            </button>
            <Link
              to="/reports"
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#123B65] transition hover:bg-[#F4F8FB]"
            >
              Back to Reports
            </Link>
          </div>
        }
      />
    </section>
  );
}
