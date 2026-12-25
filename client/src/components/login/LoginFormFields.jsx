// Purpose: Renders the email and password fields used by login.
import { Lock, Mail } from 'lucide-react';
import FormField, { getControlClasses } from '../FormField';

export default function LoginFormFields({
  email,
  password,
  fieldErrors,
  onEmailChange,
  onPasswordChange,
}) {
  return (
    <>
      <FormField
        id="login-email"
        label="Email Address"
        icon={Mail}
        error={fieldErrors.email}
      >
        <input
          id="login-email"
          type="email"
          autoComplete="email"
          className={getControlClasses(Boolean(fieldErrors.email))}
          placeholder="you@example.com"
          value={email}
          onChange={onEmailChange}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={fieldErrors.email ? 'login-email-error' : undefined}
        />
      </FormField>

      <FormField
        id="login-password"
        label="Password"
        icon={Lock}
        error={fieldErrors.password}
      >
        <input
          id="login-password"
          type="password"
          autoComplete="current-password"
          className={getControlClasses(Boolean(fieldErrors.password))}
          placeholder="Enter password"
          value={password}
          onChange={onPasswordChange}
          aria-invalid={Boolean(fieldErrors.password)}
          aria-describedby={
            fieldErrors.password ? 'login-password-error' : undefined
          }
        />
      </FormField>
    </>
  );
}
