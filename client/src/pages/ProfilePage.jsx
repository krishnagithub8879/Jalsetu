import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Clock,
  Loader2,
  Mail,
  MapPin,
  PlusCircle,
  RotateCcw,
  Save,
  ShieldCheck,
  User,
} from 'lucide-react';
import { getMyProfile, getReports, getStats, updateProfile } from '../api';
import { useAuth } from '../AuthContext';
import FormField, { getControlClasses } from '../components/FormField';
import StatusBadge from '../components/StatusBadge';
import Toast from '../components/Toast';

// Build 1–2 uppercase initials from a user's full name
function getInitials(name) {
  const parts = (name || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

// Format YYYY-MM-DD dates into a readable Indian date string
function formatDate(dateString) {
  const parsed = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function ProfilePage() {
  const { user, isAdmin, roleLabel, updateUser } = useAuth();

  const [profile, setProfile] = useState(null);
  const [adminStats, setAdminStats] = useState(null);
  const [recentReports, setRecentReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Edit profile form state
  const [nameInput, setNameInput] = useState(user?.name || '');
  const [nameError, setNameError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState({ message: '', type: 'success' });

  // Load profile details, stat counts, and recent reports
  const loadProfileData = useCallback(async () => {
    if (!user?.id) return;
    setLoading(true);
    setError('');
    try {
      const [profileData, reportsData, statsData] = await Promise.all([
        getMyProfile(user.id),
        getReports(isAdmin ? {} : { reporterEmail: user.email }),
        isAdmin ? getStats() : Promise.resolve(null),
      ]);

      setProfile(profileData);
      setNameInput(profileData.name);
      setRecentReports(reportsData.slice(0, 5));
      setAdminStats(statsData);
    } catch (err) {
      setError(err.message || 'Unable to load your profile right now.');
    } finally {
      setLoading(false);
    }
  }, [user?.id, user?.email, isAdmin]);

  useEffect(() => {
    loadProfileData();
  }, [loadProfileData]);

  // Validate and save updated display name
  const handleSaveProfile = async (event) => {
    event.preventDefault();
    const trimmed = nameInput.trim();

    if (trimmed.length < 2 || trimmed.length > 50) {
      setNameError('Name must be between 2 and 50 characters.');
      return;
    }

    setNameError('');
    setIsSaving(true);
    try {
      const updatedUser = await updateProfile(user.id, { name: trimmed });
      updateUser(updatedUser);
      setProfile((prev) => (prev ? { ...prev, name: updatedUser.name } : prev));
      setNameInput(updatedUser.name);
      setToast({ message: 'Profile updated successfully.', type: 'success' });
    } catch (err) {
      setNameError(err.message || 'Could not update your profile.');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <section className="space-y-6" aria-label="Loading profile">
        {/* Header skeleton */}
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
          <div className="h-16 w-16 shrink-0 rounded-full bg-slate-200 motion-safe:animate-pulse sm:h-20 sm:w-20" />
          <div className="flex-1 space-y-2.5">
            <div className="h-6 w-48 rounded bg-slate-200 motion-safe:animate-pulse" />
            <div className="h-4 w-56 rounded bg-slate-100 motion-safe:animate-pulse" />
          </div>
        </div>

        {/* Stat cards skeleton */}
        <div
          className={`grid grid-cols-1 gap-3 sm:gap-4 ${
            isAdmin ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'
          }`}
        >
          {(isAdmin ? [0, 1, 2, 3] : [0, 1, 2]).map((item) => (
            <div
              key={item}
              className="h-28 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"
            >
              <div className="h-3 w-24 rounded bg-slate-200 motion-safe:animate-pulse" />
              <div className="mt-4 h-7 w-12 rounded bg-slate-200 motion-safe:animate-pulse" />
            </div>
          ))}
        </div>

        {/* Edit & recent reports skeleton */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="h-64 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm lg:col-span-5" />
          <div className="h-64 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm lg:col-span-7" />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section>
        <div
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-800"
          role="alert"
        >
          <span className="inline-flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            {error}
          </span>
          <button
            type="button"
            onClick={loadProfileData}
            className="inline-flex items-center gap-1.5 rounded-xl border border-red-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Retry
          </button>
        </div>
      </section>
    );
  }

  const displayName = profile?.name || user?.name || '';
  const displayEmail = profile?.email || user?.email || '';
  const roleBadgeClasses = isAdmin
    ? 'bg-purple-100 text-purple-800'
    : 'bg-[#48B8A0]/20 text-[#123B65]';

  // Citizen stat cards use user-submitted counts; admin stat cards show platform totals
  const statCards = isAdmin
    ? [
        {
          label: 'Total',
          value: adminStats?.total ?? 0,
          hint: 'All platform reports',
          borderClass: 'border-t-[#123B65]',
          iconBg: 'bg-[#123B65]/10 text-[#123B65]',
          Icon: ClipboardList,
        },
        {
          label: 'Reported',
          value: adminStats?.reported ?? 0,
          hint: 'Awaiting inspection',
          borderClass: 'border-t-red-600',
          iconBg: 'bg-red-100 text-red-600',
          Icon: AlertCircle,
        },
        {
          label: 'In Progress',
          value: adminStats?.inProgress ?? 0,
          hint: 'Repair work active',
          borderClass: 'border-t-amber-500',
          iconBg: 'bg-amber-100 text-amber-700',
          Icon: Clock,
        },
        {
          label: 'Resolved',
          value: adminStats?.resolved ?? 0,
          hint: 'Closed & verified',
          borderClass: 'border-t-[#48B8A0]',
          iconBg: 'bg-[#48B8A0]/20 text-[#123B65]',
          Icon: CheckCircle2,
        },
      ]
    : [
        {
          label: 'Total Reports',
          value: profile?.counts?.total ?? 0,
          hint: 'Issues you submitted',
          borderClass: 'border-t-[#123B65]',
          iconBg: 'bg-[#123B65]/10 text-[#123B65]',
          Icon: ClipboardList,
        },
        {
          label: 'Active',
          value: profile?.counts?.active ?? 0,
          hint: 'Reported or In Progress',
          borderClass: 'border-t-amber-500',
          iconBg: 'bg-amber-100 text-amber-700',
          Icon: Clock,
        },
        {
          label: 'Resolved',
          value: profile?.counts?.resolved ?? 0,
          hint: 'Closed & verified',
          borderClass: 'border-t-[#48B8A0]',
          iconBg: 'bg-[#48B8A0]/20 text-[#123B65]',
          Icon: CheckCircle2,
        },
      ];

  return (
    <section className="space-y-6">
      {/* Header Card */}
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

      {/* Stat Cards matching Dashboard styling */}
      <div
        className={`grid gap-3 sm:gap-4 ${
          isAdmin ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-3'
        }`}
      >
        {statCards.map(({ label, value, hint, borderClass, iconBg, Icon }) => (
          <div
            key={label}
            className={`flex flex-col gap-1.5 rounded-2xl border border-slate-200/80 border-t-4 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:gap-2 sm:p-5 ${borderClass}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 sm:text-xs">
                {label}
              </span>
              <span className={`rounded-lg p-1.5 ${iconBg}`} aria-hidden="true">
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <strong className="text-2xl font-extrabold text-[#172B4D] sm:text-3xl">
              {value}
            </strong>
            <span className="text-xs text-slate-500">{hint}</span>
          </div>
        ))}
      </div>

      {/* Edit Profile & Recent Reports Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Edit Profile Card */}
        <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 lg:col-span-5">
          <div className="mb-4">
            <h2 className="text-lg font-bold text-[#123B65]">Edit profile</h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Update how your name appears across JalSetu.
            </p>
          </div>

          <form onSubmit={handleSaveProfile} noValidate className="space-y-4">
            <FormField
              id="profile-name"
              label="Full Name"
              required
              icon={User}
              error={nameError}
              headerRight={
                <span className="text-xs text-slate-400">
                  {nameInput.trim().length}/50
                </span>
              }
            >
              <input
                id="profile-name"
                type="text"
                value={nameInput}
                onChange={(event) => {
                  setNameInput(event.target.value);
                  if (nameError) setNameError('');
                }}
                maxLength={50}
                placeholder="Enter your name"
                aria-invalid={Boolean(nameError)}
                aria-describedby={nameError ? 'profile-name-error' : undefined}
                className={getControlClasses(Boolean(nameError))}
              />
            </FormField>

            <FormField id="profile-email" label="Email Address" icon={Mail}>
              <input
                id="profile-email"
                type="email"
                value={displayEmail}
                readOnly
                disabled
                className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3.5 text-sm text-slate-500"
              />
            </FormField>

            <p className="text-xs text-slate-500">
              Email address and account role cannot be changed.
            </p>

            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#123B65] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0f3154] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
            >
              {isSaving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" aria-hidden="true" />
                  Save Changes
                </>
              )}
            </button>
          </form>
        </article>

        {/* Recent Reports Card */}
        <article className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-[#123B65]">
                {isAdmin
                  ? 'Recently reported across the platform'
                  : 'My recent reports'}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {isAdmin
                  ? 'Latest 5 water issues logged across cities'
                  : 'Your latest 5 submitted water issue reports'}
              </p>
            </div>

            <Link
              to={isAdmin ? '/reports' : '/reports?mine=1'}
              className="text-xs font-bold text-[#168AAD] underline-offset-4 transition hover:text-[#123B65] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
            >
              {isAdmin ? 'View all reports' : 'View all my reports'}
            </Link>
          </div>

          {recentReports.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-slate-200 bg-[#F4F8FB]/70 px-6 py-10 text-center">
              <p className="text-sm font-medium text-slate-600">
                {isAdmin
                  ? 'No reports have been submitted yet.'
                  : 'You have not submitted any water issue reports yet.'}
              </p>
              <Link
                to="/new"
                className="inline-flex items-center gap-2 rounded-xl bg-[#123B65] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0f3154] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
              >
                <PlusCircle className="h-4 w-4" aria-hidden="true" />
                Report an Issue
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {recentReports.map((report) => (
                <li key={report.id}>
                  <Link
                    to={`/reports/${report.id}`}
                    className="flex flex-col gap-2 py-3.5 transition hover:bg-[#F4F8FB]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD] sm:flex-row sm:items-center sm:justify-between sm:rounded-xl sm:px-3"
                  >
                    <div className="min-w-0 space-y-1">
                      <p className="truncate text-sm font-bold text-[#123B65]">
                        {report.title}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <MapPin
                            className="h-3.5 w-3.5 text-[#168AAD]"
                            aria-hidden="true"
                          />
                          {report.city}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar
                            className="h-3.5 w-3.5 text-[#48B8A0]"
                            aria-hidden="true"
                          />
                          {formatDate(report.date)}
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0">
                      <StatusBadge status={report.status} />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </article>
      </div>

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />
    </section>
  );
}
