// Renders the report detail delete confirmation and toast feedback.
import ConfirmModal from '../ConfirmModal';
import Toast from '../Toast';

export default function ReportDetailFeedback({
  report,
  showDeleteModal,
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
        isOpen={showDeleteModal}
        title="Delete Water Report?"
        message={`Are you sure you want to permanently remove "${report.title}" in ${report.city}? This action cannot be undone.`}
        confirmText="Delete Report"
        isBusy={isDeleting}
        onConfirm={onConfirmDelete}
        onCancel={onCancelDelete}
      />

      {/* Toast Feedback */}
      <Toast message={toast.message} type={toast.type} onClose={onCloseToast} />
    </>
  );
}
