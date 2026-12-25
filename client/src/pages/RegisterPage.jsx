// Purpose: Handles citizen registration validation and account creation.
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import { useAuth } from '../AuthContext';
import RegisterBrandPanel from '../components/register/RegisterBrandPanel';
import RegisterFormFields from '../components/register/RegisterFormFields';
import RegisterSubmitButton from '../components/register/RegisterSubmitButton';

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
        <RegisterBrandPanel />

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
            <RegisterFormFields
              formData={formData}
              fieldErrors={fieldErrors}
              handleChange={handleChange}
            />
            <RegisterSubmitButton isSubmitting={isSubmitting} />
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
