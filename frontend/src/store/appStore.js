import { create } from 'zustand';
import { getDashboardSummary } from '../api/dashboardApi';

const useAppStore = create((set, get) => ({
  // ─── Theme ────────────────────────────────────────────────────────────────
  theme: localStorage.getItem('theme') || 'light',
  toggleTheme: () => {
    const next = get().theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', next);
    document.documentElement.classList.toggle('dark', next === 'dark');
    set({ theme: next });
  },

  // ─── Auth ─────────────────────────────────────────────────────────────────
  token: localStorage.getItem('auth_token') || null,
  user: (() => {
    try {
      const u = localStorage.getItem('auth_user');
      return u ? JSON.parse(u) : null;
    } catch {
      return null;
    }
  })(),

  login: (token, user) => {
    localStorage.setItem('auth_token', token);
    localStorage.setItem('auth_user', JSON.stringify(user));
    set({ token, user });
  },

  logout: () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    set({ token: null, user: null, dashboard: null });
    // Redirect handled by ProtectedRoute / axios interceptor
    window.location.href = '/login';
  },

  // ─── Dashboard ────────────────────────────────────────────────────────────
  dashboard: null,
  dashboardLoading: false,
  fetchDashboard: async () => {
    set({ dashboardLoading: true });
    try {
      const res = await getDashboardSummary();
      set({ dashboard: res.data, dashboardLoading: false });
    } catch {
      set({ dashboardLoading: false });
    }
  },
}));

export default useAppStore;
