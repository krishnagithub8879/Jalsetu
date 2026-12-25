// Displays a reusable error alert with an optional retry action.
import { AlertCircle } from 'lucide-react';

export default function ErrorAlert({
  message,
  onRetry,
  className = 'flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800',
  buttonClassName = 'rounded-lg border border-red-300 bg-white px-3 py-1 text-xs font-semibold text-red-700 transition hover:bg-red-100',
  retryIcon: RetryIcon,
  retryIconClassName = 'h-3.5 w-3.5',
  retryLabel = 'Retry',
  wrapRetryLabel = false,
  actions,
}) {
  return (
    <div className={className} role="alert">
      <span className="inline-flex items-center gap-2">
        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        {message}
      </span>

      {actions || (
        <button
          type="button"
          className={buttonClassName}
          onClick={onRetry}
        >
          {RetryIcon && (
            <RetryIcon className={retryIconClassName} aria-hidden="true" />
          )}
          {wrapRetryLabel ? <span>{retryLabel}</span> : retryLabel}
        </button>
      )}
    </div>
  );
}
