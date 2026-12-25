// Purpose: Renders the fields used to submit a new water issue report.
import {
  AlignLeft,
  Building2,
  Droplets,
  FileText,
  MapPin,
} from 'lucide-react';
import FormField, { getControlClasses } from '../FormField';
import { ISSUE_TYPES } from '../../constants';

const MAX_DESCRIPTION_LENGTH = 300;

export default function ReportIssueFields({
  formData,
  fieldErrors,
  descriptionCount,
  handleChange,
}) {
  return (
    <>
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
          aria-describedby={fieldErrors.title ? 'report-title-error' : undefined}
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
            aria-describedby={fieldErrors.area ? 'report-area-error' : undefined}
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
            aria-describedby={fieldErrors.city ? 'report-city-error' : undefined}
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
    </>
  );
}
