import { Link, Navigate } from 'react-router-dom';
import { Package, Users, ShoppingCart, ArrowRight, Activity, ShieldCheck, Zap } from 'lucide-react';
import useAppStore from '../store/appStore';

export default function LandingPage() {
  const token = useAppStore((state) => state.token);

  // If already logged in, redirect to dashboard
  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950 text-surface-900 dark:text-surface-50 flex flex-col font-sans">
      
      {/* --- Navbar --- */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-surface-200 dark:border-surface-800 bg-white/80 dark:bg-surface-900/80 backdrop-blur sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center text-white">
            <Package className="w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight">EtharaOS</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-surface-600 dark:text-surface-300 font-medium hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
            Log In
          </Link>
          <Link to="/register" className="btn-primary">
            Get Started
          </Link>
        </div>
      </header>

      {/* --- Hero Section --- */}
      <main className="flex-1">
        <section className="relative px-6 py-24 md:py-32 lg:py-40 flex flex-col items-center text-center overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-primary-500/20 blur-[120px] rounded-full pointer-events-none" />
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-4xl leading-tight z-10 text-surface-900 dark:text-white">
            Modern Inventory & <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-indigo-500">Order Management</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-surface-600 dark:text-surface-400 max-w-2xl z-10">
            Streamline your operations with real-time stock tracking, atomic order processing, and a beautiful dashboard designed for speed.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 z-10">
            <Link to="/register" className="btn-primary text-lg px-8 py-4 h-auto rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary-600/20 hover:shadow-primary-600/40 transition-all hover:-translate-y-0.5">
              Start for free <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/login" className="btn-secondary text-lg px-8 py-4 h-auto rounded-xl flex items-center justify-center">
              Sign into workspace
            </Link>
          </div>
        </section>

        {/* --- Features Grid --- */}
        <section className="px-6 py-24 bg-white dark:bg-surface-900">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold">Everything you need to scale</h2>
              <p className="mt-4 text-surface-500 dark:text-surface-400">Built for modern businesses that demand reliability and beautiful design.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Zap, title: "Lightning Fast", desc: "Built on FastAPI and React, the interface responds instantly to your commands without page reloads." },
                { icon: ShieldCheck, title: "Atomic Transactions", desc: "Stock is verified and decremented in a single, safe database transaction preventing overselling." },
                { icon: Activity, title: "Real-time Dashboard", desc: "Get instant visibility into low stock alerts, total revenue, and active orders." },
                { icon: Package, title: "Product Catalog", desc: "Manage thousands of SKUs with precise tracking and historical pricing records." },
                { icon: Users, title: "Customer CRM", desc: "Keep track of your best buyers and their complete order history in one place." },
                { icon: ShoppingCart, title: "Order Fulfillment", desc: "Create multi-product orders with live subtotals and automatic stock adjustments." },
              ].map((f, i) => (
                <div key={i} className="p-6 rounded-2xl bg-surface-50 dark:bg-surface-800/50 border border-surface-200 dark:border-surface-700 hover:border-primary-500/50 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 mb-6">
                    <f.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                  <p className="text-surface-600 dark:text-surface-400 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* --- Footer --- */}
      <footer className="px-6 py-12 border-t border-surface-200 dark:border-surface-800 bg-white dark:bg-surface-950 text-center">
        <div className="flex items-center justify-center gap-2 mb-4 opacity-50">
          <Package className="w-5 h-5" />
          <span className="font-bold text-lg tracking-tight">EtharaOS</span>
        </div>
        <p className="text-surface-500 dark:text-surface-400 text-sm">
          &copy; {new Date().getFullYear()} EtharaOS. Built for performance.
        </p>
      </footer>

    </div>
  );
}
