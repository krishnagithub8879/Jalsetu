// Purpose: Displays a color-coded badge for a report status.
import { AlertCircle, CheckCircle2, Clock } from 'lucide-react';

const STATUS_CONFIG = {
  Reported: {
    classes: 'border-red-200 bg-red-50 text-red-700',
    Icon: AlertCircle,
  },
  'In Progress': {
    classes: 'border-amber-200 bg-amber-50 text-amber-800',
    Icon: Clock,
  },
  Resolved: {
    classes: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    Icon: CheckCircle2,
  },
};

export default function StatusBadge({ status }) {
  const { classes, Icon } = STATUS_CONFIG[status] || STATUS_CONFIG.Reported;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold ${classes}`}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {status}
    </span>
  );
}
