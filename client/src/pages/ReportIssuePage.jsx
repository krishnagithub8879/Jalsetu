// Purpose: Validates and submits a new citizen water issue report.
import { useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createReport } from '../api';
import { useAuth } from '../AuthContext';
import ReportIssueActions from '../components/report-issue/ReportIssueActions';
import ReportIssueFields from '../components/report-issue/ReportIssueFields';
import ReportIssueHeader from '../components/report-issue/ReportIssueHeader';
import { ISSUE_TYPES } from '../constants';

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
        <ReportIssueHeader />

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
          <ReportIssueFields
            formData={formData}
            fieldErrors={fieldErrors}
            descriptionCount={descriptionCount}
            handleChange={handleChange}
          />
          <ReportIssueActions isSubmitting={isSubmitting} />
        </form>
      </div>
    </section>
  );
}
