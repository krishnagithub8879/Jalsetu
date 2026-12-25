// Renders the authenticated desktop landing-page account menu.
import { Link } from 'react-router-dom';
import {
  BarChart3,
  ChevronDown,
  FolderHeart,
  LogOut,
  User,
} from 'lucide-react';

export default function LandingAccountMenu({
  user,
  initials,
  firstName,
  roleLabel,
  roleBadgeClasses,
  dropdownOpen,
  setDropdownOpen,
  dropdownContainerRef,
  triggerButtonRef,
  menuItemsRef,
  handleMenuKeyDown,
  handleLogout,
  focusRing,
}) {
  return (
    <div ref={dropdownContainerRef} className="relative">
      <button
        ref={triggerButtonRef}
        type="button"
        onClick={() => setDropdownOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={dropdownOpen}
        aria-controls="landing-user-menu"
        aria-label={`Account menu for ${user.name}`}
        className={`inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#F4F8FB] py-1 pl-1 pr-2.5 text-sm font-semibold text-[#123B65] transition-colors hover:border-[#168AAD] hover:bg-white motion-reduce:transition-none ${focusRing}`}
      >
        <span
          className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#123B65] via-[#168AAD] to-[#48B8A0] text-xs font-extrabold tracking-wide text-white"
          aria-hidden="true"
        >
          {initials}
        </span>
        <span className="hidden md:inline">{firstName}</span>
        <ChevronDown
          className={`h-4 w-4 text-slate-500 transition-transform duration-150 motion-reduce:transition-none ${
            dropdownOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {dropdownOpen && (
        <div
          id="landing-user-menu"
          role="menu"
          aria-label="Account options"
          onKeyDown={handleMenuKeyDown}
          className="absolute right-0 z-50 mt-2 w-64 rounded-2xl border border-slate-200/90 bg-white p-2 shadow-lg"
        >
          {/* User Identity Header */}
          <div className="border-b border-slate-100 px-3 py-2.5">
            <div className="flex items-start justify-between gap-2">
              <p className="break-words text-sm font-bold text-[#123B65]">
                {user.name}
              </p>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${roleBadgeClasses}`}
              >
                {roleLabel}
              </span>
            </div>
            <p className="mt-0.5 break-all text-xs text-slate-500">
              {user.email}
            </p>
          </div>

          {/* Account Links */}
          <div className="py-1.5">
            <Link
              ref={(el) => {
                menuItemsRef.current[0] = el;
              }}
              to="/profile"
              role="menuitem"
              onClick={() => setDropdownOpen(false)}
              className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-[#172B4D] transition-colors hover:bg-[#F4F8FB] hover:text-[#123B65] motion-reduce:transition-none ${focusRing}`}
            >
              <User className="h-4 w-4 text-[#168AAD]" aria-hidden="true" />
              Profile
            </Link>

            <Link
              ref={(el) => {
                menuItemsRef.current[1] = el;
              }}
              to="/dashboard"
              role="menuitem"
              onClick={() => setDropdownOpen(false)}
              className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-[#172B4D] transition-colors hover:bg-[#F4F8FB] hover:text-[#123B65] motion-reduce:transition-none ${focusRing}`}
            >
              <BarChart3
                className="h-4 w-4 text-[#168AAD]"
                aria-hidden="true"
              />
              Dashboard
            </Link>

            <Link
              ref={(el) => {
                menuItemsRef.current[2] = el;
              }}
              to="/reports?mine=1"
              role="menuitem"
              onClick={() => setDropdownOpen(false)}
              className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-[#172B4D] transition-colors hover:bg-[#F4F8FB] hover:text-[#123B65] motion-reduce:transition-none ${focusRing}`}
            >
              <FolderHeart
                className="h-4 w-4 text-[#168AAD]"
                aria-hidden="true"
              />
              My Reports
            </Link>
          </div>

          {/* Divider & Logout */}
          <div className="border-t border-slate-100 pt-1.5">
            <button
              ref={(el) => {
                menuItemsRef.current[3] = el;
              }}
              type="button"
              role="menuitem"
              onClick={handleLogout}
              className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 motion-reduce:transition-none ${focusRing}`}
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
