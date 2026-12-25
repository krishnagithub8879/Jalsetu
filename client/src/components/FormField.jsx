// Purpose: Wraps form controls with labels, icons, character slots, and inline errors.
/**
 * Reusable form field wrapper with label, optional left Lucide icon,
 * optional right header slot (such as a character counter), and inline error text.
 */
export default function FormField({
  id,
  label,
  required = false,
  icon: Icon,
  iconAlign = 'center',
  error,
  headerRight,
  children,
}) {
  const iconPosition =
    iconAlign === 'top' ? 'top-3' : 'top-1/2 -translate-y-1/2';

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label
          htmlFor={id}
          className="block text-sm font-semibold text-[#172B4D]"
        >
          {label} {required && <span className="text-red-600">*</span>}
        </label>
        {headerRight}
      </div>

      <div className="relative">
        {Icon && (
          <Icon
            className={`pointer-events-none absolute left-3 h-4 w-4 text-slate-400 ${iconPosition}`}
            aria-hidden="true"
          />
        )}
        {children}
      </div>

      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

// Shared Tailwind input/select/textarea classes matching Login & Register forms
export function getControlClasses(hasError, hasIcon = true) {
  return `w-full rounded-xl border bg-white py-2.5 ${
    hasIcon ? 'pl-9' : 'pl-3.5'
  } pr-3.5 text-sm text-[#172B4D] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
      : 'border-slate-300 focus:border-[#168AAD] focus:ring-[#168AAD]/20'
  }`;
}
