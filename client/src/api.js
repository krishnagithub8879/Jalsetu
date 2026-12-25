// Purpose: Provides the Axios client and API request helpers for the frontend.
import axios from 'axios';

const SESSION_STORAGE_KEY = 'jalsetu_user';

// Shared axios instance configured from Vite environment variables
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Read the stored session (which includes user fields and JWT token)
function getStoredSession() {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// Attach Bearer JWT from the stored session on every outgoing request
apiClient.interceptors.request.use(
  (config) => {
    const session = getStoredSession();
    if (session?.token) {
      config.headers.Authorization = `Bearer ${session.token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Convert server errors to Error(message) and clear expired sessions on 401
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const requestUrl = error.config?.url || '';
    const isLoginRequest = requestUrl.includes('/auth/login');

    if (status === 401 && !isLoginRequest) {
      try {
        localStorage.removeItem(SESSION_STORAGE_KEY);
      } catch {
        // Ignore storage failures in restricted browser modes
      }
      window.dispatchEvent(new Event('jalsetu:unauthorized'));
      if (window.location.pathname !== '/login') {
        window.location.assign('/login');
      }
    }

    const serverMessage =
      error.response?.data?.message ||
      error.message ||
      'Something went wrong. Please try again.';

    return Promise.reject(new Error(serverMessage));
  }
);

/**
 * Fetch all reports, optionally filtered by status, issueType, city, or mine=1.
 */
export async function getReports(filters = {}) {
  const { status = '', issueType = '', city = '', mine = false } = filters;
  const params = {};

  if (status) params.status = status;
  if (issueType) params.issueType = issueType;
  if (city && city.trim()) params.city = city.trim();
  if (mine) params.mine = '1';

  const { data } = await apiClient.get('/reports', { params });
  const reports = Array.isArray(data) ? data : data?.items || data?.reports;

  if (!Array.isArray(reports)) {
    throw new Error('Unexpected reports response. Please try again.');
  }

  return reports;
}

/**
 * Fetch a single water issue report by its ID.
 */
export async function getReportById(id) {
  const { data } = await apiClient.get(`/reports/${encodeURIComponent(id)}`);
  return data;
}

/**
 * Create a new water issue report.
 */
export async function createReport(payload) {
  const { data } = await apiClient.post('/reports', {
    title: payload.title?.trim(),
    issueType: payload.issueType?.trim(),
    area: payload.area?.trim(),
    city: payload.city?.trim(),
    description: payload.description?.trim(),
  });
  return data;
}

/**
 * Update the status of an existing report (Admin action).
 */
export async function updateStatus(reportId, nextStatus) {
  const { data } = await apiClient.put(
    `/reports/${encodeURIComponent(reportId)}/status`,
    { status: nextStatus }
  );
  return data;
}

/**
 * Delete a report by ID (Admin action).
 */
export async function deleteReport(reportId) {
  const { data } = await apiClient.delete(
    `/reports/${encodeURIComponent(reportId)}`
  );
  return data;
}

/**
 * Fetch dashboard summary counts and chart datasets from the backend.
 */
export async function getStats() {
  const { data } = await apiClient.get('/reports/stats/summary');
  if (!data || typeof data !== 'object') {
    throw new Error('Unexpected statistics response. Please try again.');
  }

  const byStatus = Array.isArray(data.byStatus)
    ? data.byStatus
    : data.byStatus && typeof data.byStatus === 'object'
      ? Object.entries(data.byStatus).map(([name, value]) => ({ name, value }))
      : null;
  const byIssueType = Array.isArray(data.byIssueType)
    ? data.byIssueType
    : data.byIssueType && typeof data.byIssueType === 'object'
      ? Object.entries(data.byIssueType).map(([issueType, count]) => ({
          issueType,
          count,
        }))
      : null;

  if (!Array.isArray(byStatus) || !Array.isArray(byIssueType)) {
    throw new Error('Unexpected statistics response. Please try again.');
  }

  return { ...data, byStatus, byIssueType };
}

/**
 * Authenticate a user via POST /api/auth/login.
 */
export async function login({ email, password }) {
  const { data } = await apiClient.post('/auth/login', { email, password });
  return { ...data.user, token: data.token };
}

/**
 * Register a new citizen user via POST /api/auth/register.
 */
export async function register({ name, email, password }) {
  const { data } = await apiClient.post('/auth/register', {
    name,
    email,
    password,
  });
  return { ...data.user, token: data.token };
}

/**
 * Fetch the logged-in user's profile and report counts.
 */
export async function getMyProfile() {
  const { data } = await apiClient.get('/users/me/summary');
  return data;
}

/**
 * Update the logged-in user's display name (2 to 50 characters).
 */
export async function updateProfile({ name } = {}) {
  const { data } = await apiClient.put('/auth/me', { name });
  return data;
}
