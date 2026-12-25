// Purpose: Renders report submission and cancellation actions.
import { Loader2, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ReportIssueActions({ isSubmitting }) {
  return (
    <div className="flex flex-wrap justify-end gap-3 pt-2">
      <Link
        to="/reports"
        className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#172B4D] transition hover:bg-[#F4F8FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
      >
        Cancel
      </Link>
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#123B65] to-[#168AAD] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-[#0f3154] hover:to-[#127494] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD] disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="h-4 w-4" aria-hidden="true" />
        )}
        {isSubmitting ? 'Submitting Report...' : 'Submit Report'}
      </button>
    </div>
  );
}
