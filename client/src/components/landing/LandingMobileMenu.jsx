// Renders the full-width mobile landing-page navigation menu.
import { Link, NavLink } from 'react-router-dom';
import { LogOut } from 'lucide-react';

export default function LandingMobileMenu({
  isAuthenticated,
  user,
  initials,
  roleLabel,
  roleBadgeClasses,
  isReportsActive,
  isDashboardActive,
  isMyReportsActive,
  isProfileActive,
  getMobileLinkClasses,
  setMenuOpen,
  handleLogout,
  focusRing,
}) {
  return (
    <div
      id="landing-mobile-menu"
      className="border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-lg md:hidden"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-1.5">
        <NavLink
          to="/reports"
          end
          onClick={() => setMenuOpen(false)}
          aria-current={isReportsActive ? 'page' : undefined}
          className={() => getMobileLinkClasses(isReportsActive)}
        >
          Reports
        </NavLink>

        <NavLink
          to="/dashboard"
          onClick={() => setMenuOpen(false)}
          aria-current={isDashboardActive ? 'page' : undefined}
          className={() => getMobileLinkClasses(isDashboardActive)}
        >
          Dashboard
        </NavLink>

        {isAuthenticated && (
          <>
            <NavLink
              to="/reports?mine=1"
              onClick={() => setMenuOpen(false)}
              aria-current={isMyReportsActive ? 'page' : undefined}
              className={() => getMobileLinkClasses(isMyReportsActive)}
            >
              My Reports
            </NavLink>

            <NavLink
              to="/profile"
              onClick={() => setMenuOpen(false)}
              aria-current={isProfileActive ? 'page' : undefined}
              className={() => getMobileLinkClasses(isProfileActive)}
            >
              Profile
            </NavLink>
          </>
        )}

        <div className="my-2 border-t border-slate-100" />

        {isAuthenticated ? (
          <div className="space-y-2.5">
            {/* User Summary */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-[#F4F8FB] px-3.5 py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#123B65] via-[#168AAD] to-[#48B8A0] text-xs font-extrabold text-white"
                  aria-hidden="true"
                >
                  {initials}
                </span>
                <span className="break-words text-sm font-bold text-[#123B65]">
                  {user.name}
                </span>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${roleBadgeClasses}`}
              >
                {roleLabel}
              </span>
            </div>

            <Link
              to="/new"
              onClick={() => setMenuOpen(false)}
              className={`flex min-h-11 items-center justify-center rounded-xl bg-[#123B65] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#0f3154] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${focusRing}`}
            >
              Report an Issue
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className={`flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50/60 px-4 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 motion-reduce:transition-none ${focusRing}`}
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Logout
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <div className="grid grid-cols-2 gap-2">
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#123B65] transition-colors hover:border-[#168AAD] hover:bg-[#F4F8FB] motion-reduce:transition-none ${focusRing}`}
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-11 items-center justify-center rounded-xl border border-slate-200 bg-[#F4F8FB] px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:text-[#123B65] motion-reduce:transition-none ${focusRing}`}
              >
                Register
              </Link>
            </div>

            <Link
              to="/new"
              onClick={() => setMenuOpen(false)}
              className={`flex min-h-11 items-center justify-center rounded-xl bg-[#123B65] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#0f3154] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${focusRing}`}
            >
              Report an Issue
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
