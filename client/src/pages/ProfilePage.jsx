// Purpose: Loads and renders the authenticated user profile page.
import { useCallback, useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { getMyProfile, getReports, getStats, updateProfile } from '../api';
import { useAuth } from '../AuthContext';
import ErrorAlert from '../components/ErrorAlert';
import ProfileEditForm from '../components/profile/ProfileEditForm';
import ProfileHeader from '../components/profile/ProfileHeader';
import ProfileLoadingState from '../components/profile/ProfileLoadingState';
import ProfileRecentReports from '../components/profile/ProfileRecentReports';
import ProfileStats from '../components/profile/ProfileStats';
import Toast from '../components/Toast';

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
        getMyProfile(),
        getReports(isAdmin ? {} : { mine: true }),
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
  }, [user?.id, isAdmin]);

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
      const updatedUser = await updateProfile({ name: trimmed });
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

  const handleNameChange = (event) => {
    setNameInput(event.target.value);
    if (nameError) setNameError('');
  };

  if (loading) {
    return <ProfileLoadingState isAdmin={isAdmin} />;
  }

  if (error) {
    return (
      <section>
        <ErrorAlert
          message={error}
          onRetry={loadProfileData}
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-800"
          buttonClassName="inline-flex items-center gap-1.5 rounded-xl border border-red-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
          retryIcon={RotateCcw}
        />
      </section>
    );
  }

  const displayName = profile?.name || user?.name || '';
  const displayEmail = profile?.email || user?.email || '';

  return (
    <section className="space-y-6">
      <ProfileHeader
        displayName={displayName}
        displayEmail={displayEmail}
        profile={profile}
        isAdmin={isAdmin}
        roleLabel={roleLabel}
      />

      <ProfileStats
        profile={profile}
        adminStats={adminStats}
        isAdmin={isAdmin}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <ProfileEditForm
          nameInput={nameInput}
          nameError={nameError}
          isSaving={isSaving}
          displayEmail={displayEmail}
          onSubmit={handleSaveProfile}
          onNameChange={handleNameChange}
        />
        <ProfileRecentReports
          isAdmin={isAdmin}
          reports={recentReports}
        />
      </div>

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />
    </section>
  );
}
