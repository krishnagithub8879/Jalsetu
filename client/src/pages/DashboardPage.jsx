// Purpose: Loads and renders the authenticated analytics dashboard.
import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  Clock,
} from 'lucide-react';
import { getReports, getStats } from '../api';
import DashboardCharts from '../components/dashboard/DashboardCharts';
import DashboardRecentReports from '../components/dashboard/DashboardRecentReports';
import DashboardSummary from '../components/dashboard/DashboardSummary';
import EmptyState from '../components/EmptyState';
import ErrorAlert from '../components/ErrorAlert';
import LoadingState from '../components/LoadingState';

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
    return <LoadingState message="Loading water statistics..." />;
  }

  if (error) {
    return (
      <section>
        <ErrorAlert message={error} onRetry={fetchDashboardData} />
      </section>
    );
  }

  if (!stats || stats.total === 0) {
    return (
      <EmptyState
        className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-slate-200/80 bg-white px-6 py-16 text-center shadow-sm"
        title="No Report Data Yet"
        titleTag="h1"
        titleClassName="text-xl font-bold text-[#123B65]"
        message={
          <>
            Once water issues are reported, live summary metrics and charts will
            appear here.
          </>
        }
        messageClassName="max-w-md text-sm text-slate-600"
      />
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
      <DashboardSummary cards={summaryCards} />

      <DashboardCharts stats={stats} pieData={pieData} />

      <DashboardRecentReports reports={recentReports} />
    </section>
  );
}
