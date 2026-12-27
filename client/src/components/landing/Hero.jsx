// Purpose: Renders the bold water-themed hero and its real-data status stack.
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import HeroFloatStack from './HeroFloatStack';
import StatsStrip from './StatsStrip';

export default function Hero({
  stats,
  statsLoading,
  statsError,
  onRetryStats,
  latestReport,
  reportsLoading,
}) {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#123B65] via-[#168AAD] to-[#48B8A0] text-white">
        {/* Static blobs and ripple rings create a water-like background without images. */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#48B8A0]/30 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute right-0 top-16 h-96 w-96 rounded-full bg-[#123B65]/35 blur-3xl" aria-hidden="true" />
        <svg
          className="pointer-events-none absolute right-[-10%] top-[-12%] h-[560px] w-[560px] opacity-25 sm:right-[4%] sm:top-[-18%]"
          viewBox="0 0 600 600"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="300" cy="300" r="110" stroke="white" strokeWidth="1" />
          <circle cx="300" cy="300" r="175" stroke="white" strokeWidth="1" />
          <circle cx="300" cy="300" r="240" stroke="white" strokeWidth="1" />
          <circle cx="300" cy="300" r="305" stroke="white" strokeWidth="1" />
        </svg>

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 pb-28 pt-14 sm:px-6 sm:pb-32 sm:pt-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 lg:pt-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-white/90 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#48B8A0] motion-safe:animate-pulse" aria-hidden="true" />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.16em]">
                Live · SDG 6 · Clean water and sanitation
              </span>
            </div>

            <h1 className="mt-7 max-w-4xl text-5xl font-black leading-[0.98] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
              <span className="block">Report water problems.</span>
              <span className="mt-3 block bg-gradient-to-r from-[#48B8A0] via-white to-[#48B8A0] bg-clip-text text-transparent">
                Track them until they are solved.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              JalSetu connects citizens and municipal water teams in one shared
              ledger, keeping contamination, supply outages, and pipe leaks
              visible from submission to resolution.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                asChild
                size="lg"
                className="bg-white text-[#123B65] shadow-xl hover:-translate-y-0.5 hover:bg-[#F4F8FB] motion-reduce:hover:translate-y-0"
              >
                <Link to="/new">Report an Issue</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/50 bg-white/10 text-white shadow-lg hover:-translate-y-0.5 hover:border-white hover:bg-white/20 hover:text-white motion-reduce:hover:translate-y-0"
              >
                <Link to="/reports">Browse reports</Link>
              </Button>
            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[0.14em] text-white/65">
              Built for citizens. Designed for accountability.
            </p>
          </div>

          <HeroFloatStack
            stats={stats}
            statsLoading={statsLoading}
            statsError={statsError}
            onRetryStats={onRetryStats}
            latestReport={latestReport}
            reportsLoading={reportsLoading}
          />
        </div>

        <svg
          className="absolute bottom-[-1px] left-0 h-20 w-full"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 70C180 112 300 110 480 72C650 36 775 32 940 66C1110 101 1260 113 1440 54V120H0Z"
            fill="#F4F8FB"
          />
        </svg>
      </section>

      <StatsStrip stats={stats} loading={statsLoading} error={statsError} />
    </div>
  );
}
