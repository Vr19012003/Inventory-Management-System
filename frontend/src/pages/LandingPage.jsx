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
    <div className="bg-background text-on-surface selection:bg-primary-fixed-dim selection:text-on-primary-fixed min-h-screen flex flex-col font-sans">
      
      {/* --- Top Navigation --- */}
      <header className="w-full top-0 sticky z-50 bg-surface shadow-sm">
        <div className="flex justify-between items-center px-container-padding h-16 w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-stack-sm">
            <span className="material-symbols-outlined text-primary text-display-sm">inventory_2</span>
            <span className="font-display-sm text-display-sm font-bold text-primary">StockFlow</span>
          </div>
          <nav className="hidden md:flex gap-stack-lg items-center">
            <a href="#" className="text-primary font-bold border-b-2 border-primary font-label-md text-label-md transition-all duration-200 ease-in-out">Features</a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md transition-all duration-200 ease-in-out">Pricing</a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md transition-all duration-200 ease-in-out">Company</a>
            <Link to="/login" className="ml-stack-md px-stack-lg py-base bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:shadow-lg active:scale-95 transition-all">Sign In</Link>
          </nav>
          <button className="md:hidden material-symbols-outlined text-on-surface-variant">menu</button>
        </div>
      </header>

      <main className="w-full flex-1">
        {/* --- Hero Section --- */}
        <section className="relative overflow-hidden pt-24 pb-32" style={{ background: 'radial-gradient(circle at top right, rgba(79, 70, 229, 0.08), transparent 40%), radial-gradient(circle at bottom left, rgba(79, 70, 229, 0.05), transparent 40%)' }}>
          <div className="max-w-7xl mx-auto px-container-padding relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container rounded-full text-primary font-label-md text-label-md mb-stack-lg">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  Trusted by 500+ global teams
                </div>
                <h1 className="font-display-sm text-5xl lg:text-7xl font-black text-on-background leading-tight mb-stack-md">
                  Master Your <span className="text-primary">Inventory</span> Flow
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mx-auto lg:mx-0 mb-stack-lg leading-relaxed">
                  Streamline warehouse operations, track orders in real-time, and grow your business with StockFlow's enterprise-grade precision tools.
                </p>
                <div className="flex flex-col sm:flex-row gap-base justify-center lg:justify-start">
                  <Link to="/register" className="px-8 py-4 bg-primary text-on-primary rounded-lg font-headline-md text-headline-md shadow-lg shadow-primary-container/20 hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-200">
                    Get Started Free
                  </Link>
                  <button className="px-8 py-4 bg-surface-container-lowest text-on-surface border border-outline-variant rounded-lg font-headline-md text-headline-md hover:bg-surface-container transition-all">
                    Watch Demo
                  </button>
                </div>
              </div>
              <div className="lg:w-1/2 w-full relative">
                <div className="bg-surface-container-lowest/70 backdrop-blur-md rounded-2xl overflow-hidden shadow-2xl transform lg:rotate-2 hover:rotate-0 transition-transform duration-500 border border-outline-variant/30">
                  <div className="w-full h-64 bg-surface-container-high flex items-center justify-center">
                    <span className="material-symbols-outlined text-[64px] text-primary/20">query_stats</span>
                  </div>
                  <div className="p-6 bg-surface-bright flex justify-between items-center">
                    <div className="flex -space-x-3">
                      <div className="w-10 h-10 rounded-full border-2 border-white bg-secondary-container flex items-center justify-center font-bold text-on-secondary-container text-xs">A</div>
                      <div className="w-10 h-10 rounded-full border-2 border-white bg-tertiary-container flex items-center justify-center font-bold text-on-tertiary-container text-xs">B</div>
                      <div className="w-10 h-10 rounded-full border-2 border-white bg-primary-container flex items-center justify-center font-bold text-on-primary-container text-xs">C</div>
                    </div>
                    <div className="text-on-surface-variant font-label-md text-label-md italic">Active warehouse monitors: 1,402</div>
                  </div>
                </div>
                {/* Decorative Elements */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-secondary-fixed/10 rounded-full blur-3xl"></div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Social Proof Section --- */}
        <section className="py-12 border-y border-outline-variant/30 bg-surface">
          <div className="max-w-7xl mx-auto px-container-padding text-center">
            <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest mb-stack-md">Trusted by 500+ warehouse teams worldwide</p>
            <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              <div className="flex items-center gap-2"><span className="material-symbols-outlined">rocket</span> <span className="font-bold">FASTSHIP</span></div>
              <div className="flex items-center gap-2"><span className="material-symbols-outlined">local_shipping</span> <span className="font-bold">GLOBEX</span></div>
              <div className="flex items-center gap-2"><span className="material-symbols-outlined">factory</span> <span className="font-bold">COREIND</span></div>
              <div className="flex items-center gap-2"><span className="material-symbols-outlined">shopping_bag</span> <span className="font-bold">RETAILMAX</span></div>
              <div className="flex items-center gap-2"><span className="material-symbols-outlined">warehouse</span> <span className="font-bold">DEPOTFLOW</span></div>
            </div>
          </div>
        </section>

        {/* --- Features Section --- */}
        <section className="py-24 bg-surface-bright">
          <div className="max-w-7xl mx-auto px-container-padding">
            <div className="text-center mb-16">
              <h2 className="font-display-sm text-display-sm text-4xl font-black mb-stack-sm">Everything you need to scale</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">Powerful tools designed for administrative precision and high-velocity management.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              {/* Feature 1 */}
              <div className="group p-stack-lg bg-surface rounded-2xl border border-outline-variant/50 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <div className="w-14 h-14 bg-surface-container-low rounded-xl flex items-center justify-center text-primary mb-stack-lg group-hover:bg-primary group-hover:text-on-primary transition-colors">
                  <span className="material-symbols-outlined text-3xl">query_stats</span>
                </div>
                <h3 className="font-headline-lg text-headline-lg mb-stack-sm">Real-time Tracking</h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  Monitor every SKU across multiple locations with millisecond precision. Get instant updates on stock movements and low-level alerts.
                </p>
              </div>
              {/* Feature 2 */}
              <div className="group p-stack-lg bg-surface rounded-2xl border border-outline-variant/50 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <div className="w-14 h-14 bg-surface-container-low rounded-xl flex items-center justify-center text-primary mb-stack-lg group-hover:bg-primary group-hover:text-on-primary transition-colors">
                  <span className="material-symbols-outlined text-3xl">rule_settings</span>
                </div>
                <h3 className="font-headline-lg text-headline-lg mb-stack-sm">Order Automation</h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  Eliminate manual entry with smart triggers. Automatically route orders to the nearest warehouse and sync stock levels across all channels.
                </p>
              </div>
              {/* Feature 3 */}
              <div className="group p-stack-lg bg-surface rounded-2xl border border-outline-variant/50 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <div className="w-14 h-14 bg-surface-container-low rounded-xl flex items-center justify-center text-primary mb-stack-lg group-hover:bg-primary group-hover:text-on-primary transition-colors">
                  <span className="material-symbols-outlined text-3xl">group_work</span>
                </div>
                <h3 className="font-headline-lg text-headline-lg mb-stack-sm">Customer Insights</h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  Turn your order history into actionable growth strategies. Understand buying patterns and optimize your stock for maximum ROI.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Bento Layout CTA --- */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-container-padding">
            <div className="bg-inverse-surface rounded-[2rem] overflow-hidden flex flex-col md:flex-row">
              <div className="md:w-1/2 p-stack-lg md:p-16 flex flex-col justify-center">
                <h2 className="font-display-sm text-4xl lg:text-5xl text-inverse-on-surface mb-stack-md">Ready to optimize your stock?</h2>
                <p className="font-body-lg text-body-lg text-outline-variant mb-stack-lg">
                  Join over 5,000 operations managers who have reduced inventory waste by 35% in their first 90 days. No credit card required.
                </p>
                <div className="flex flex-wrap gap-stack-md">
                  <Link to="/register" className="px-8 py-4 bg-primary text-on-primary rounded-lg font-headline-md text-headline-md hover:bg-primary/90 transition-all active:scale-95">
                    Start Your Free Trial
                  </Link>
                  <button className="px-8 py-4 bg-transparent text-inverse-on-surface border border-outline rounded-lg font-headline-md text-headline-md hover:bg-surface-container-lowest/10 transition-all">
                    Talk to Sales
                  </button>
                </div>
              </div>
              <div className="md:w-1/2 min-h-[400px] bg-primary relative overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center opacity-70" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAq6VNkwyICKa1Iv7wrac87TLTrKfHJjSxjOuJ07_Epl416fNyfT1zu6Egj7uKPT-ZclVvthZI8Y3wQ0jSyRH5WNSN29mTqQxbFZG-CSPtrdKW4AOy6dZyPPxHnDt4O2PH4cYq7n1419ES3rvxBFodJvAfR3cluDN5Zy7xC8waZRQe_7-OEURbrc_FlA8ysIx8UTvvSwhK1mQvvB02IthwltfgbreUT-a5roqQ_7HY7ppQkiwIBdwlMwo7goalD_CnbqB9JRvb6CYXr')" }}></div>
                <div className="absolute inset-0 bg-gradient-to-r from-inverse-surface via-transparent to-transparent"></div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* --- Footer --- */}
      <footer className="bg-surface-bright border-t border-outline-variant">
        <div className="flex flex-col md:flex-row justify-between items-start px-container-padding py-stack-lg w-full max-w-7xl mx-auto gap-stack-md">
          <div className="flex flex-col gap-base">
            <div className="flex items-center gap-2 mb-stack-sm">
              <span className="material-symbols-outlined text-primary">inventory_2</span>
              <span className="font-headline-md text-headline-md font-bold text-on-surface">StockFlow</span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs">
              Building the future of inventory intelligence. Accurate tracking, automated operations, and scalable growth.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-stack-lg w-full md:w-auto">
            <div className="flex flex-col gap-base">
              <span className="font-label-md text-label-md text-on-surface font-bold mb-base">Product</span>
              <a href="#" className="text-on-surface-variant font-body-sm text-body-sm hover:text-primary transition-colors">Features</a>
              <a href="#" className="text-on-surface-variant font-body-sm text-body-sm hover:text-primary transition-colors">Integrations</a>
              <a href="#" className="text-on-surface-variant font-body-sm text-body-sm hover:text-primary transition-colors">Enterprise</a>
            </div>
            <div className="flex flex-col gap-base">
              <span className="font-label-md text-label-md text-on-surface font-bold mb-base">Support</span>
              <a href="#" className="text-on-surface-variant font-body-sm text-body-sm hover:text-primary transition-colors">Help Center</a>
              <a href="#" className="text-on-surface-variant font-body-sm text-body-sm hover:text-primary transition-colors">API Docs</a>
              <a href="#" className="text-on-surface-variant font-body-sm text-body-sm hover:text-primary transition-colors">Status</a>
            </div>
            <div className="flex flex-col gap-base">
              <span className="font-label-md text-label-md text-on-surface font-bold mb-base">Legal</span>
              <a href="#" className="text-on-surface-variant font-body-sm text-body-sm hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="text-on-surface-variant font-body-sm text-body-sm hover:text-primary transition-colors">Terms of Service</a>
            </div>
            <div className="flex flex-col gap-base">
              <span className="font-label-md text-label-md text-on-surface font-bold mb-base">Connect</span>
              <a href="#" className="text-on-surface-variant font-body-sm text-body-sm hover:text-primary transition-colors">Twitter</a>
              <a href="#" className="text-on-surface-variant font-body-sm text-body-sm hover:text-primary transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-container-padding py-stack-md border-t border-outline-variant/30 text-center md:text-left">
          <span className="font-body-sm text-body-sm text-on-surface-variant opacity-80">© {new Date().getFullYear()} StockFlow Systems Inc. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
