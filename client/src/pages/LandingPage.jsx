// Purpose: Loads and composes the public landing page sections.
import { useCallback, useEffect, useState } from 'react';
import { getReports, getStats } from '../api';
import BlurFade from '../components/ui/BlurFade';
import FinalCta from '../components/landing/FinalCta';
import Hero from '../components/landing/Hero';
import HowItWorks from '../components/landing/HowItWorks';
import IssueTypes from '../components/landing/IssueTypes';
import LandingFooter from '../components/landing/LandingFooter';
import LandingHeader from '../components/landing/LandingHeader';
import LatestReports from '../components/landing/LatestReports';
import SdgSection from '../components/landing/SdgSection';

/**
 * Public landing page rendered at "/" outside the sidebar app shell.
 * Fetches live stats and reports from src/api.js and delegates each section
 * to small components inside src/components/landing/.
 */
export default function LandingPage() {
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState('');

  const [reports, setReports] = useState([]);
  const [reportsLoading, setReportsLoading] = useState(true);
  const [reportsError, setReportsError] = useState('');

  // Load summary counts for the Hero Water Status Board
  const loadStats = useCallback(async () => {
    setStatsLoading(true);
    setStatsError('');
    try {
      const data = await getStats();
      setStats(data);
    } catch (err) {
      setStatsError(err.message || 'Unable to load live report statistics.');
    } finally {
      setStatsLoading(false);
    }
  }, []);

  // Load full report list for category counts and the Latest Reports section
  const loadReports = useCallback(async () => {
    setReportsLoading(true);
    setReportsError('');
    try {
      const data = await getReports();
      setReports(data);
    } catch (err) {
      setReportsError(err.message || 'Unable to load recent reports.');
    } finally {
      setReportsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats();
    loadReports();
  }, [loadStats, loadReports]);

  const latestReport = [...reports]
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    [0];

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F8FB] font-sans text-[#172B4D]">
      <LandingHeader />

      <main className="flex-1">
        <BlurFade>
          <Hero
            stats={stats}
            statsLoading={statsLoading}
            statsError={statsError}
            onRetryStats={loadStats}
            latestReport={latestReport}
            reportsLoading={reportsLoading}
          />
        </BlurFade>
        <BlurFade delay={0.04}>
          <HowItWorks />
        </BlurFade>
        <BlurFade delay={0.08}>
          <IssueTypes
            stats={stats}
            statsLoading={statsLoading}
            statsError={statsError}
            onRetryStats={loadStats}
          />
        </BlurFade>
        <BlurFade delay={0.08}>
          <LatestReports
            reports={reports}
            loading={reportsLoading}
            error={reportsError}
            onRetry={loadReports}
          />
        </BlurFade>
        <BlurFade delay={0.08}>
          <SdgSection />
        </BlurFade>
        <BlurFade delay={0.08}>
          <FinalCta />
        </BlurFade>
      </main>

      <LandingFooter />
    </div>
  );
}
