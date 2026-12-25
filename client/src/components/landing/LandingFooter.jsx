// Purpose: Renders the landing page footer links and platform information.
import { Link } from 'react-router-dom';
import { Droplets } from 'lucide-react';

/**
 * Public landing page footer (landing page only; sidebar pages have no footer).
 * Links only to routes that exist in the application.
 */
export default function LandingFooter() {
  return (
    <footer className="border-t border-slate-200/80 bg-white py-10 text-sm text-slate-600">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand summary */}
          <div className="space-y-3 sm:col-span-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
            >
              <span
                className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-[#123B65] via-[#168AAD] to-[#48B8A0] text-white"
                aria-hidden="true"
              >
                <Droplets className="h-4 w-4" />
              </span>
              <span className="text-base font-extrabold tracking-tight text-[#123B65]">
                JalSetu
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-500">
              Citizen water issue reporting and public resolution tracking for
              cleaner, more reliable neighbourhood water systems.
            </p>
          </div>

          {/* Explore column */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#123B65]">
              Explore
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/reports"
                  className="text-slate-600 underline-offset-4 transition hover:text-[#123B65] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
                >
                  Reports
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard"
                  className="text-slate-600 underline-offset-4 transition hover:text-[#123B65] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
                >
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Account column */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#123B65]">
              Account
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/login"
                  className="text-slate-600 underline-offset-4 transition hover:text-[#123B65] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
                >
                  Login
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className="text-slate-600 underline-offset-4 transition hover:text-[#123B65] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
                >
                  Register
                </Link>
              </li>
              <li>
                <Link
                  to="/new"
                  className="text-slate-600 underline-offset-4 transition hover:text-[#123B65] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
                >
                  Report an Issue
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom SDG alignment row */}
        <div className="mt-8 border-t border-slate-100 pt-6 text-xs text-slate-500">
          Aligned with UN SDG 6: Clean Water &amp; Sanitation
        </div>
      </div>
    </footer>
  );
}
