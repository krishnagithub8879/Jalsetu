// Purpose: Renders the registration name, email, and password fields.
import { Lock, Mail, User } from 'lucide-react';
import FormField, { getControlClasses } from '../FormField';

export default function RegisterFormFields({
  formData,
  fieldErrors,
  handleChange,
}) {
  return (
    <>
      <FormField
        id="register-name"
        label="Full Name"
        icon={User}
        error={fieldErrors.name}
      >
        <input
          id="register-name"
          name="name"
          type="text"
          autoComplete="name"
          className={getControlClasses(Boolean(fieldErrors.name))}
          placeholder="e.g. Priya Kulkarni"
          value={formData.name}
          onChange={handleChange}
          aria-invalid={Boolean(fieldErrors.name)}
          aria-describedby={fieldErrors.name ? 'register-name-error' : undefined}
        />
      </FormField>

      <FormField
        id="register-email"
        label="Email Address"
        icon={Mail}
        error={fieldErrors.email}
      >
        <input
          id="register-email"
          name="email"
          type="email"
          autoComplete="email"
          className={getControlClasses(Boolean(fieldErrors.email))}
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={fieldErrors.email ? 'register-email-error' : undefined}
        />
      </FormField>

      <FormField
        id="register-password"
        label="Password"
        icon={Lock}
        error={fieldErrors.password}
      >
        <input
          id="register-password"
          name="password"
          type="password"
          autoComplete="new-password"
          className={getControlClasses(Boolean(fieldErrors.password))}
          placeholder="At least 6 characters"
          value={formData.password}
          onChange={handleChange}
          aria-invalid={Boolean(fieldErrors.password)}
          aria-describedby={
            fieldErrors.password ? 'register-password-error' : undefined
          }
        />
      </FormField>

      <FormField
        id="register-confirm"
        label="Confirm Password"
        icon={Lock}
        error={fieldErrors.confirmPassword}
      >
        <input
          id="register-confirm"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          className={getControlClasses(Boolean(fieldErrors.confirmPassword))}
          placeholder="Re-enter password"
          value={formData.confirmPassword}
          onChange={handleChange}
          aria-invalid={Boolean(fieldErrors.confirmPassword)}
          aria-describedby={
            fieldErrors.confirmPassword ? 'register-confirm-error' : undefined
          }
        />
      </FormField>
    </>
  );
}
