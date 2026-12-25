// Displays one shared KPI statistic card.
export default function StatCard({
  label,
  value,
  hint,
  borderClass,
  iconBg,
  Icon,
}) {
  return (
    <div
      className={`flex flex-col gap-1.5 rounded-2xl border border-slate-200/80 border-t-4 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:gap-2 sm:p-5 ${borderClass}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 sm:text-xs">
          {label}
        </span>
        <span className={`rounded-lg p-1.5 ${iconBg}`} aria-hidden="true">
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <strong className="text-2xl font-extrabold text-[#172B4D] sm:text-3xl">
        {value}
      </strong>
      <span className="text-xs text-slate-500">{hint}</span>
    </div>
  );
}
