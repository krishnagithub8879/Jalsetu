import { useCallback, useEffect, useState } from 'react';
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from 'react-router-dom';
import {
  AlertCircle,
  Droplets,
  Loader2,
  Plus,
  RotateCcw,
  Search,
} from 'lucide-react';
import { deleteReport, getReports, updateStatus } from '../api';
import { useAuth } from '../AuthContext';
import ConfirmModal from '../components/ConfirmModal';
import ReportCard from '../components/ReportCard';
import Toast from '../components/Toast';
import { ISSUE_TYPES, REPORT_STATUSES } from '../mockData';

export default function ReportsPage() {
  const { user, isAuthenticated, isAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Derive "My Reports Only" and Issue Type filter from URL query params
  const onlyMine = isAuthenticated && searchParams.get('mine') === '1';
  const typeParam = searchParams.get('type') || '';
  const initialType = ISSUE_TYPES.includes(typeParam) ? typeParam : '';

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState({ message: '', type: 'success' });

  // Filter controls
  const [statusFilter, setStatusFilter] = useState('');
  const [issueTypeFilter, setIssueTypeFilter] = useState(initialType);
  const [citySearch, setCitySearch] = useState('');

  // Keep issueTypeFilter synced if user navigates to /reports?type=...
  useEffect(() => {
    const urlType = searchParams.get('type') || '';
    setIssueTypeFilter(ISSUE_TYPES.includes(urlType) ? urlType : '');
  }, [searchParams]);

  // Admin mutation tracking
  const [updatingId, setUpdatingId] = useState(null);
  const [reportToDelete, setReportToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Show toast passed after submitting a new report from /new
  useEffect(() => {
    if (location.state?.toastMessage) {
      setToast({ message: location.state.toastMessage, type: 'success' });
      navigate(`${location.pathname}${location.search}`, {
        replace: true,
        state: {},
      });
    }
  }, [location.pathname, location.search, location.state, navigate]);

  const setOnlyMine = (checked) => {
    const nextParams = new URLSearchParams(searchParams);
    if (checked) {
      nextParams.set('mine', '1');
    } else {
      nextParams.delete('mine');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const fetchReports = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getReports({
        status: statusFilter,
        issueType: issueTypeFilter,
        city: citySearch,
        reporterEmail: onlyMine && user ? user.email : '',
      });
      setReports(data);
    } catch (err) {
      setError(err.message || 'Unable to load water reports.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, issueTypeFilter, citySearch, onlyMine, user]);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  const handleStatusChange = async (reportId, nextStatus) => {
    setUpdatingId(reportId);
    setError('');
    try {
      const updated = await updateStatus(reportId, nextStatus);
      setReports((prev) =>
        prev
          .map((item) => (item.id === reportId ? updated : item))
          // Remove from view if an active status filter no longer matches
          .filter((item) => !statusFilter || item.status === statusFilter)
      );
      setToast({
        message: `Status updated to "${nextStatus}".`,
        type: 'success',
      });
    } catch (err) {
      setToast({
        message: err.message || 'Failed to update status.',
        type: 'error',
      });
    } finally {
      setUpdatingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!reportToDelete) return;
    setIsDeleting(true);
    setError('');
    try {
      await deleteReport(reportToDelete.id);
      setReports((prev) =>
        prev.filter((item) => item.id !== reportToDelete.id)
      );
      setToast({
        message: `Deleted report "${reportToDelete.title}".`,
        type: 'success',
      });
      setReportToDelete(null);
    } catch (err) {
      setToast({
        message: err.message || 'Failed to delete report.',
        type: 'error',
      });
    } finally {
      setIsDeleting(false);
    }
  };

  const clearFilters = () => {
    setStatusFilter('');
    setIssueTypeFilter('');
    setCitySearch('');
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('mine');
    nextParams.delete('type');
    setSearchParams(nextParams, { replace: true });
  };

  const handleIssueTypeChange = (nextType) => {
    setIssueTypeFilter(nextType);
    const nextParams = new URLSearchParams(searchParams);
    if (nextType) {
      nextParams.set('type', nextType);
    } else {
      nextParams.delete('type');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const hasActiveFilters = Boolean(
    statusFilter || issueTypeFilter || citySearch.trim() || onlyMine
  );

  return (
    <section className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#123B65] sm:text-3xl">
            {onlyMine ? 'My Water Reports' : 'Community Water Reports'}
          </h1>
          <p className="mt-1 text-sm text-slate-600 sm:text-base">
            {onlyMine
              ? 'Track the water issues you have reported.'
              : 'Track clean water and sanitation issues reported by citizens across India (SDG 6).'}
          </p>
        </div>

        <Link
          to={isAuthenticated ? '/new' : '/login'}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#123B65] to-[#168AAD] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:from-[#0f3154] hover:to-[#127494] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {isAuthenticated ? 'Report an Issue' : 'Sign in to Report'}
        </Link>
      </div>

      {/* Clean Filter Card */}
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
              onChange={(e) => setCitySearch(e.target.value)}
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
            onChange={(e) => setStatusFilter(e.target.value)}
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
            onChange={(e) => handleIssueTypeChange(e.target.value)}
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
                onChange={(e) => setOnlyMine(e.target.checked)}
              />
              <span>My Reports Only</span>
            </label>
          </div>
        )}

        {hasActiveFilters && (
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-[#172B4D] transition hover:border-[#168AAD] hover:bg-[#F4F8FB] hover:text-[#123B65] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
            onClick={clearFilters}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Clear Filters
          </button>
        )}
      </div>

      {/* Fetch Error Alert */}
      {error && (
        <div
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
          role="alert"
        >
          <span className="inline-flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            {error}
          </span>
          <button
            type="button"
            className="rounded-lg border border-red-300 bg-white px-3 py-1 text-xs font-semibold text-red-700 transition hover:bg-red-100"
            onClick={fetchReports}
          >
            Retry
          </button>
        </div>
      )}

      {/* Loading, Empty, or Responsive Card Grid (1 col mobile, 2 on md, 3 on xl) */}
      {loading ? (
        <div
          className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-6 py-14 text-center shadow-sm"
          role="status"
          aria-live="polite"
        >
          <Loader2
            className="h-8 w-8 animate-spin text-[#168AAD]"
            aria-hidden="true"
          />
          <p className="text-sm font-medium text-slate-600">
            Loading water issue reports...
          </p>
        </div>
      ) : reports.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-6 py-14 text-center shadow-sm">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-[#168AAD]/10 text-[#123B65]">
            <Droplets className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="text-lg font-bold text-[#172B4D]">
            No matching reports found
          </h2>
          <p className="max-w-md text-sm text-slate-600">
            {hasActiveFilters
              ? 'Try adjusting or clearing your status, issue type, or city filters.'
              : 'There are currently no water issue reports recorded.'}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              className="mt-1 inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#123B65] to-[#168AAD] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:from-[#0f3154] hover:to-[#127494]"
              onClick={clearFilters}
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset Filters
            </button>
          )}
        </div>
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
                currentUserEmail={user?.email}
                isUpdating={updatingId === report.id}
                onStatusChange={handleStatusChange}
                onRequestDelete={setReportToDelete}
              />
            ))}
          </div>
        </div>
      )}

      {/* Admin Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(reportToDelete)}
        title="Delete Water Report?"
        message={
          reportToDelete
            ? `Are you sure you want to permanently remove "${reportToDelete.title}" in ${reportToDelete.city}? This action cannot be undone.`
            : ''
        }
        confirmText="Delete Report"
        isBusy={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setReportToDelete(null)}
      />

      {/* Tailwind Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />
    </section>
  );
}
