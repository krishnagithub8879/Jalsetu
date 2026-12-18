import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Droplet,
  Droplets,
  Hash,
  Loader2,
  MapPin,
  Trash2,
  User,
} from 'lucide-react';
import { deleteReport, getReportById, updateStatus } from '../api';
import { useAuth } from '../AuthContext';
import ConfirmModal from '../components/ConfirmModal';
import StatusBadge from '../components/StatusBadge';
import Toast from '../components/Toast';
import { REPORT_STATUSES } from '../mockData';

// Format ISO date string (YYYY-MM-DD) into a readable Indian date
function formatDate(dateString) {
  if (!dateString) return '';
  const normalized = dateString.includes('T')
    ? dateString
    : `${dateString}T00:00:00`;
  const parsed = new Date(normalized);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

// Icons and short step descriptions for the 3-step status progress tracker
const STATUS_STEPS = [
  {
    status: 'Reported',
    subtitle: 'Logged by citizen',
    Icon: AlertCircle,
  },
  {
    status: 'In Progress',
    subtitle: 'Under inspection or repair',
    Icon: Clock,
  },
  {
    status: 'Resolved',
    subtitle: 'Issue fixed and closed',
    Icon: CheckCircle2,
  },
];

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

  // Loading state
  if (loading) {
    return (
      <section className="space-y-5">
        {backLink}
        <div
          className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-6 py-16 text-center shadow-sm"
          role="status"
          aria-live="polite"
        >
          <Loader2
            className="h-8 w-8 animate-spin text-[#168AAD]"
            aria-hidden="true"
          />
          <p className="text-sm font-medium text-slate-600">
            Loading water report details...
          </p>
        </div>
      </section>
    );
  }

  // Report not found state
  if (notFound) {
    return (
      <section className="space-y-5">
        {backLink}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-6 py-16 text-center shadow-sm">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-[#168AAD]/10 text-[#123B65]">
            <Droplets className="h-6 w-6" aria-hidden="true" />
          </span>
          <h1 className="text-xl font-bold text-[#123B65]">Report not found</h1>
          <p className="max-w-md text-sm text-slate-600">
            The water issue report you are looking for does not exist or may
            have been removed.
          </p>
          <Link
            to="/reports"
            className="mt-2 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#123B65] to-[#168AAD] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-[#0f3154] hover:to-[#127494] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
          >
            Back to Reports
          </Link>
        </div>
      </section>
    );
  }

  // General fetch error state with Retry button
  if (error || !report) {
    return (
      <section className="space-y-5">
        {backLink}
        <div
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-800"
          role="alert"
        >
          <span className="inline-flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            {error || 'Unable to load this report.'}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={fetchReport}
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
        </div>
      </section>
    );
  }

  const currentStepIndex = Math.max(0, REPORT_STATUSES.indexOf(report.status));
  const isOwner = Boolean(user?.email) && report.reporterEmail === user.email;
  const lastUpdatedValue = report.updatedAt || report.lastUpdated;

  return (
    <section className="w-full space-y-6">
      {/* Top navigation link back to the reports list */}
      <div>{backLink}</div>

      {/* Main Report Card */}
      <article className="space-y-6 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-8">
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

        {/* 3-Step Status Progress Tracker */}
        <div className="space-y-3 border-t border-slate-100 pt-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Resolution Progress
          </h2>

          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {STATUS_STEPS.map(({ status, subtitle, Icon }, index) => {
              const isCompleted = index < currentStepIndex;
              const isCurrent = index === currentStepIndex;

              let cardClasses = 'border-slate-200 bg-white text-slate-500';
              let iconWrapClasses = 'bg-slate-100 text-slate-400';
              let stateLabel = 'Pending';
              let stateBadgeClasses = 'bg-slate-100 text-slate-500';

              if (isCurrent) {
                cardClasses =
                  'border-[#168AAD] bg-[#F4F8FB] text-[#123B65] ring-1 ring-[#168AAD]/20';
                iconWrapClasses = 'bg-[#123B65] text-white';
                stateLabel = 'Current';
                stateBadgeClasses = 'bg-[#168AAD]/15 text-[#123B65]';
              } else if (isCompleted) {
                cardClasses = 'border-[#48B8A0]/60 bg-[#48B8A0]/10 text-[#123B65]';
                iconWrapClasses = 'bg-[#48B8A0] text-white';
                stateLabel = 'Completed';
                stateBadgeClasses = 'bg-[#48B8A0]/25 text-[#123B65]';
              }

              return (
                <li
                  key={status}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`flex items-center gap-3 rounded-2xl border p-3.5 transition ${cardClasses}`}
                >
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${iconWrapClasses}`}
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold">{status}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${stateBadgeClasses}`}
                      >
                        {stateLabel}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Admin-only Status Update & Delete Controls */}
        {isAdmin && (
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
                onChange={(e) => handleStatusChange(e.target.value)}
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
              onClick={() => setShowDeleteModal(true)}
              className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:border-red-400 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:opacity-60 sm:self-end"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              Delete Report
            </button>
          </div>
        )}
      </article>

      {/* Admin Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={showDeleteModal}
        title="Delete Water Report?"
        message={`Are you sure you want to permanently remove "${report.title}" in ${report.city}? This action cannot be undone.`}
        confirmText="Delete Report"
        isBusy={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setShowDeleteModal(false)}
      />

      {/* Toast Feedback */}
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />
    </section>
  );
}
