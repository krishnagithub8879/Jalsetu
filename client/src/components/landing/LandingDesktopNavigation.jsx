// Renders centered landing-page navigation links for desktop screens.
import { NavLink } from 'react-router-dom';

export default function LandingDesktopNavigation({
  isAuthenticated,
  isReportsActive,
  isDashboardActive,
  isMyReportsActive,
  getDesktopLinkClasses,
}) {
  return (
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
  );
}
