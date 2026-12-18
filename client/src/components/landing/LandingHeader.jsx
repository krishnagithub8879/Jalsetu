import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  BarChart3,
  ChevronDown,
  Droplets,
  FolderHeart,
  LogOut,
  Menu,
  User,
  X,
} from 'lucide-react';
import { useAuth } from '../../AuthContext';

// Build 1–2 uppercase initials from the user's name
function getInitials(name) {
  const parts = (name || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

// Extract the user's first name for the compact desktop trigger
function getFirstName(name) {
  const parts = (name || '').trim().split(/\s+/).filter(Boolean);
  return parts[0] || 'Account';
}

/**
 * Sticky editorial landing header for "/".
 * Features a 3-part layout, active NavLink indicators, scroll shadow + progress bar,
 * accessible initials dropdown for logged-in users, and full-width mobile menu below md.
 */
export default function LandingHeader() {
  const { user, isAuthenticated, isAdmin, roleLabel, logout } = useAuth();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const dropdownContainerRef = useRef(null);
  const triggerButtonRef = useRef(null);
  const menuItemsRef = useRef([]);

  const searchParams = new URLSearchParams(location.search);
  const isMyReportsView =
    location.pathname === '/reports' && searchParams.get('mine') === '1';

  // Shared focus ring classes for every interactive link and button
  const focusRing =
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD] focus-visible:ring-offset-2';

  // Track scroll (> 8px shadow trigger + 0–100% progress bar) with a passive listener
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 8);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const next = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      setScrollProgress(next);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle outside click and Escape key for the desktop avatar dropdown
  useEffect(() => {
    if (!dropdownOpen) return undefined;

    const focusTimer = requestAnimationFrame(() => {
      menuItemsRef.current[0]?.focus();
    });

    const handleOutsideClick = (event) => {
      if (
        dropdownContainerRef.current &&
        !dropdownContainerRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        triggerButtonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(focusTimer);
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [dropdownOpen]);

  // Lock body scroll, listen for Escape, and close mobile menu if resized to md+
  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  // Keyboard navigation inside the desktop account dropdown menu
  const handleMenuKeyDown = (event) => {
    const items = menuItemsRef.current.filter(Boolean);
    if (items.length === 0) return;

    const currentIndex = items.indexOf(document.activeElement);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      items[(currentIndex + 1) % items.length]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      items[(currentIndex - 1 + items.length) % items.length]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      items[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      items[items.length - 1]?.focus();
    }
  };

  const handleLogout = () => {
    setDropdownOpen(false);
    setMenuOpen(false);
    logout();
  };

  const roleBadgeClasses = isAdmin
    ? 'bg-purple-100 text-purple-800'
    : 'bg-[#48B8A0]/20 text-[#123B65]';

  const initials = getInitials(user?.name);
  const firstName = getFirstName(user?.name);

  // Active state check per center route (separating /reports from /reports?mine=1)
  const isReportsActive =
    location.pathname === '/reports' && !isMyReportsView;
  const isDashboardActive = location.pathname === '/dashboard';
  const isMyReportsActive =
    location.pathname === '/reports' && isMyReportsView;
  const isProfileActive = location.pathname === '/profile';

  const getDesktopLinkClasses = (active) =>
    `rounded-lg px-2 py-1.5 text-sm transition-colors motion-reduce:transition-none ${focusRing} ${
      active
        ? 'font-semibold text-[#123B65] underline decoration-[#48B8A0] decoration-2 underline-offset-8'
        : 'font-medium text-slate-600 hover:text-[#123B65]'
    }`;

  const getMobileLinkClasses = (active) =>
    `flex min-h-11 items-center rounded-xl px-3.5 py-2.5 text-sm transition-colors motion-reduce:transition-none ${focusRing} ${
      active
        ? 'bg-[#F4F8FB] font-semibold text-[#123B65] underline decoration-[#48B8A0] decoration-2 underline-offset-4'
        : 'font-medium text-slate-600 hover:bg-[#F4F8FB] hover:text-[#123B65]'
    }`;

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
        {/* Left: Brand logo and name */}
        <div className="flex items-center md:justify-self-start">
          <Link
            to="/"
            onClick={() => {
              setMenuOpen(false);
              setDropdownOpen(false);
            }}
            className={`inline-flex items-center gap-2.5 rounded-xl ${focusRing}`}
          >
            <span
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#123B65] via-[#168AAD] to-[#48B8A0] text-white shadow-sm"
              aria-hidden="true"
            >
              <Droplets className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-lg font-extrabold tracking-tight text-[#123B65]">
                JalSetu
              </span>
              <span className="hidden text-[11px] font-medium tracking-wider text-[#168AAD] sm:block">
                SDG 6 WATCH
              </span>
            </span>
          </Link>
        </div>

        {/* Center: Navigation links truly centered between left logo and right actions */}
        <div className="hidden items-center gap-6 md:flex md:justify-self-center">
          <NavLink
            to="/reports"
            end
            aria-current={isReportsActive ? 'page' : undefined}
            className={() => getDesktopLinkClasses(isReportsActive)}
          >
            Reports
          </NavLink>

          <NavLink
            to="/dashboard"
            aria-current={isDashboardActive ? 'page' : undefined}
            className={() => getDesktopLinkClasses(isDashboardActive)}
          >
            Dashboard
          </NavLink>

          {isAuthenticated && (
            <NavLink
              to="/reports?mine=1"
              aria-current={isMyReportsActive ? 'page' : undefined}
              className={() => getDesktopLinkClasses(isMyReportsActive)}
            >
              My Reports
            </NavLink>
          )}
        </div>

        {/* Right: Desktop actions OR mobile hamburger */}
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
                        <User
                          className="h-4 w-4 text-[#168AAD]"
                          aria-hidden="true"
                        />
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
      </nav>

      {/* Mobile Full-Width Menu Panel */}
      {menuOpen && (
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
