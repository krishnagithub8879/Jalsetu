// Purpose: Stores authentication state and exposes login, registration, and profile actions.
import { createContext, useContext, useEffect, useState } from 'react';
import * as api from './api';

const AuthContext = createContext(null);
const STORAGE_KEY = 'jalsetu_user';

// Read any previously saved user session (including JWT token) from localStorage safely
function loadStoredUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadStoredUser);

  const saveUser = (nextUser) => {
    setUser(nextUser);
    try {
      if (nextUser) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage failures in restricted browser modes
    }
  };

  // Clear in-memory auth state immediately when API calls fail with 401
  useEffect(() => {
    const handleUnauthorized = () => {
      setUser(null);
    };
    window.addEventListener('jalsetu:unauthorized', handleUnauthorized);
    return () => {
      window.removeEventListener('jalsetu:unauthorized', handleUnauthorized);
    };
  }, []);

  const login = async (credentials) => {
    const loggedInUser = await api.login(credentials);
    saveUser(loggedInUser);
    return loggedInUser;
  };

  const register = async (details) => {
    const createdUser = await api.register(details);
    saveUser(createdUser);
    return createdUser;
  };

  const logout = () => {
    saveUser(null);
  };

  // Update the logged-in user in state and localStorage while preserving the JWT token
  const updateUser = (updatedUser) => {
    if (!updatedUser) return;
    saveUser({ ...user, ...updatedUser });
  };

  const value = {
    user,
    token: user?.token || null,
    isAuthenticated: Boolean(user && user.token),
    isAdmin: user?.role === 'admin',
    // Role label displayed in the navbar badge
    roleLabel: user ? (user.role === 'admin' ? 'ADMIN' : 'CITIZEN') : 'Visitor',
    login,
    register,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider.');
  }
  return context;
}
