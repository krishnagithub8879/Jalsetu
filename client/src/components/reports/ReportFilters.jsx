// Renders the reports page search, status, issue type, and ownership filters.
import { RotateCcw, Search } from 'lucide-react';
import { ISSUE_TYPES, REPORT_STATUSES } from '../../constants';

export default function ReportFilters({
  citySearch,
  onCitySearchChange,
  statusFilter,
  onStatusChange,
  issueTypeFilter,
  onIssueTypeChange,
  isAuthenticated,
  onlyMine,
  onOnlyMineChange,
  hasActiveFilters,
  onClearFilters,
}) {
  return (
    <div
      className="flex flex-wrap items-end gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm"
      role="region"
      aria-label="Filter reports"
    >
      <div className="min-w-[200px] flex-[1.5]">
        <label
          htmlFor="city-search"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"
        >
          Search City or Area
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="city-search"
            type="search"
            className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-[#172B4D] placeholder:text-slate-400 focus:border-[#168AAD] focus:outline-none focus:ring-2 focus:ring-[#168AAD]/20"
            placeholder="e.g. Bengaluru, Indiranagar..."
            value={citySearch}
            onChange={(e) => onCitySearchChange(e.target.value)}
          />
        </div>
      </div>

      <div className="min-w-[155px] flex-1">
        <label
          htmlFor="status-filter"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"
        >
          Status
        </label>
        <select
          id="status-filter"
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-[#172B4D] focus:border-[#168AAD] focus:outline-none focus:ring-2 focus:ring-[#168AAD]/20"
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          <option value="">All Statuses</option>
          {REPORT_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <div className="min-w-[170px] flex-1">
        <label
          htmlFor="issue-type-filter"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"
        >
          Issue Type
        </label>
        <select
          id="issue-type-filter"
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-[#172B4D] focus:border-[#168AAD] focus:outline-none focus:ring-2 focus:ring-[#168AAD]/20"
          value={issueTypeFilter}
          onChange={(e) => onIssueTypeChange(e.target.value)}
        >
          <option value="">All Issue Types</option>
          {ISSUE_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {isAuthenticated && (
        <div className="flex items-center pb-2">
          <label
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#172B4D]"
            htmlFor="only-mine-toggle"
          >
            <input
              id="only-mine-toggle"
              type="checkbox"
              className="h-4 w-4 rounded border-slate-300 text-[#168AAD] focus:ring-[#168AAD]"
              checked={onlyMine}
              onChange={(e) => onOnlyMineChange(e.target.checked)}
            />
            <span>My Reports Only</span>
          </label>
        </div>
      )}

      {hasActiveFilters && (
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-[#172B4D] transition hover:border-[#168AAD] hover:bg-[#F4F8FB] hover:text-[#123B65] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
          onClick={onClearFilters}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Clear Filters
        </button>
      )}
    </div>
  );
}
