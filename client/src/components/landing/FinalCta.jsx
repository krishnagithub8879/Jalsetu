// Purpose: Renders the landing page call-to-action section.
import { Link } from 'react-router-dom';
import { useAuth } from '../../AuthContext';
import { Button } from '../ui/button';

/**
 * Large rounded gradient call-to-action banner tailored to visitors vs logged-in users.
 */
export default function FinalCta() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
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

        <Button
          asChild
          size="lg"
          variant="secondary"
          className="shrink-0 bg-white font-bold text-[#123B65] shadow-sm hover:-translate-y-0.5 hover:bg-[#F4F8FB] motion-reduce:hover:translate-y-0"
        >
          <Link to={isAuthenticated ? '/new' : '/register'}>
            {isAuthenticated ? 'Report an Issue' : 'Create an account'}
          </Link>
        </Button>
      </div>
    </section>
  );
}
