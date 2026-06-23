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
  const { user, logout } = useAppStore();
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
          w-[260px] flex flex-col py-base
          bg-surface dark:bg-inverse-surface shadow-sm
          transform transition-transform duration-300
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="px-6 py-8 flex justify-between items-center">
          <div>
            <h1 className="font-headline-lg text-headline-lg text-primary dark:text-primary-fixed-dim tracking-tight">StockFlow</h1>
            <p className="font-body-md text-body-md text-on-surface-variant opacity-70">Inventory Management</p>
          </div>
          {/* Close button (mobile) */}
          <button
            className="md:hidden text-on-surface-variant hover:text-on-surface"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto custom-scrollbar">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 transition-colors duration-200 active:scale-[0.98] ${
                  isActive
                    ? 'bg-surface-container-high dark:bg-surface-variant text-primary dark:text-primary-fixed-dim border-l-4 border-primary'
                    : 'text-on-surface-variant dark:text-surface-variant hover:bg-surface-container'
                }`
              }
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span className="font-body-md text-body-md">{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Bottom Section (User) */}
        <div className="p-6 mt-auto">
          <button className="w-full bg-primary text-on-primary py-3 px-4 rounded-lg font-label-md flex items-center justify-center gap-2 hover:bg-primary-container transition-colors shadow-sm">
            <ShoppingCart className="w-4 h-4" />
            New Order
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-background">
        
        {/* Top Navigation */}
        <header className="h-16 bg-background/80 backdrop-blur-md z-40 flex justify-between items-center px-container-padding flex-shrink-0">
          
          <div className="flex items-center gap-4 w-1/2">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden text-on-surface-variant hover:text-primary"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="relative w-full max-w-md hidden sm:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
              <input className="w-full bg-surface-container-low border-none rounded-full pl-10 pr-4 py-2 text-body-md focus:ring-2 focus:ring-primary focus:bg-surface-container transition-all" placeholder="Search inventory..." type="text" />
            </div>
          </div>
          
          <div className="flex items-center gap-stack-md">
            <div className="hidden sm:flex items-center gap-2">
              <button className="hover:bg-surface-container rounded-full p-2 text-on-surface-variant focus:ring-2 focus:ring-primary">
                <span className="material-symbols-outlined">notifications</span>
              </button>
              <button className="hover:bg-surface-container rounded-full p-2 text-on-surface-variant focus:ring-2 focus:ring-primary">
                <span className="material-symbols-outlined">help</span>
              </button>
              <button className="hover:bg-surface-container rounded-full p-2 text-on-surface-variant focus:ring-2 focus:ring-primary">
                <span className="material-symbols-outlined">settings</span>
              </button>
              <div className="h-8 w-[1px] bg-outline-variant mx-2"></div>
            </div>
            
            <div className="flex items-center gap-3 pl-2 cursor-pointer" onClick={() => logout()} title="Logout">
              <div className="text-right hidden sm:block">
                <p className="font-label-md text-on-surface">{user?.full_name || 'User'}</p>
                <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">Manager</p>
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-surface-container-high bg-primary-100 flex items-center justify-center text-primary-700 font-bold">
                {user?.full_name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-container-padding custom-scrollbar text-on-surface">
          {children}
        </main>
      </div>
    </div>
  );
}
