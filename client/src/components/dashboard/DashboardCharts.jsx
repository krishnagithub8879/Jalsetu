// Renders the dashboard status donut and issue-type bar charts.
import { BarChart3, PieChart as PieChartIcon } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const STATUS_COLORS = {
  Reported: '#dc2626',
  'In Progress': '#d97706',
  Resolved: '#16a34a',
};

const SHORT_ISSUE_LABELS = {
  'Contaminated Water': 'Contamination',
  'No Supply': 'No Supply',
  'Pipe Leakage': 'Leakage',
  'Low Pressure': 'Low Pressure',
  Other: 'Other',
};

export default function DashboardCharts({ stats, pieData }) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Status Donut Chart */}
      <article className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-2 flex items-center gap-2">
          <PieChartIcon
            className="h-5 w-5 text-[#168AAD]"
            aria-hidden="true"
          />
          <div>
            <h2 className="text-lg font-bold text-[#172B4D]">
              Reports by Status
            </h2>
            <p className="text-xs text-slate-500">
              Current resolution breakdown across all reports
            </p>
          </div>
        </div>

        {/* 220px tall centered donut with total count overlay */}
        <div className="relative mx-auto h-[220px] w-full max-w-xs">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={3}
              >
                {pieData.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={STATUS_COLORS[entry.name] || '#168AAD'}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

          {/* Total count centered inside the donut ring */}
          <div
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center"
            aria-hidden="true"
          >
            <span className="text-2xl font-extrabold leading-none text-[#123B65]">
              {stats.total}
            </span>
            <span className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Total
            </span>
          </div>
        </div>

        {/* Compact neutral-gray legend with coloured dots and counts */}
        <ul className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-sm text-slate-600">
          {pieData.map((entry) => (
            <li key={entry.name} className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{
                  backgroundColor: STATUS_COLORS[entry.name] || '#168AAD',
                }}
                aria-hidden="true"
              />
              <span>
                {entry.name} ({entry.value})
              </span>
            </li>
          ))}
        </ul>
      </article>

      {/* Issue Type Bar Chart */}
      <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-3 flex items-center gap-2">
          <BarChart3
            className="h-5 w-5 text-[#48B8A0]"
            aria-hidden="true"
          />
          <div>
            <h2 className="text-lg font-bold text-[#172B4D]">
              Reports by Issue Type
            </h2>
            <p className="text-xs text-slate-500">
              Frequency of water problems by category
            </p>
          </div>
        </div>

        <div className="h-64 w-full sm:h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={stats.byIssueType}
              margin={{ top: 10, right: 10, left: -18, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis
                dataKey="issueType"
                tickFormatter={(value) => SHORT_ISSUE_LABELS[value] || value}
                tick={{ fontSize: 11, fill: '#172B4D' }}
                interval={0}
                height={32}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 11, fill: '#172B4D' }}
              />
              <Tooltip labelFormatter={(label) => label} />
              <Bar
                dataKey="count"
                name="Reports"
                fill="#168AAD"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </article>
    </div>
  );
}
