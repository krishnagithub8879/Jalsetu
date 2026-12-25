// Purpose: Renders the authenticated application sidebar navigation.
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import SidebarBody from './sidebar/SidebarBody';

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

  const sidebarProps = {
    onClose,
    locationPath: location.pathname,
    isMyReportsView,
    isAuthenticated,
    user,
    isAdmin,
    roleLabel,
    roleBadgeClasses,
    getLinkClasses,
    onLogout: handleLogout,
  };

  return (
    <>
      {/* Desktop persistent sticky sidebar with smooth collapse transition */}
      <aside
        className={`hidden border-r border-slate-200/80 bg-white transition-all duration-300 lg:sticky lg:top-0 lg:flex lg:h-screen lg:shrink-0 lg:flex-col ${
          isCollapsed ? 'lg:w-20' : 'lg:w-64'
        }`}
      >
        <SidebarBody {...sidebarProps} collapsed={isCollapsed} />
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
            <SidebarBody {...sidebarProps} collapsed={false} />
          </aside>
        </div>
      )}
    </>
  );
}
