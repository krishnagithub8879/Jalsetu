// Renders the reports page delete confirmation and toast feedback.
import ConfirmModal from '../ConfirmModal';
import Toast from '../Toast';

export default function ReportFeedback({
  reportToDelete,
  isDeleting,
  onConfirmDelete,
  onCancelDelete,
  toast,
  onCloseToast,
}) {
  return (
    <>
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
        onConfirm={onConfirmDelete}
        onCancel={onCancelDelete}
      />

      {/* Tailwind Toast Notification */}
      <Toast message={toast.message} type={toast.type} onClose={onCloseToast} />
    </>
  );
}
