import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  Droplets,
  Info,
  Loader2,
  Lock,
  LogIn,
  Mail,
} from 'lucide-react';
import { useAuth } from '../AuthContext';
import FormField, { getControlClasses } from '../components/FormField';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [authError, setAuthError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectTo = location.state?.from || '/reports';
  const routeNotice = location.state?.notice || '';

  const validate = () => {
    const errors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (password.length < 4) {
      errors.password = 'Password must be at least 4 characters.';
    }
    return errors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setAuthError('');

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);
    try {
      await login({ email, password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setAuthError(err.message || 'Login failed. Please check your details.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="flex items-center justify-center py-6 sm:py-10">
      {/* Split-screen card on desktop; form-only on mobile */}
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md lg:min-h-[560px] lg:grid-cols-2">
        {/* Left Gradient Brand Panel (desktop only) */}
        <div className="hidden flex-col justify-between bg-gradient-to-br from-[#123B65] via-[#168AAD] to-[#48B8A0] p-8 text-white lg:flex">
          <div className="inline-flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15 backdrop-blur-sm">
              <Droplets className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-xl font-extrabold tracking-tight">
              JalSetu
            </span>
          </div>

          <div className="space-y-3">
            <p className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              UN SDG 6 • Clean Water &amp; Sanitation
            </p>
            <h2 className="text-2xl font-extrabold leading-snug">
              Connecting citizens and municipalities for safer water.
            </h2>
            <p className="text-sm leading-relaxed text-white/85">
              Report supply disruptions, pipe leakages, or water contamination
              in seconds and follow every issue until it is resolved.
            </p>
          </div>

          <p className="text-xs text-white/75">
            Community Water Monitoring Platform
          </p>
        </div>

        {/* Right Form Column */}
        <div className="flex flex-col justify-center space-y-5 p-6 sm:p-8">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#123B65]">
              Welcome Back
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Log in to submit water issues or manage community reports.
            </p>
          </div>

          {routeNotice && (
            <div
              className="flex items-center gap-2.5 rounded-xl border border-[#168AAD]/30 bg-[#F4F8FB] px-4 py-3 text-sm font-medium text-[#123B65]"
              role="status"
            >
              <Info
                className="h-4 w-4 shrink-0 text-[#168AAD]"
                aria-hidden="true"
              />
              <span>{routeNotice}</span>
            </div>
          )}

          {authError && (
            <div
              className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
              role="alert"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldErrors.email) {
                    setFieldErrors((prev) => ({ ...prev, email: '' }));
                  }
                }}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={
                  fieldErrors.email ? 'login-email-error' : undefined
                }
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
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (fieldErrors.password) {
                    setFieldErrors((prev) => ({ ...prev, password: '' }));
                  }
                }}
                aria-invalid={Boolean(fieldErrors.password)}
                aria-describedby={
                  fieldErrors.password ? 'login-password-error' : undefined
                }
              />
            </FormField>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#123B65] to-[#168AAD] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-[#0f3154] hover:to-[#127494] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD] disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <LogIn className="h-4 w-4" aria-hidden="true" />
              )}
              {isSubmitting ? 'Signing in...' : 'Log In'}
            </button>
          </form>

          <p className="text-center text-sm text-slate-600">
            Don&apos;t have an account?{' '}
            <Link
              to="/register"
              className="font-semibold text-[#168AAD] hover:underline"
            >
              Register here
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
