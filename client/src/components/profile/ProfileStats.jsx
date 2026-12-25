// Renders citizen or admin profile statistics using shared KPI cards.
import {
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  Clock,
} from 'lucide-react';
import StatCard from '../StatCard';

export default function ProfileStats({ profile, adminStats, isAdmin }) {
  const cards = isAdmin
    ? [
        {
          label: 'Total',
          value: adminStats?.total ?? 0,
          hint: 'All platform reports',
          borderClass: 'border-t-[#123B65]',
          iconBg: 'bg-[#123B65]/10 text-[#123B65]',
          Icon: ClipboardList,
        },
        {
          label: 'Reported',
          value: adminStats?.reported ?? 0,
          hint: 'Awaiting inspection',
          borderClass: 'border-t-red-600',
          iconBg: 'bg-red-100 text-red-600',
          Icon: AlertCircle,
        },
        {
          label: 'In Progress',
          value: adminStats?.inProgress ?? 0,
          hint: 'Repair work active',
          borderClass: 'border-t-amber-500',
          iconBg: 'bg-amber-100 text-amber-700',
          Icon: Clock,
        },
        {
          label: 'Resolved',
          value: adminStats?.resolved ?? 0,
          hint: 'Closed & verified',
          borderClass: 'border-t-[#48B8A0]',
          iconBg: 'bg-[#48B8A0]/20 text-[#123B65]',
          Icon: CheckCircle2,
        },
      ]
    : [
        {
          label: 'Total Reports',
          value: profile?.counts?.total ?? 0,
          hint: 'Issues you submitted',
          borderClass: 'border-t-[#123B65]',
          iconBg: 'bg-[#123B65]/10 text-[#123B65]',
          Icon: ClipboardList,
        },
        {
          label: 'Active',
          value: profile?.counts?.active ?? 0,
          hint: 'Reported or In Progress',
          borderClass: 'border-t-amber-500',
          iconBg: 'bg-amber-100 text-amber-700',
          Icon: Clock,
        },
        {
          label: 'Resolved',
          value: profile?.counts?.resolved ?? 0,
          hint: 'Closed & verified',
          borderClass: 'border-t-[#48B8A0]',
          iconBg: 'bg-[#48B8A0]/20 text-[#123B65]',
          Icon: CheckCircle2,
        },
      ];

  return (
    <div
      className={`grid gap-3 sm:gap-4 ${
        isAdmin ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-3'
      }`}
    >
      {cards.map(({ label, value, hint, borderClass, iconBg, Icon }) => (
        <StatCard
          key={label}
          label={label}
          value={value}
          hint={hint}
          borderClass={borderClass}
          iconBg={iconBg}
          Icon={Icon}
        />
      ))}
    </div>
  );
}
