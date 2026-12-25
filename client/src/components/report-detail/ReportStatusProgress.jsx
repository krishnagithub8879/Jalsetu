// Renders the three-step report resolution progress tracker.
import { AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { REPORT_STATUSES } from '../../constants';

const STATUS_STEPS = [
  {
    status: 'Reported',
    subtitle: 'Logged by citizen',
    Icon: AlertCircle,
  },
  {
    status: 'In Progress',
    subtitle: 'Under inspection or repair',
    Icon: Clock,
  },
  {
    status: 'Resolved',
    subtitle: 'Issue fixed and closed',
    Icon: CheckCircle2,
  },
];

export default function ReportStatusProgress({ status }) {
  const currentStepIndex = Math.max(0, REPORT_STATUSES.indexOf(status));

  return (
    <div className="space-y-3 border-t border-slate-100 pt-5">
      <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
        Resolution Progress
      </h2>

      <ol className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {STATUS_STEPS.map(({ status: stepStatus, subtitle, Icon }, index) => {
          const isCompleted = index < currentStepIndex;
          const isCurrent = index === currentStepIndex;

          let cardClasses = 'border-slate-200 bg-white text-slate-500';
          let iconWrapClasses = 'bg-slate-100 text-slate-400';
          let stateLabel = 'Pending';
          let stateBadgeClasses = 'bg-slate-100 text-slate-500';

          if (isCurrent) {
            cardClasses =
              'border-[#168AAD] bg-[#F4F8FB] text-[#123B65] ring-1 ring-[#168AAD]/20';
            iconWrapClasses = 'bg-[#123B65] text-white';
            stateLabel = 'Current';
            stateBadgeClasses = 'bg-[#168AAD]/15 text-[#123B65]';
          } else if (isCompleted) {
            cardClasses = 'border-[#48B8A0]/60 bg-[#48B8A0]/10 text-[#123B65]';
            iconWrapClasses = 'bg-[#48B8A0] text-white';
            stateLabel = 'Completed';
            stateBadgeClasses = 'bg-[#48B8A0]/25 text-[#123B65]';
          }

          return (
            <li
              key={stepStatus}
              aria-current={isCurrent ? 'step' : undefined}
              className={`flex items-center gap-3 rounded-2xl border p-3.5 transition ${cardClasses}`}
            >
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${iconWrapClasses}`}
                aria-hidden="true"
              >
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold">{stepStatus}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${stateBadgeClasses}`}
                  >
                    {stateLabel}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
