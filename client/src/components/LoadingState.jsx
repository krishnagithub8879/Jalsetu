// Displays a consistent loading panel for page-level data requests.
import { Loader2 } from 'lucide-react';

export default function LoadingState({ message, className }) {
  return (
    <div
      className={
        className ||
        'flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-6 py-16 text-center shadow-sm'
      }
      role="status"
      aria-live="polite"
    >
      <Loader2
        className="h-8 w-8 animate-spin text-[#168AAD]"
        aria-hidden="true"
      />
      <p className="text-sm font-medium text-slate-600">{message}</p>
    </div>
  );
}
