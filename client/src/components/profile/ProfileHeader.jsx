// Renders the profile identity header.
import { Mail, ShieldCheck, User } from 'lucide-react';
import { formatDate, getInitials } from '../../utils/formatters';

export default function ProfileHeader({
  displayName,
  displayEmail,
  profile,
  isAdmin,
  roleLabel,
}) {
  const roleBadgeClasses = isAdmin
    ? 'bg-purple-100 text-purple-800'
    : 'bg-[#48B8A0]/20 text-[#123B65]';

  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
      <div
        className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#123B65] via-[#168AAD] to-[#48B8A0] text-xl font-extrabold text-white shadow-sm sm:h-20 sm:w-20 sm:text-2xl"
        aria-hidden="true"
      >
        {getInitials(displayName)}
      </div>

      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="break-words text-2xl font-extrabold tracking-tight text-[#123B65]">
            {displayName}
          </h1>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${roleBadgeClasses}`}
          >
            {isAdmin ? (
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <User className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {roleLabel}
          </span>
        </div>

        <p className="inline-flex items-center gap-1.5 break-all text-sm text-slate-600">
          <Mail className="h-4 w-4 shrink-0 text-[#168AAD]" aria-hidden="true" />
          {displayEmail}
        </p>

        {profile?.joinDate && (
          <p className="text-xs text-slate-500">
            Joined {formatDate(profile.joinDate)}
          </p>
        )}
      </div>
    </div>
  );
}
