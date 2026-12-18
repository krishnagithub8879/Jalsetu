import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  BarChart3,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Clock,
  Loader2,
  MapPin,
  PieChart as PieChartIcon,
} from 'lucide-react';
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
import { getReports, getStats } from '../api';
import StatusBadge from '../components/StatusBadge';

// Status colours matching the colour-coded status badges
const STATUS_COLORS = {
  Reported: '#dc2626',
  'In Progress': '#d97706',
  Resolved: '#16a34a',
};

// Short x-axis labels so mobile screens (~393px) never clip long category names
const SHORT_ISSUE_LABELS = {
  'Contaminated Water': 'Contamination',
  'No Supply': 'No Supply',
  'Pipe Leakage': 'Leakage',
  'Low Pressure': 'Low Pressure',
  Other: 'Other',
};

function formatDate(dateString) {
  const parsed = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [recentReports, setRecentReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [statsData, reportsData] = await Promise.all([
        getStats(),
        getReports(),
      ]);
      setStats(statsData);
      setRecentReports(reportsData.slice(0, 5));
    } catch (err) {
      setError(err.message || 'Unable to load dashboard statistics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  if (loading) {
    return (
      <section className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-6 py-16 text-center shadow-sm">
        <Loader2
          className="h-8 w-8 animate-spin text-[#168AAD]"
          aria-hidden="true"
        />
        <p className="text-sm font-medium text-slate-600">
          Loading water statistics...
        </p>
      </section>
    );
  }

  if (error) {
    return (
      <section>
        <div
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
          role="alert"
        >
          <span className="inline-flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            {error}
          </span>
          <button
            type="button"
            className="rounded-lg border border-red-300 bg-white px-3 py-1 text-xs font-semibold text-red-700 transition hover:bg-red-100"
            onClick={fetchDashboardData}
          >
            Retry
          </button>
        </div>
      </section>
    );
  }

  if (!stats || stats.total === 0) {
    return (
      <section className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-slate-200/80 bg-white px-6 py-16 text-center shadow-sm">
        <h1 className="text-xl font-bold text-[#123B65]">
          No Report Data Yet
        </h1>
        <p className="max-w-md text-sm text-slate-600">
          Once water issues are reported, live summary metrics and charts will
          appear here.
        </p>
      </section>
    );
  }

  const pieData = stats.byStatus.filter((entry) => entry.value > 0);

  const summaryCards = [
    {
      label: 'Total Reports',
      value: stats.total,
      hint: 'All logged citizen issues',
      borderClass: 'border-t-[#123B65]',
      iconBg: 'bg-[#123B65]/10 text-[#123B65]',
      Icon: ClipboardList,
    },
    {
      label: 'Reported',
      value: stats.reported,
      hint: 'Awaiting inspection',
      borderClass: 'border-t-red-600',
      iconBg: 'bg-red-100 text-red-600',
      Icon: AlertCircle,
    },
    {
      label: 'In Progress',
      value: stats.inProgress,
      hint: 'Repair team assigned',
      borderClass: 'border-t-amber-500',
      iconBg: 'bg-amber-100 text-amber-700',
      Icon: Clock,
    },
    {
      label: 'Resolved',
      value: stats.resolved,
      hint: 'Closed & verified',
      borderClass: 'border-t-[#48B8A0]',
      iconBg: 'bg-[#48B8A0]/20 text-[#123B65]',
      Icon: CheckCircle2,
    },
  ];

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#123B65] sm:text-3xl">
          Water Operations Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-600 sm:text-base">
          Overview of reported clean water and sanitation issues across
          municipalities.
        </p>
      </div>

      {/* Summary KPI Cards: 2 columns on mobile, 4 columns on desktop */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {summaryCards.map(
          ({ label, value, hint, borderClass, iconBg, Icon }) => (
            <div
              key={label}
              className={`flex flex-col gap-1.5 rounded-2xl border border-slate-200/80 border-t-4 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:gap-2 sm:p-5 ${borderClass}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 sm:text-xs">
                  {label}
                </span>
                <span
                  className={`rounded-lg p-1.5 ${iconBg}`}
                  aria-hidden="true"
                >
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <strong className="text-2xl font-extrabold text-[#172B4D] sm:text-3xl">
                {value}
              </strong>
              <span className="text-xs text-slate-500">{hint}</span>
            </div>
          )
        )}
      </div>

      {/* Charts Grid */}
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

      {/* Compact Recent Reports List (latest 5 reports) */}
      <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#172B4D]">Recent Reports</h2>
            <p className="text-xs text-slate-500">
              Latest 5 water issues logged across India
            </p>
          </div>
          <Link
            to="/reports"
            className="text-xs font-semibold text-[#168AAD] transition hover:text-[#123B65] hover:underline sm:text-sm"
          >
            View all
          </Link>
        </div>

        <ul className="divide-y divide-slate-100">
          {recentReports.map((report) => (
            <li key={report.id}>
              {/* Link each recent report item to its detail page */}
              <Link
                to={`/reports/${report.id}`}
                className="group -mx-2 flex flex-col gap-2 rounded-xl px-2 py-3 transition hover:bg-[#F4F8FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD] sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="min-w-0 space-y-1">
                  <p className="truncate text-sm font-semibold text-[#172B4D] transition group-hover:text-[#123B65]">
                    {report.title}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin
                        className="h-3.5 w-3.5 text-[#168AAD]"
                        aria-hidden="true"
                      />
                      {report.area}, {report.city}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar
                        className="h-3.5 w-3.5 text-[#48B8A0]"
                        aria-hidden="true"
                      />
                      {formatDate(report.date)}
                    </span>
                  </div>
                </div>

                <div className="shrink-0">
                  <StatusBadge status={report.status} />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
}
