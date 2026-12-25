// Renders the authenticated user's sidebar profile and logout controls.
import { Link } from 'react-router-dom';
import { LogOut, ShieldCheck, User } from 'lucide-react';

export default function SidebarUserArea({
  collapsed,
  user,
  isAdmin,
  roleLabel,
  roleBadgeClasses,
  onClose,
  onLogout,
}) {
  if (!collapsed) {
    return (
      <div className="mt-auto space-y-2.5 pt-4">
        <Link
          to="/profile"
          onClick={onClose}
          className="block rounded-2xl border border-slate-200/80 bg-[#F4F8FB] p-3.5 transition hover:border-[#168AAD] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
        >
          <div className="flex items-start gap-2.5">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-[#123B65] shadow-sm">
              {isAdmin ? (
                <ShieldCheck
                  className="h-4 w-4 text-purple-700"
                  aria-hidden="true"
                />
              ) : (
                <User
                  className="h-4 w-4 text-[#168AAD]"
                  aria-hidden="true"
                />
              )}
            </span>
            <div className="min-w-0 flex-1 space-y-1.5">
              <p className="break-words text-sm font-bold leading-snug text-[#172B4D]">
                {user.name}
              </p>
              <span
                className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${roleBadgeClasses}`}
              >
                {roleLabel}
              </span>
            </div>
          </div>
        </Link>

        <button
          type="button"
          onClick={onLogout}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#172B4D] transition hover:border-[#168AAD] hover:bg-sky-50 hover:text-[#123B65] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          Logout
        </button>
      </div>
    );
  }

  return (
    <div className="mt-auto flex flex-col items-center gap-2.5 pt-4">
      <Link
        to="/profile"
        onClick={onClose}
        title={`Profile: ${user.name} (${roleLabel})`}
        aria-label={`Profile: ${user.name} (${roleLabel})`}
        className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-[#F4F8FB] text-[#123B65] shadow-sm transition hover:border-[#168AAD] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
      >
        {isAdmin ? (
          <ShieldCheck
            className="h-4 w-4 text-purple-700"
            aria-hidden="true"
          />
        ) : (
          <User className="h-4 w-4 text-[#168AAD]" aria-hidden="true" />
        )}
      </Link>

      <button
        type="button"
        onClick={onLogout}
        title="Logout"
        aria-label="Logout"
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-[#172B4D] transition hover:border-[#168AAD] hover:bg-sky-50 hover:text-[#123B65] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
      >
        <LogOut className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
