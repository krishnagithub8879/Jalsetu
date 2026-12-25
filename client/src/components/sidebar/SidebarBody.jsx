// Composes the sidebar brand, navigation links, and authenticated user area.
import { Link } from 'react-router-dom';
import { Droplets, X } from 'lucide-react';
import SidebarLinks from './SidebarLinks';
import SidebarUserArea from './SidebarUserArea';

export default function SidebarBody({
  collapsed,
  onClose,
  locationPath,
  isMyReportsView,
  isAuthenticated,
  user,
  isAdmin,
  roleLabel,
  roleBadgeClasses,
  getLinkClasses,
  onLogout,
}) {
  return (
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

        <SidebarLinks
          collapsed={collapsed}
          locationPath={locationPath}
          isMyReportsView={isMyReportsView}
          isAuthenticated={isAuthenticated}
          onClose={onClose}
          getLinkClasses={getLinkClasses}
        />
      </div>

      {isAuthenticated && (
        <SidebarUserArea
          collapsed={collapsed}
          user={user}
          isAdmin={isAdmin}
          roleLabel={roleLabel}
          roleBadgeClasses={roleBadgeClasses}
          onClose={onClose}
          onLogout={onLogout}
        />
      )}
    </div>
  );
}
