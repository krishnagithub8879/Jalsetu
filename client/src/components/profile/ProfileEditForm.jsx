// Renders the profile display-name editing form.
import { Loader2, Mail, Save, User } from 'lucide-react';
import FormField, { getControlClasses } from '../FormField';

export default function ProfileEditForm({
  nameInput,
  nameError,
  isSaving,
  displayEmail,
  onSubmit,
  onNameChange,
}) {
  return (
    <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 lg:col-span-5">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-[#123B65]">Edit profile</h2>
        <p className="mt-0.5 text-xs text-slate-500">
          Update how your name appears across JalSetu.
        </p>
      </div>

      <form onSubmit={onSubmit} noValidate className="space-y-4">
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
            onChange={onNameChange}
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
  );
}
