// Renders the dashboard KPI cards.
import StatCard from '../StatCard';

export default function DashboardSummary({ cards }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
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
