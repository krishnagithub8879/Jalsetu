// Purpose: Composes the sticky landing page header and its navigation sections.
import LandingBrand from './LandingBrand';
import LandingDesktopActions from './LandingDesktopActions';
import LandingDesktopNavigation from './LandingDesktopNavigation';
import LandingMobileMenu from './LandingMobileMenu';
import useLandingHeader from './useLandingHeader';

/**
 * Sticky editorial landing header for "/".
 * Features a 3-part layout, active NavLink indicators, scroll shadow + progress bar,
 * accessible initials dropdown for logged-in users, and full-width mobile menu below md.
 */
export default function LandingHeader() {
  const header = useLandingHeader();
  const {
    user,
    isAuthenticated,
    roleLabel,
    menuOpen,
    setMenuOpen,
    dropdownOpen,
    setDropdownOpen,
    isScrolled,
    scrollProgress,
    dropdownContainerRef,
    triggerButtonRef,
    menuItemsRef,
    focusRing,
    initials,
    firstName,
    roleBadgeClasses,
    isReportsActive,
    isDashboardActive,
    isMyReportsActive,
    isProfileActive,
    getDesktopLinkClasses,
    getMobileLinkClasses,
    handleMenuKeyDown,
    handleLogout,
  } = header;

  return (
    <header
      className={`sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur transition-shadow duration-200 motion-reduce:transition-none ${
        isScrolled ? 'shadow-sm' : ''
      }`}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-4"
        aria-label="Landing navigation"
      >
        <LandingBrand
          onClose={() => {
            setMenuOpen(false);
            setDropdownOpen(false);
          }}
          focusRing={focusRing}
        />

        <LandingDesktopNavigation
          isAuthenticated={isAuthenticated}
          isReportsActive={isReportsActive}
          isDashboardActive={isDashboardActive}
          isMyReportsActive={isMyReportsActive}
          getDesktopLinkClasses={getDesktopLinkClasses}
        />

        <LandingDesktopActions
          isAuthenticated={isAuthenticated}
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
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          focusRing={focusRing}
        />
      </nav>

      {/* Mobile Full-Width Menu Panel */}
      {menuOpen && (
        <LandingMobileMenu
          isAuthenticated={isAuthenticated}
          user={user}
          initials={initials}
          roleLabel={roleLabel}
          roleBadgeClasses={roleBadgeClasses}
          isReportsActive={isReportsActive}
          isDashboardActive={isDashboardActive}
          isMyReportsActive={isMyReportsActive}
          isProfileActive={isProfileActive}
          getMobileLinkClasses={getMobileLinkClasses}
          setMenuOpen={setMenuOpen}
          handleLogout={handleLogout}
          focusRing={focusRing}
        />
      )}

      {/* Thin scroll-progress indicator under the sticky header */}
      <div className="h-[2px] w-full bg-slate-100" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-[#123B65] via-[#168AAD] to-[#48B8A0] transition-[width] duration-75 motion-reduce:transition-none"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}
