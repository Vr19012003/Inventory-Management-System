import { useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Package, Users, ShoppingCart,
  Sun, Moon, Menu, X, BarChart3
} from 'lucide-react';
import useAppStore from '../store/appStore';

const NAV_ITEMS = [
  { to: '/',          label: 'Dashboard', icon: LayoutDashboard },
  { to: '/products',  label: 'Products',  icon: Package },
  { to: '/customers', label: 'Customers', icon: Users },
  { to: '/orders',    label: 'Orders',    icon: ShoppingCart },
];

export default function Layout({ children, sidebarOpen, setSidebarOpen }) {
  const { theme, toggleTheme } = useAppStore();
  const location = useLocation();

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname, setSidebarOpen]);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:static inset-y-0 left-0 z-30
          w-64 flex flex-col
          bg-white dark:bg-surface-900
          border-r border-surface-200 dark:border-surface-700
          transform transition-transform duration-300
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-surface-100 dark:border-surface-800">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
            <BarChart3 className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-surface-900 dark:text-white text-lg tracking-tight">
            Inventory<span className="text-primary-600 dark:text-primary-400">Pro</span>
          </span>
          {/* Close button (mobile) */}
          <button
            className="ml-auto md:hidden text-surface-500 hover:text-surface-700 dark:hover:text-surface-300"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400'
                    : 'text-surface-600 dark:text-surface-400 hover:bg-surface-50 dark:hover:bg-surface-800 hover:text-surface-900 dark:hover:text-surface-200'
                }`
              }
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Bottom Section (Dark Mode & User) */}
        <div className="border-t border-surface-100 dark:border-surface-800 p-4 space-y-2">
          {/* Dark mode toggle */}
          <button
            onClick={toggleTheme}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium
                       text-surface-600 dark:text-surface-400
                       hover:bg-surface-50 dark:hover:bg-surface-800
                       hover:text-surface-900 dark:hover:text-surface-200
                       transition-all duration-150"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>

          {/* User Profile & Logout */}
          <div className="pt-2 mt-2 border-t border-surface-100 dark:border-surface-800 flex items-center justify-between">
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center text-primary-700 dark:text-primary-300 font-semibold text-sm flex-shrink-0">
                {useAppStore.getState().user?.full_name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-medium text-surface-900 dark:text-white truncate">
                  {useAppStore.getState().user?.full_name || 'User'}
                </p>
                <p className="text-xs text-surface-500 truncate">
                  {useAppStore.getState().user?.email || ''}
                </p>
              </div>
            </div>
            <button
              onClick={() => useAppStore.getState().logout()}
              className="p-2 text-surface-400 hover:text-danger-600 dark:hover:text-danger-400 transition-colors"
              title="Logout"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-log-out"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar (mobile) */}
        <header className="md:hidden flex items-center gap-4 px-4 py-3
                           bg-white dark:bg-surface-900
                           border-b border-surface-200 dark:border-surface-700">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-surface-500 hover:text-surface-700 dark:hover:text-surface-300"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-bold text-surface-900 dark:text-white">
            Inventory<span className="text-primary-600">Pro</span>
          </span>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-surface-50 dark:bg-surface-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
