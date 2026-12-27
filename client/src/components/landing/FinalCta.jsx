// Purpose: Renders the bold closing call to action for visitors and members.
import { Link } from 'react-router-dom';
import { useAuth } from '../../AuthContext';
import { Button } from '../ui/button';

export default function FinalCta() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 sm:pb-20 sm:pt-10">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#123B65] via-[#168AAD] to-[#48B8A0] p-8 text-white shadow-2xl sm:p-12 lg:p-16">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/20 sm:h-96 sm:w-96" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-4 top-0 h-48 w-48 rounded-full border border-white/15 sm:h-72 sm:w-72" aria-hidden="true" />
        <div className="pointer-events-none absolute bottom-[-30%] left-[38%] h-64 w-64 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />

        <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-white/75">
              MAKE WATER VISIBLE
            </p>
            <h2 className="mt-4 text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
              Spot a water problem in your locality?
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              {isAuthenticated
                ? 'Submit a report so municipal teams can inspect and track it until resolved.'
                : 'Create a free account to report water issues in your neighbourhood and track progress.'}
            </p>
          </div>

          <Button
            asChild
            size="lg"
            variant="secondary"
            className="shrink-0 bg-white px-6 py-3.5 font-extrabold text-[#123B65] shadow-xl hover:-translate-y-0.5 hover:bg-[#F4F8FB] motion-reduce:hover:translate-y-0"
          >
            <Link to={isAuthenticated ? '/new' : '/register'}>
              {isAuthenticated ? 'Report an Issue' : 'Create an account'}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
