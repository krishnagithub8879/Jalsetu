// Purpose: Holds landing header scroll, menu, focus, and authentication behavior.
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../AuthContext';
import { getInitials } from '../../utils/formatters';

function getFirstName(name) {
  const parts = (name || '').trim().split(/\s+/).filter(Boolean);
  return parts[0] || 'Account';
}

export default function useLandingHeader() {
  const { user, isAuthenticated, isAdmin, roleLabel, logout } = useAuth();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const dropdownContainerRef = useRef(null);
  const triggerButtonRef = useRef(null);
  const menuItemsRef = useRef([]);

  const searchParams = new URLSearchParams(location.search);
  const isMyReportsView =
    location.pathname === '/reports' && searchParams.get('mine') === '1';

  const focusRing =
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD] focus-visible:ring-offset-2';

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 8);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const next = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      setScrollProgress(next);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!dropdownOpen) return undefined;

    const focusTimer = requestAnimationFrame(() => {
      menuItemsRef.current[0]?.focus();
    });

    const handleOutsideClick = (event) => {
      if (
        dropdownContainerRef.current &&
        !dropdownContainerRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        triggerButtonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(focusTimer);
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [dropdownOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  const handleMenuKeyDown = (event) => {
    const items = menuItemsRef.current.filter(Boolean);
    if (items.length === 0) return;

    const currentIndex = items.indexOf(document.activeElement);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      items[(currentIndex + 1) % items.length]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      items[(currentIndex - 1 + items.length) % items.length]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      items[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      items[items.length - 1]?.focus();
    }
  };

  const handleLogout = () => {
    setDropdownOpen(false);
    setMenuOpen(false);
    logout();
  };

  const roleBadgeClasses = isAdmin
    ? 'bg-purple-100 text-purple-800'
    : 'bg-[#48B8A0]/20 text-[#123B65]';

  const initials = getInitials(user?.name);
  const firstName = getFirstName(user?.name);
  const isReportsActive =
    location.pathname === '/reports' && !isMyReportsView;
  const isDashboardActive = location.pathname === '/dashboard';
  const isMyReportsActive =
    location.pathname === '/reports' && isMyReportsView;
  const isProfileActive = location.pathname === '/profile';

  const getDesktopLinkClasses = (active) =>
    `rounded-lg px-2 py-1.5 text-sm transition-colors motion-reduce:transition-none ${focusRing} ${
      active
        ? 'font-semibold text-[#123B65] underline decoration-[#48B8A0] decoration-2 underline-offset-8'
        : 'font-medium text-slate-600 hover:text-[#123B65]'
    }`;

  const getMobileLinkClasses = (active) =>
    `flex min-h-11 items-center rounded-xl px-3.5 py-2.5 text-sm transition-colors motion-reduce:transition-none ${focusRing} ${
      active
        ? 'bg-[#F4F8FB] font-semibold text-[#123B65] underline decoration-[#48B8A0] decoration-2 underline-offset-4'
        : 'font-medium text-slate-600 hover:bg-[#F4F8FB] hover:text-[#123B65]'
    }`;

  return {
    user,
    isAuthenticated,
    roleLabel,
    menuOpen,
    setMenuOpen,
    dropdownOpen,
    setDropdownOpen,
    isScrolled,
    scrollProgress,
    dropdownContainerRef,
    triggerButtonRef,
    menuItemsRef,
    focusRing,
    initials,
    firstName,
    roleBadgeClasses,
    isReportsActive,
    isDashboardActive,
    isMyReportsActive,
    isProfileActive,
    getDesktopLinkClasses,
    getMobileLinkClasses,
    handleMenuKeyDown,
    handleLogout,
  };
}
