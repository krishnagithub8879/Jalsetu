// Purpose: Renders the landing page hero section and primary action.
import { Link } from 'react-router-dom';
import StatusPanel from './StatusPanel';

/**
 * Two-column editorial hero section with live SDG 6 eyebrow,
 * two-line display headline, action buttons, StatusPanel visual,
 * and a keyword strip below.
 */
export default function Hero({ stats, statsLoading, statsError, onRetryStats }) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6 sm:pb-12 sm:pt-16">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        {/* Left: Editorial copy and action buttons */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1.5 shadow-sm">
            <span
              className="h-2 w-2 rounded-full bg-emerald-500 motion-safe:animate-pulse"
              aria-hidden="true"
            />
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#123B65]">
              LIVE · SDG 6 · CLEAN WATER &amp; SANITATION
            </span>
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-[#123B65] sm:text-5xl">
            <span className="block">Report water problems.</span>
            <span className="mt-1 block text-[#168AAD]">
              Track them until they are solved.
            </span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            JalSetu connects citizens and municipal water teams in one shared
            ledger, keeping contamination, supply outages, and pipe leaks
            visible from submission to resolution.
          </p>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              to="/new"
              className="inline-flex items-center justify-center rounded-xl bg-[#123B65] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#0f3154] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              Report an Issue
            </Link>

            <Link
              to="/reports"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#172B4D] underline-offset-4 transition hover:-translate-y-0.5 hover:border-[#168AAD] hover:text-[#123B65] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              Browse reports
            </Link>
          </div>

          <p className="text-xs font-semibold tracking-wide text-slate-500">
            <span className="mr-1.5 text-[#168AAD]" aria-hidden="true">
              ✦
            </span>
            Built for citizens. Designed for accountability.
          </p>
        </div>

        {/* Right: Layered Water Status Board */}
        <StatusPanel
          stats={stats}
          loading={statsLoading}
          error={statsError}
          onRetry={onRetryStats}
        />
      </div>

      {/* Thin strip of uppercase keywords separated by dots */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-y border-slate-200/80 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500 sm:mt-14">
        <span>CITIZEN REPORTS</span>
        <span className="text-[#168AAD]" aria-hidden="true">
          ●
        </span>
        <span>AUTHORITY ACTION</span>
        <span className="text-[#48B8A0]" aria-hidden="true">
          ●
        </span>
        <span>TRANSPARENT TRACKING</span>
      </div>
    </section>
  );
}
