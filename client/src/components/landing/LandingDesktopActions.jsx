// Renders landing-page desktop actions and the mobile menu toggle.
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import LandingAccountMenu from './LandingAccountMenu';

export default function LandingDesktopActions({
  isAuthenticated,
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
  menuOpen,
  setMenuOpen,
  focusRing,
}) {
  return (
    <div className="flex items-center gap-3 justify-self-end">
      {/* Desktop Actions */}
      <div className="hidden items-center gap-3 md:flex">
        {!isAuthenticated && (
          <>
            <Link
              to="/login"
              className={`inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-[#123B65] transition-colors hover:border-[#168AAD] hover:bg-[#F4F8FB] motion-reduce:transition-none ${focusRing}`}
            >
              Login
            </Link>
            <Link
              to="/register"
              className={`inline-flex items-center justify-center rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 transition-colors hover:text-[#123B65] motion-reduce:transition-none ${focusRing}`}
            >
              Register
            </Link>
          </>
        )}

        <Link
          to="/new"
          className={`inline-flex items-center justify-center rounded-xl bg-[#123B65] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#0f3154] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${focusRing}`}
        >
          Report an Issue
        </Link>

        {isAuthenticated && (
          <LandingAccountMenu
            user={user}
            initials={initials}
            firstName={firstName}
            roleLabel={roleLabel}
            roleBadgeClasses={roleBadgeClasses}
            dropdownOpen={dropdownOpen}
            setDropdownOpen={setDropdownOpen}
            dropdownContainerRef={dropdownContainerRef}
            triggerButtonRef={triggerButtonRef}
            menuItemsRef={menuItemsRef}
            handleMenuKeyDown={handleMenuKeyDown}
            handleLogout={handleLogout}
            focusRing={focusRing}
          />
        )}
      </div>

      {/* Mobile Hamburger Button */}
      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-expanded={menuOpen}
        aria-controls="landing-mobile-menu"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-[#F4F8FB] text-[#123B65] transition-colors hover:bg-slate-100 motion-reduce:transition-none md:hidden ${focusRing}`}
      >
        {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
    </div>
  );
}
