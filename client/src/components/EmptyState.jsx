// Displays a reusable empty-state panel with optional icon, heading, and action.
export default function EmptyState({
  icon: Icon,
  className,
  iconClassName,
  title,
  titleTag = 'h2',
  titleClassName,
  message,
  messageClassName,
  action,
}) {
  const Heading = titleTag;

  return (
    <div className={className}>
      {Icon && (
        <span className={iconClassName}>
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
      )}
      {title && <Heading className={titleClassName}>{title}</Heading>}
      {message && <p className={messageClassName}>{message}</p>}
      {action}
    </div>
  );
}
