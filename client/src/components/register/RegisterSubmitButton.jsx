// Purpose: Renders the registration submit button and its loading state.
import { Loader2, UserPlus } from 'lucide-react';

export default function RegisterSubmitButton({ isSubmitting }) {
  return (
    <button
      type="submit"
      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#123B65] to-[#168AAD] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-[#0f3154] hover:to-[#127494] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD] disabled:cursor-not-allowed disabled:opacity-60"
      disabled={isSubmitting}
    >
      {isSubmitting ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        <UserPlus className="h-4 w-4" aria-hidden="true" />
      )}
      {isSubmitting ? 'Creating Account...' : 'Create Account'}
    </button>
  );
}
