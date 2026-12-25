// Purpose: Renders the landing page call-to-action section.
import { Link } from 'react-router-dom';
import { useAuth } from '../../AuthContext';

/**
 * Large rounded gradient call-to-action banner tailored to visitors vs logged-in users.
 */
export default function FinalCta() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6">
      <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#123B65] via-[#168AAD] to-[#48B8A0] p-7 text-white shadow-md sm:flex-row sm:items-center sm:p-12">
        <div className="max-w-xl space-y-2">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Spot a water problem in your locality?
          </h2>
          <p className="text-sm leading-relaxed text-white/90 sm:text-base">
            {isAuthenticated
              ? 'Submit a report so municipal teams can inspect and track it until resolved.'
              : 'Create a free account to report water issues in your neighbourhood and track progress.'}
          </p>
        </div>

        <Link
          to={isAuthenticated ? '/new' : '/register'}
          className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#123B65] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#F4F8FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        >
          {isAuthenticated ? 'Report an Issue' : 'Create an account'}
        </Link>
      </div>
    </section>
  );
}
