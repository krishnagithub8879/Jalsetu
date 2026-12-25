// Renders admin-only report status and delete controls.
import { Trash2 } from 'lucide-react';
import { REPORT_STATUSES } from '../../constants';

export default function ReportAdminControls({
  report,
  isUpdating,
  isDeleting,
  onStatusChange,
  onRequestDelete,
}) {
  return (
    <div className="flex flex-col gap-3 border-t border-dashed border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 flex-col gap-1.5 sm:max-w-xs">
        <label
          htmlFor="detail-status-select"
          className="text-xs font-bold uppercase tracking-wider text-slate-500"
        >
          Update Status (Admin)
        </label>
        <select
          id="detail-status-select"
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-[#172B4D] transition focus:border-[#168AAD] focus:outline-none focus:ring-2 focus:ring-[#168AAD]/20 disabled:opacity-60"
          value={report.status}
          disabled={isUpdating || isDeleting}
          onChange={(e) => onStatusChange(e.target.value)}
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
        disabled={isUpdating || isDeleting}
        onClick={onRequestDelete}
        className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:border-red-400 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:opacity-60 sm:self-end"
      >
        <Trash2 className="h-4 w-4" aria-hidden="true" />
        Delete Report
      </button>
    </div>
  );
}
