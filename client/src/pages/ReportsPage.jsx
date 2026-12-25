import { useCallback, useEffect, useState } from 'react';
import {
  useLocation,
  useNavigate,
  useSearchParams,
} from 'react-router-dom';
import { deleteReport, getReports, updateStatus } from '../api';
import { useAuth } from '../AuthContext';
import ReportFeedback from '../components/reports/ReportFeedback';
import ReportFilters from '../components/reports/ReportFilters';
import ReportsHeader from '../components/reports/ReportsHeader';
import ReportResults from '../components/reports/ReportResults';
import { ISSUE_TYPES } from '../constants';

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
        mine: onlyMine,
      });
      setReports(data);
    } catch (err) {
      setError(err.message || 'Unable to load water reports.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, issueTypeFilter, citySearch, onlyMine]);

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
      <ReportsHeader
        onlyMine={onlyMine}
        isAuthenticated={isAuthenticated}
      />

      <ReportFilters
        citySearch={citySearch}
        onCitySearchChange={setCitySearch}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        issueTypeFilter={issueTypeFilter}
        onIssueTypeChange={handleIssueTypeChange}
        isAuthenticated={isAuthenticated}
        onlyMine={onlyMine}
        onOnlyMineChange={setOnlyMine}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={clearFilters}
      />

      <ReportResults
        error={error}
        onRetry={fetchReports}
        loading={loading}
        reports={reports}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={clearFilters}
        isAdmin={isAdmin}
        currentUserId={user?.id}
        updatingId={updatingId}
        onStatusChange={handleStatusChange}
        onRequestDelete={setReportToDelete}
      />

      <ReportFeedback
        reportToDelete={reportToDelete}
        isDeleting={isDeleting}
        onConfirmDelete={handleConfirmDelete}
        onCancelDelete={() => setReportToDelete(null)}
        toast={toast}
        onCloseToast={() => setToast({ message: '', type: 'success' })}
      />
    </section>
  );
}
