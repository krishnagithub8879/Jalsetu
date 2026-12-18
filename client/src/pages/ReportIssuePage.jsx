import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  AlignLeft,
  Building2,
  Droplets,
  FileText,
  Loader2,
  MapPin,
  Send,
} from 'lucide-react';
import { createReport } from '../api';
import { useAuth } from '../AuthContext';
import FormField, { getControlClasses } from '../components/FormField';
import { ISSUE_TYPES } from '../mockData';

const MAX_DESCRIPTION_LENGTH = 300;

const INITIAL_FORM = {
  title: '',
  issueType: ISSUE_TYPES[0],
  area: '',
  city: '',
  description: '',
};

export default function ReportIssuePage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (formData.title.trim().length < 5) {
      errors.title =
        'Please enter a descriptive title (at least 5 characters).';
    }
    if (!formData.issueType) {
      errors.issueType = 'Please select an issue type.';
    }
    if (formData.area.trim().length < 2) {
      errors.area = 'Please enter your locality or area name.';
    }
    if (formData.city.trim().length < 2) {
      errors.city = 'Please enter your city or town.';
    }

    const descLength = formData.description.trim().length;
    if (descLength < 15) {
      errors.description =
        'Please describe the issue in at least 15 characters so teams can locate and act on it.';
    } else if (formData.description.length > MAX_DESCRIPTION_LENGTH) {
      errors.description = `Description must be ${MAX_DESCRIPTION_LENGTH} characters or fewer.`;
    }
    return errors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError('');

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);
    try {
      const created = await createReport({
        ...formData,
        reporterName: user.name,
        reporterEmail: user.email,
      });

      // Redirect to Reports page with a success toast message
      navigate('/reports', {
        replace: true,
        state: {
          toastMessage: `Report "${created.title}" submitted with status Reported.`,
        },
      });
    } catch (err) {
      setSubmitError(
        err.message || 'Could not submit report. Please try again.'
      );
      setIsSubmitting(false);
    }
  };

  const descriptionCount = formData.description.length;

  return (
    <section className="mx-auto w-full max-w-2xl py-2 sm:py-4">
      <div className="space-y-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#123B65]">
            Report a Water Issue
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Help local authorities identify and resolve water supply, leakage,
            or contamination problems in your neighbourhood.
          </p>
        </div>

        {submitError && (
          <div
            className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
            role="alert"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{submitError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <FormField
            id="report-title"
            label="Issue Title"
            required
            icon={FileText}
            error={fieldErrors.title}
          >
            <input
              id="report-title"
              name="title"
              type="text"
              className={getControlClasses(Boolean(fieldErrors.title))}
              placeholder="e.g. Muddy tap water in morning supply"
              value={formData.title}
              onChange={handleChange}
              aria-invalid={Boolean(fieldErrors.title)}
              aria-describedby={
                fieldErrors.title ? 'report-title-error' : undefined
              }
            />
          </FormField>

          <FormField
            id="report-issue-type"
            label="Issue Type"
            required
            icon={Droplets}
            error={fieldErrors.issueType}
          >
            <select
              id="report-issue-type"
              name="issueType"
              className={getControlClasses(Boolean(fieldErrors.issueType))}
              value={formData.issueType}
              onChange={handleChange}
              aria-invalid={Boolean(fieldErrors.issueType)}
              aria-describedby={
                fieldErrors.issueType ? 'report-issue-type-error' : undefined
              }
            >
              {ISSUE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </FormField>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              id="report-area"
              label="Area / Locality"
              required
              icon={MapPin}
              error={fieldErrors.area}
            >
              <input
                id="report-area"
                name="area"
                type="text"
                className={getControlClasses(Boolean(fieldErrors.area))}
                placeholder="e.g. Indiranagar 2nd Stage"
                value={formData.area}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.area)}
                aria-describedby={
                  fieldErrors.area ? 'report-area-error' : undefined
                }
              />
            </FormField>

            <FormField
              id="report-city"
              label="City"
              required
              icon={Building2}
              error={fieldErrors.city}
            >
              <input
                id="report-city"
                name="city"
                type="text"
                className={getControlClasses(Boolean(fieldErrors.city))}
                placeholder="e.g. Bengaluru"
                value={formData.city}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.city)}
                aria-describedby={
                  fieldErrors.city ? 'report-city-error' : undefined
                }
              />
            </FormField>
          </div>

          <FormField
            id="report-description"
            label="Description"
            required
            icon={AlignLeft}
            iconAlign="top"
            error={fieldErrors.description}
            headerRight={
              <span
                className={`text-xs font-semibold ${
                  descriptionCount >= MAX_DESCRIPTION_LENGTH
                    ? 'text-amber-700'
                    : 'text-slate-500'
                }`}
                aria-live="polite"
              >
                {descriptionCount}/{MAX_DESCRIPTION_LENGTH}
              </span>
            }
          >
            <textarea
              id="report-description"
              name="description"
              rows={4}
              maxLength={MAX_DESCRIPTION_LENGTH}
              className={getControlClasses(Boolean(fieldErrors.description))}
              placeholder="Describe the problem, how long it has been happening, and nearby landmarks..."
              value={formData.description}
              onChange={handleChange}
              aria-invalid={Boolean(fieldErrors.description)}
              aria-describedby={
                fieldErrors.description ? 'report-description-error' : undefined
              }
            />
          </FormField>

          <div className="flex flex-wrap justify-end gap-3 pt-2">
            <Link
              to="/reports"
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#172B4D] transition hover:bg-[#F4F8FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD]"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#123B65] to-[#168AAD] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-[#0f3154] hover:to-[#127494] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD] disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="h-4 w-4" aria-hidden="true" />
              )}
              {isSubmitting ? 'Submitting Report...' : 'Submit Report'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
