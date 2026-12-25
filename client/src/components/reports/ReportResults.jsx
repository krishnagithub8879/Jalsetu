// Renders report loading, error, empty, and card-list states.
import { Droplets, RotateCcw } from 'lucide-react';
import EmptyState from '../EmptyState';
import ErrorAlert from '../ErrorAlert';
import LoadingState from '../LoadingState';
import ReportCard from '../ReportCard';

export default function ReportResults({
  error,
  onRetry,
  loading,
  reports,
  hasActiveFilters,
  onClearFilters,
  isAdmin,
  currentUserId,
  updatingId,
  onStatusChange,
  onRequestDelete,
}) {
  return (
    <>
      {/* Fetch Error Alert */}
      {error && <ErrorAlert message={error} onRetry={onRetry} />}

      {/* Loading, Empty, or Responsive Card Grid (1 col mobile, 2 on md, 3 on xl) */}
      {loading ? (
        <LoadingState
          message="Loading water issue reports..."
          className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-6 py-14 text-center shadow-sm"
        />
      ) : reports.length === 0 ? (
        <EmptyState
          className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-6 py-14 text-center shadow-sm"
          icon={Droplets}
          iconClassName="grid h-12 w-12 place-items-center rounded-full bg-[#168AAD]/10 text-[#123B65]"
          title="No matching reports found"
          titleClassName="text-lg font-bold text-[#172B4D]"
          message={
            hasActiveFilters
              ? 'Try adjusting or clearing your status, issue type, or city filters.'
              : 'There are currently no water issue reports recorded.'
          }
          messageClassName="max-w-md text-sm text-slate-600"
          action={
            hasActiveFilters && (
              <button
                type="button"
                className="mt-1 inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#123B65] to-[#168AAD] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:from-[#0f3154] hover:to-[#127494]"
                onClick={onClearFilters}
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset Filters
              </button>
            )
          }
        />
      ) : (
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            Showing <strong className="text-[#172B4D]">{reports.length}</strong>{' '}
            {reports.length === 1 ? 'report' : 'reports'}
          </p>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {reports.map((report) => (
              <ReportCard
                key={report.id}
                report={report}
                isAdmin={isAdmin}
                currentUserId={currentUserId}
                isUpdating={updatingId === report.id}
                onStatusChange={onStatusChange}
                onRequestDelete={onRequestDelete}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
