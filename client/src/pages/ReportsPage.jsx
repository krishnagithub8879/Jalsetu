// Purpose: Composes the filterable report directory and admin feedback UI.
import ReportFeedback from '../components/reports/ReportFeedback';
import ReportFilters from '../components/reports/ReportFilters';
import ReportsHeader from '../components/reports/ReportsHeader';
import ReportResults from '../components/reports/ReportResults';
import useReportsPage from '../components/reports/useReportsPage';

export default function ReportsPage() {
  const {
    user,
    isAuthenticated,
    isAdmin,
    onlyMine,
    reports,
    loading,
    error,
    toast,
    statusFilter,
    issueTypeFilter,
    citySearch,
    updatingId,
    reportToDelete,
    isDeleting,
    setStatusFilter,
    setCitySearch,
    setOnlyMine,
    setReportToDelete,
    fetchReports,
    handleStatusChange,
    handleConfirmDelete,
    handleIssueTypeChange,
    clearFilters,
    hasActiveFilters,
    closeToast,
  } = useReportsPage();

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
        onCloseToast={closeToast}
      />
    </section>
  );
}
