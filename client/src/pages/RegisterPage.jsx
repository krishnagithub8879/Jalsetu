import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  Droplets,
  Loader2,
  Lock,
  Mail,
  User,
  UserPlus,
} from 'lucide-react';
import { useAuth } from '../AuthContext';
import FormField, { getControlClasses } from '../components/FormField';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [registerError, setRegisterError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const errors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (formData.name.trim().length < 2) {
      errors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!emailPattern.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    } else if (formData.email.trim().toLowerCase() === 'admin@demo.com') {
      errors.email =
        'admin@demo.com is reserved for the demo Admin. Please use another email.';
    }
    if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters long.';
    }
    if (formData.confirmPassword !== formData.password) {
      errors.confirmPassword = 'Passwords do not match.';
    }
    return errors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setRegisterError('');

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);
    try {
      await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });
      navigate('/reports', { replace: true });
    } catch (err) {
      setRegisterError(
        err.message || 'Registration failed. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="flex items-center justify-center py-6 sm:py-10">
      {/* Split-screen card on desktop; form-only on mobile */}
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md lg:grid-cols-2">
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
              Every report brings clean water closer to your community.
            </h2>
            <p className="text-sm leading-relaxed text-white/85">
              Create your citizen account to log locality water issues, monitor
              resolution progress, and view city-wide analytics.
            </p>
          </div>

          <p className="text-xs text-white/75">
            Community Water Monitoring Platform
          </p>
        </div>

        {/* Right Form Column */}
        <div className="space-y-5 p-6 sm:p-8">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#123B65]">
              Create Citizen Account
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Join JalSetu to report water issues and track their resolution.
            </p>
          </div>

          {registerError && (
            <div
              className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
              role="alert"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{registerError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
                aria-describedby={
                  fieldErrors.name ? 'register-name-error' : undefined
                }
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
                aria-describedby={
                  fieldErrors.email ? 'register-email-error' : undefined
                }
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
                className={getControlClasses(
                  Boolean(fieldErrors.confirmPassword)
                )}
                placeholder="Re-enter password"
                value={formData.confirmPassword}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.confirmPassword)}
                aria-describedby={
                  fieldErrors.confirmPassword
                    ? 'register-confirm-error'
                    : undefined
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
                <UserPlus className="h-4 w-4" aria-hidden="true" />
              )}
              {isSubmitting ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm text-slate-600">
            Already registered?{' '}
            <Link
              to="/login"
              className="font-semibold text-[#168AAD] hover:underline"
            >
              Log in here
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
