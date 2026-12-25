// Purpose: Handles login validation, authentication, and redirect behavior.
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, Info } from 'lucide-react';
import { useAuth } from '../AuthContext';
import LoginBrandPanel from '../components/login/LoginBrandPanel';
import LoginFormFields from '../components/login/LoginFormFields';
import LoginSubmitButton from '../components/login/LoginSubmitButton';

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

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
    if (fieldErrors.email) {
      setFieldErrors((prev) => ({ ...prev, email: '' }));
    }
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
    if (fieldErrors.password) {
      setFieldErrors((prev) => ({ ...prev, password: '' }));
    }
  };

  return (
    <section className="flex items-center justify-center py-6 sm:py-10">
      {/* Split-screen card on desktop; form-only on mobile */}
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md lg:min-h-[560px] lg:grid-cols-2">
        <LoginBrandPanel />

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
            <LoginFormFields
              email={email}
              password={password}
              fieldErrors={fieldErrors}
              onEmailChange={handleEmailChange}
              onPasswordChange={handlePasswordChange}
            />
            <LoginSubmitButton isSubmitting={isSubmitting} />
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
