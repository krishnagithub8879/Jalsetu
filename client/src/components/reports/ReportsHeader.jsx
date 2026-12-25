// Renders the reports page heading and report-submission link.
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';

export default function ReportsHeader({ onlyMine, isAuthenticated }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#123B65] sm:text-3xl">
          {onlyMine ? 'My Water Reports' : 'Community Water Reports'}
        </h1>
        <p className="mt-1 text-sm text-slate-600 sm:text-base">
          {onlyMine
            ? 'Track the water issues you have reported.'
            : 'Track clean water and sanitation issues reported by citizens across India (SDG 6).'}
        </p>
      </div>

      <Link
        to={isAuthenticated ? '/new' : '/login'}
        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#123B65] to-[#168AAD] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:from-[#0f3154] hover:to-[#127494] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        {isAuthenticated ? 'Report an Issue' : 'Sign in to Report'}
      </Link>
    </div>
  );
}
