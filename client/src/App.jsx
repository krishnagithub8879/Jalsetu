// Purpose: Defines the client routes and shared application shell.
import { useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Droplets, Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardPage from './pages/DashboardPage';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';
import RegisterPage from './pages/RegisterPage';
import ReportDetailPage from './pages/ReportDetailPage';
import ReportIssuePage from './pages/ReportIssuePage';
import ReportsPage from './pages/ReportsPage';
import ScrollToTop from './components/ScrollToTop';

// Map current route to the slim top bar title
function getPageTitle(pathname, search) {
  const params = new URLSearchParams(search);
  if (pathname === '/reports' && params.get('mine') === '1') {
    return 'My Reports';
  }
  if (pathname === '/reports') return 'Reports';
  if (pathname.startsWith('/reports/')) return 'Report Details';
  if (pathname === '/dashboard') return 'Dashboard';
  if (pathname === '/new') return 'Report an Issue';
  if (pathname === '/profile') return 'Profile';
  if (pathname === '/login') return 'Sign In';
  if (pathname === '/register') return 'Create Account';
  return 'JalSetu';
}

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // Keep desktop sidebar collapsed state in React state only (no localStorage)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const location = useLocation();
  const pageTitle = getPageTitle(location.pathname, location.search);

  return (
    <>
      <ScrollToTop />
      {location.pathname === '/' ? (
        <LandingPage />
      ) : (
        <div className="flex min-h-screen bg-[#F4F8FB] font-sans text-[#172B4D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#123B65] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Left Sidebar (desktop collapsible rail) & Hamburger Drawer (mobile) */}
      <Navbar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        isCollapsed={sidebarCollapsed}
      />

      {/* Main Content Column */}
      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        {/* Slim Top Bar with Mobile Menu / Desktop Collapse Toggle & Page Title */}
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={sidebarOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-[#F4F8FB] text-[#123B65] transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Desktop Sidebar Collapse/Expand Toggle */}
            <button
              type="button"
              onClick={() => setSidebarCollapsed((prev) => !prev)}
              aria-label={
                sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'
              }
              aria-expanded={!sidebarCollapsed}
              title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="hidden h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-[#F4F8FB] text-[#123B65] transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD] lg:inline-flex"
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="h-5 w-5" />
              ) : (
                <PanelLeftClose className="h-5 w-5" />
              )}
            </button>

            <span className="text-base font-bold tracking-tight text-[#123B65] sm:text-lg">
              {pageTitle}
            </span>
          </div>

          <span className="hidden items-center gap-1.5 text-xs font-semibold text-[#168AAD] sm:inline-flex">
            <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
            SDG 6: Clean Water &amp; Sanitation
          </span>
        </header>

        <main
          id="main-content"
          className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
        >
          <Routes>
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/reports/:id" element={<ReportDetailPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route
              path="/new"
              element={
                <ProtectedRoute>
                  <ReportIssuePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route path="/report" element={<Navigate to="/new" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="*" element={<Navigate to="/reports" replace />} />
          </Routes>
        </main>
      </div>
        </div>
      )}
    </>
  );
}
