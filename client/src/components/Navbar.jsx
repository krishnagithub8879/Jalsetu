import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Droplets,
  FileText,
  FolderHeart,
  LogIn,
  LogOut,
  PlusCircle,
  ShieldCheck,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { useAuth } from '../AuthContext';

/**
 * Left sidebar navigation for desktop and slide-over drawer for mobile.
 * Visitors see: Reports, Dashboard, Login, Register.
 * Logged-in users see: Reports, Dashboard, Report an Issue, My Reports, and user card + Logout.
 */
export default function Navbar({ isOpen, onClose, isCollapsed = false }) {
  const { user, isAuthenticated, isAdmin, roleLabel, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const searchParams = new URLSearchParams(location.search);
  const isMyReportsView =
    location.pathname === '/reports' && searchParams.get('mine') === '1';

  // Lock body scroll and listen for Escape while the mobile drawer is open
  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleLogout = () => {
    logout();
    onClose();
    navigate('/reports');
  };

  const getLinkClasses = (active, collapsed) =>
    `flex items-center rounded-xl text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD] ${
      collapsed ? 'mx-auto h-11 w-11 justify-center px-0' : 'gap-3 px-3.5 py-2.5'
    } ${
      active
        ? 'bg-[#123B65] text-white shadow-sm'
        : 'text-[#172B4D]/80 hover:bg-[#F4F8FB] hover:text-[#123B65]'
    }`;

  // Role badge styling: ADMIN in purple, CITIZEN in teal
  const roleBadgeClasses = isAdmin
    ? 'bg-purple-100 text-purple-800'
    : 'bg-[#48B8A0]/20 text-[#123B65]';

  // Shared sidebar body (mobile drawer is never collapsed)
  const renderSidebarBody = (collapsed) => (
    <div
      className={`flex h-full flex-col overflow-y-auto bg-white py-5 ${
        collapsed ? 'px-2.5' : 'px-4'
      }`}
    >
      <div className="space-y-6">
        {/* Brand Logo + mobile close button */}
        <div
          className={`flex items-center gap-2 ${
            collapsed ? 'justify-center px-0' : 'justify-between px-1'
          }`}
        >
          <Link
            to="/"
            onClick={onClose}
            title={collapsed ? 'JalSetu — SDG 6 Water Watch' : undefined}
            aria-label="JalSetu home"
            className="inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
          >
            <span
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#123B65] via-[#168AAD] to-[#48B8A0] text-white shadow-sm"
              aria-hidden="true"
            >
              <Droplets className="h-5 w-5" />
            </span>
            {!collapsed && (
              <span className="flex flex-col leading-tight">
                <span className="text-lg font-extrabold tracking-tight text-[#123B65]">
                  JalSetu
                </span>
                <span className="text-[11px] font-semibold tracking-wide text-[#168AAD]">
                  SDG 6 Water Watch
                </span>
              </span>
            )}
          </Link>

          {!collapsed && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-[#123B65] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD] lg:hidden"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Primary Navigation Links */}
        <nav aria-label="Sidebar navigation">
          <ul className="space-y-1.5">
            <li>
              <Link
                to="/reports"
                onClick={onClose}
                title={collapsed ? 'Reports' : undefined}
                aria-label="Reports"
                className={getLinkClasses(
                  location.pathname === '/reports' && !isMyReportsView,
                  collapsed
                )}
              >
                <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                {!collapsed && <span>Reports</span>}
              </Link>
            </li>

            <li>
              <Link
                to="/dashboard"
                onClick={onClose}
                title={collapsed ? 'Dashboard' : undefined}
                aria-label="Dashboard"
                className={getLinkClasses(
                  location.pathname === '/dashboard',
                  collapsed
                )}
              >
                <BarChart3 className="h-4 w-4 shrink-0" aria-hidden="true" />
                {!collapsed && <span>Dashboard</span>}
              </Link>
            </li>

            {isAuthenticated ? (
              <>
                <li>
                  <Link
                    to="/new"
                    onClick={onClose}
                    title={collapsed ? 'Report an Issue' : undefined}
                    aria-label="Report an Issue"
                    className={getLinkClasses(
                      location.pathname === '/new',
                      collapsed
                    )}
                  >
                    <PlusCircle
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    {!collapsed && <span>Report an Issue</span>}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/reports?mine=1"
                    onClick={onClose}
                    title={collapsed ? 'My Reports' : undefined}
                    aria-label="My Reports"
                    className={getLinkClasses(isMyReportsView, collapsed)}
                  >
                    <FolderHeart
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    {!collapsed && <span>My Reports</span>}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/profile"
                    onClick={onClose}
                    title={collapsed ? 'Profile' : undefined}
                    aria-label="Profile"
                    className={getLinkClasses(
                      location.pathname === '/profile',
                      collapsed
                    )}
                  >
                    <User className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {!collapsed && <span>Profile</span>}
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link
                    to="/login"
                    onClick={onClose}
                    title={collapsed ? 'Login' : undefined}
                    aria-label="Login"
                    className={getLinkClasses(
                      location.pathname === '/login',
                      collapsed
                    )}
                  >
                    <LogIn className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {!collapsed && <span>Login</span>}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/register"
                    onClick={onClose}
                    title={collapsed ? 'Register' : undefined}
                    aria-label="Register"
                    className={getLinkClasses(
                      location.pathname === '/register',
                      collapsed
                    )}
                  >
                    <UserPlus
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    {!collapsed && <span>Register</span>}
                  </Link>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>

      {/* Bottom User Card + Logout pinned to bottom via mt-auto */}
      {isAuthenticated &&
        (collapsed ? (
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
                <User
                  className="h-4 w-4 text-[#168AAD]"
                  aria-hidden="true"
                />
              )}
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              title="Logout"
              aria-label="Logout"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-[#172B4D] transition hover:border-[#168AAD] hover:bg-sky-50 hover:text-[#123B65] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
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
              onClick={handleLogout}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#172B4D] transition hover:border-[#168AAD] hover:bg-sky-50 hover:text-[#123B65] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Logout
            </button>
          </div>
        ))}
    </div>
  );

  return (
    <>
      {/* Desktop persistent sticky sidebar with smooth collapse transition */}
      <aside
        className={`hidden border-r border-slate-200/80 bg-white transition-all duration-300 lg:sticky lg:top-0 lg:flex lg:h-screen lg:shrink-0 lg:flex-col ${
          isCollapsed ? 'lg:w-20' : 'lg:w-64'
        }`}
      >
        {renderSidebarBody(isCollapsed)}
      </aside>

      {/* Mobile slide-over drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation drawer"
        >
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] border-r border-slate-200 bg-white shadow-2xl">
            {renderSidebarBody(false)}
          </aside>
        </div>
      )}
    </>
  );
}
