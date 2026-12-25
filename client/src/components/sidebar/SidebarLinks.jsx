// Renders the application sidebar navigation links.
import {
  BarChart3,
  FileText,
  FolderHeart,
  LogIn,
  PlusCircle,
  User,
  UserPlus,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SidebarLinks({
  collapsed,
  locationPath,
  isMyReportsView,
  isAuthenticated,
  onClose,
  getLinkClasses,
}) {
  return (
    <nav aria-label="Sidebar navigation">
      <ul className="space-y-1.5">
        <li>
          <Link
            to="/reports"
            onClick={onClose}
            title={collapsed ? 'Reports' : undefined}
            aria-label="Reports"
            className={getLinkClasses(
              locationPath === '/reports' && !isMyReportsView,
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
              locationPath === '/dashboard',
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
                  locationPath === '/new',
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
                  locationPath === '/profile',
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
                  locationPath === '/login',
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
                  locationPath === '/register',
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
  );
}
