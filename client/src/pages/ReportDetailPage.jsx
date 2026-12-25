// Purpose: Loads and renders one report's details, progress, and admin actions.
import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { deleteReport, getReportById, updateStatus } from '../api';
import { useAuth } from '../AuthContext';
import ReportAdminControls from '../components/report-detail/ReportAdminControls';
import ReportDetailFeedback from '../components/report-detail/ReportDetailFeedback';
import {
  LoadingReportState,
  ReportErrorState,
  ReportNotFoundState,
} from '../components/report-detail/ReportDetailStates';
import ReportStatusProgress from '../components/report-detail/ReportStatusProgress';
import ReportSummary from '../components/report-detail/ReportSummary';

export default function ReportDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notFound, setNotFound] = useState(false);

  // Admin mutation & feedback states
  const [isUpdating, setIsUpdating] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [toast, setToast] = useState({ message: '', type: 'success' });

  // Load the single report by its URL :id parameter
  const fetchReport = useCallback(async () => {
    setLoading(true);
    setError('');
    setNotFound(false);
    try {
      const data = await getReportById(id);
      setReport(data);
    } catch (err) {
      if (err.message && /not found/i.test(err.message)) {
        setNotFound(true);
      } else {
        setError(err.message || 'Unable to load water report details.');
      }
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchReport();
  }, [fetchReport]);

  // Admin: update report status and show confirmation toast
  const handleStatusChange = async (nextStatus) => {
    if (!report) return;
    setIsUpdating(true);
    try {
      const updated = await updateStatus(report.id, nextStatus);
      setReport(updated);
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
      setIsUpdating(false);
    }
  };

  // Admin: delete report and redirect back to /reports with toast
  const handleConfirmDelete = async () => {
    if (!report) return;
    setIsDeleting(true);
    try {
      await deleteReport(report.id);
      navigate('/reports', {
        replace: true,
        state: {
          toastMessage: `Deleted report "${report.title}".`,
        },
      });
    } catch (err) {
      setToast({
        message: err.message || 'Failed to delete report.',
        type: 'error',
      });
      setIsDeleting(false);
    }
  };

  const backLink = (
    <Link
      to="/reports"
      className="inline-flex items-center gap-2 text-sm font-semibold text-[#168AAD] transition hover:text-[#123B65] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD] rounded-lg"
    >
      Back to reports
    </Link>
  );

  if (loading) {
    return <LoadingReportState backLink={backLink} />;
  }

  if (notFound) {
    return <ReportNotFoundState backLink={backLink} />;
  }

  if (error || !report) {
    return (
      <ReportErrorState
        backLink={backLink}
        message={error || 'Unable to load this report.'}
        onRetry={fetchReport}
      />
    );
  }

  const isOwner = Boolean(user?.id) && report.reportedBy === user.id;
  const lastUpdatedValue = report.updatedAt || report.lastUpdated;

  return (
    <section className="w-full space-y-6">
      {/* Top navigation link back to the reports list */}
      <div>{backLink}</div>

      {/* Main Report Card */}
      <article className="space-y-6 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-8">
        <ReportSummary
          report={report}
          isOwner={isOwner}
          lastUpdatedValue={lastUpdatedValue}
        />

        <ReportStatusProgress status={report.status} />

        {/* Admin-only Status Update & Delete Controls */}
        {isAdmin && (
          <ReportAdminControls
            report={report}
            isUpdating={isUpdating}
            isDeleting={isDeleting}
            onStatusChange={handleStatusChange}
            onRequestDelete={() => setShowDeleteModal(true)}
          />
        )}
      </article>

      <ReportDetailFeedback
        report={report}
        showDeleteModal={showDeleteModal}
        isDeleting={isDeleting}
        onConfirmDelete={handleConfirmDelete}
        onCancelDelete={() => setShowDeleteModal(false)}
        toast={toast}
        onCloseToast={() => setToast({ message: '', type: 'success' })}
      />
    </section>
  );
}
