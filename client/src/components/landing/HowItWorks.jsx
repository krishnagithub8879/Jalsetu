// Purpose: Explains the three-step water issue reporting process.
import { Link } from 'react-router-dom';

/**
 * Dark navy feature banner explaining the 3-step JalSetu workflow
 * alongside a clearly labelled sample report card preview.
 */
export default function HowItWorks() {
  return (
    <section
      className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12"
      aria-label="How JalSetu works"
    >
      <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#123B65] via-[#123B65] to-[#168AAD]/90 p-6 text-white shadow-md sm:p-10 lg:p-12">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Left: Kicker, heading, paragraph, CTA, and 3-stage row */}
          <div className="space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#48B8A0]">
              HOW JALSETU WORKS
            </p>

            <h2 className="text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl">
              <span className="block">Don&apos;t just complain.</span>
              <span className="mt-1 block text-[#48B8A0]">Get it resolved.</span>
            </h2>

            <p className="max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
              Log the issue type and neighbourhood once, let municipal teams
              inspect and update progress, and follow every milestone on a
              public status timeline until water service is restored.
            </p>

            <div>
              <Link
                to="/new"
                className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#123B65] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#F4F8FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                Start reporting
              </Link>
            </div>

            {/* Stage row joined by thin lines */}
            <div className="flex flex-wrap items-center gap-3 pt-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white/90">
              <span>01 REPORT</span>
              <span
                className="h-px min-w-[20px] flex-1 bg-white/30"
                aria-hidden="true"
              />
              <span>02 REVIEW</span>
              <span
                className="h-px min-w-[20px] flex-1 bg-white/30"
                aria-hidden="true"
              />
              <span>03 RESOLVE</span>
            </div>
          </div>

          {/* Right: Mock sample report card built with Tailwind */}
          <div className="rounded-2xl border border-white/15 bg-white text-[#172B4D] shadow-xl">
            {/* Window-style top bar with three dots */}
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              </div>
              <span className="rounded-full bg-[#F4F8FB] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Example preview
              </span>
            </div>

            {/* Sample report content */}
            <div className="space-y-4 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#168AAD]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#123B65]">
                  Sample category
                </span>
                <span className="text-xs font-medium text-slate-500">
                  Example city
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="text-lg font-extrabold tracking-tight text-[#123B65]">
                  Sample report
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  Illustrative preview showing how a submitted water issue moves
                  through public status stages until verified resolution.
                </p>
              </div>

              {/* Three-dot status tracker */}
              <div className="rounded-xl border border-slate-100 bg-[#F4F8FB] p-4">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                  Status tracker
                </p>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                    <span className="text-xs font-semibold text-[#172B4D]">
                      Reported
                    </span>
                  </div>
                  <span
                    className="h-px flex-1 bg-slate-300"
                    aria-hidden="true"
                  />
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                    <span className="text-xs font-semibold text-[#172B4D]">
                      In Progress
                    </span>
                  </div>
                  <span
                    className="h-px flex-1 bg-slate-300"
                    aria-hidden="true"
                  />
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#48B8A0]" />
                    <span className="text-xs font-semibold text-[#172B4D]">
                      Resolved
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
