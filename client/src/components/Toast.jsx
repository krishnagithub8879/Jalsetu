// Purpose: Displays temporary success or error feedback messages.
import { useEffect } from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';

/**
 * Small floating notification toast built with Tailwind CSS.
 * Automatically dismisses after 3.5 seconds.
 */
export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    if (!message) return undefined;
    const timer = setTimeout(() => {
      onClose();
    }, 3500);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  const isError = type === 'error';

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm px-2 sm:bottom-6 sm:right-6">
      <div
        role={isError ? 'alert' : 'status'}
        className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium shadow-lg ${
          isError
            ? 'border-red-200 bg-red-50 text-red-900'
            : 'border-emerald-200 bg-emerald-50 text-emerald-900'
        }`}
      >
        {isError ? (
          <AlertCircle className="h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
        ) : (
          <CheckCircle2
            className="h-5 w-5 shrink-0 text-emerald-600"
            aria-hidden="true"
          />
        )}
        <span className="flex-1">{message}</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="rounded-md p-1 text-slate-500 transition hover:bg-black/5 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
