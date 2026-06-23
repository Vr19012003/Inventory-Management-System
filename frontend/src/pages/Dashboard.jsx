import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import useAppStore from '../store/appStore';
import { SkeletonBlock } from '../components/LoadingSkeleton';

export default function Dashboard() {
  const { dashboard, dashboardLoading, fetchDashboard } = useAppStore();

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  if (dashboardLoading) {
    return (
      <div className="space-y-8 animate-fade-in pt-2">
        <header className="mb-stack-lg">
          <SkeletonBlock className="h-8 w-40 mb-2" />
          <SkeletonBlock className="h-4 w-64" />
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter mb-stack-lg">
           {[...Array(4)].map((_, i) => (
             <div key={i} className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10">
               <SkeletonBlock className="h-10 w-10 mb-4 rounded-xl" />
               <SkeletonBlock className="h-4 w-32 mb-2" />
               <SkeletonBlock className="h-8 w-20" />
             </div>
           ))}
        </div>
      </div>
    );
  }

  const lowStockItems = dashboard?.low_stock_items || [];
  const lowStockCount = dashboard?.low_stock_count || 0;
  
  const recentOrders = dashboard?.recent_orders || [];

  return (
    <div className="animate-fade-in pb-container-padding">
      {/* Header */}
      <header className="mb-stack-lg">
        <h2 className="font-display-sm text-display-sm text-on-surface">Dashboard</h2>
        <p className="font-body-md text-body-md text-on-surface-variant mt-1">Overview of your store's performance and inventory health.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter mb-stack-lg">
        {/* Stat Card 1 */}
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-primary-fixed rounded-xl text-primary flex items-center justify-center">
              <span className="material-symbols-outlined">inventory_2</span>
            </div>
            {/* <span className="text-secondary font-label-md bg-secondary-container/20 px-2 py-1 rounded">+12%</span> */}
          </div>
          <p className="text-on-surface-variant font-label-md uppercase tracking-wider">Total Products</p>
          <h3 className="text-headline-lg font-headline-lg mt-1">{dashboard?.total_products || 0}</h3>
        </div>

        {/* Stat Card 2 */}
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-secondary-container/50 rounded-xl text-secondary flex items-center justify-center">
              <span className="material-symbols-outlined">group</span>
            </div>
          </div>
          <p className="text-on-surface-variant font-label-md uppercase tracking-wider">Total Customers</p>
          <h3 className="text-headline-lg font-headline-lg mt-1">{dashboard?.total_customers || 0}</h3>
        </div>

        {/* Stat Card 3 */}
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-surface-container-high rounded-xl text-on-surface flex items-center justify-center">
              <span className="material-symbols-outlined">receipt_long</span>
            </div>
          </div>
          <p className="text-on-surface-variant font-label-md uppercase tracking-wider">Total Orders</p>
          <h3 className="text-headline-lg font-headline-lg mt-1">{dashboard?.total_orders || 0}</h3>
        </div>

        {/* Stat Card 4 (Low Stock) */}
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-xl flex items-center justify-center ${lowStockCount > 0 ? 'bg-tertiary-fixed text-tertiary' : 'bg-primary-fixed text-primary'}`}>
              <span className="material-symbols-outlined">{lowStockCount > 0 ? 'warning' : 'check_circle'}</span>
            </div>
            {lowStockCount > 0 && (
              <span className="text-tertiary font-label-md bg-tertiary-container/10 px-2 py-1 rounded">Attention</span>
            )}
          </div>
          <p className="text-on-surface-variant font-label-md uppercase tracking-wider">Low Stock Items</p>
          <h3 className={`text-headline-lg font-headline-lg mt-1 ${lowStockCount > 0 ? 'text-tertiary' : 'text-on-surface'}`}>{lowStockCount}</h3>
        </div>
      </div>

      {/* Middle Section: Analytics & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter mb-stack-lg">
        {/* Left: Orders Bar Chart (Mocked visualization) */}
        <div className="lg:col-span-2 bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10">
          <div className="flex justify-between items-center mb-8">
            <h4 className="font-headline-md text-headline-md">Orders This Week</h4>
            <select className="bg-surface-container-low border-none text-label-md rounded-lg focus:ring-primary py-1 px-3 outline-none cursor-pointer">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-64 flex items-end justify-between gap-4 px-4">
            {[
              { day: 'Mon', h: '60%', active: false },
              { day: 'Tue', h: '45%', active: false },
              { day: 'Wed', h: '85%', active: true },
              { day: 'Thu', h: '55%', active: false },
              { day: 'Fri', h: '70%', active: false },
              { day: 'Sat', h: '30%', active: false },
              { day: 'Sun', h: '40%', active: false },
            ].map((bar) => (
              <div key={bar.day} className="flex-1 group flex flex-col items-center gap-2">
                <div 
                  className={`w-full rounded-t-lg transition-all duration-500 ${bar.active ? 'bg-primary group-hover:bg-primary-container' : 'bg-surface-container-high group-hover:bg-primary/40'}`} 
                  style={{ height: bar.h }}
                ></div>
                <span className={`text-label-md ${bar.active ? 'text-primary font-bold' : 'text-on-surface-variant'}`}>{bar.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Low Stock Products List */}
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10">
          <div className="flex justify-between items-center mb-6">
            <h4 className="font-headline-md text-headline-md">Low Stock Products</h4>
            <span className="text-tertiary font-label-md">{lowStockCount} Total</span>
          </div>
          <div className="space-y-4 max-h-[280px] overflow-y-auto pr-2 custom-scrollbar">
            {lowStockItems.length > 0 ? (
              lowStockItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-surface-container-low transition-colors border border-transparent hover:border-outline-variant/20">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-surface-container-high flex items-center justify-center text-on-surface-variant flex-shrink-0">
                      <span className="material-symbols-outlined">inventory_2</span>
                    </div>
                    <div>
                      <p className="text-body-md font-bold truncate max-w-[120px]">{item.name}</p>
                      <p className="text-label-md text-on-surface-variant truncate">SKU: {item.sku}</p>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold mb-1 ${item.quantity_in_stock === 0 ? 'bg-error-container text-on-error-container' : 'bg-tertiary-fixed text-on-tertiary-fixed'}`}>
                      {item.quantity_in_stock} Left
                    </span>
                    <Link to="/products" className="block text-primary text-[11px] font-bold hover:underline cursor-pointer">Restock</Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center h-full py-10 text-on-surface-variant">
                <span className="material-symbols-outlined text-4xl mb-2 opacity-50">check_circle</span>
                <p className="text-body-md">Inventory looks good!</p>
              </div>
            )}
          </div>
          {lowStockCount > 0 && (
            <Link to="/products" className="block text-center w-full mt-4 text-primary font-label-md py-2 hover:bg-primary/5 rounded-lg transition-colors">
              View All Inventory
            </Link>
          )}
        </div>
      </div>

      {/* Bottom: Recent Orders Table */}
      <section className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/10 overflow-hidden">
        <div className="p-6 border-b border-surface-container">
          <h4 className="font-headline-md text-headline-md">Recent Orders</h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-container-low/50">
                <th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider">Customer</th>
                <th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider">Total</th>
                <th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container">
              {recentOrders.map((order, i) => {
                let statusColor = 'bg-error-container/20 text-error';
                if (order.status === 'completed' || order.status === 'confirmed') statusColor = 'bg-secondary-container/20 text-on-secondary-container';
                if (order.status === 'pending') statusColor = 'bg-tertiary-container/10 text-tertiary';

                return (
                <tr key={i} className="hover:bg-surface-container-lowest/50 transition-colors">
                  <td className="px-6 py-4 font-body-md font-bold text-primary">#ORD-{order.id}</td>
                  <td className="px-6 py-4 font-body-md">{order.customer_name}</td>
                  <td className="px-6 py-4 font-body-md">${parseFloat(order.total_amount).toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] uppercase tracking-wide font-bold ${statusColor}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link to={`/orders/${order.id}`} className="p-2 text-primary hover:bg-primary-container/20 rounded-lg transition-colors inline-flex items-center justify-center" title="View details">
                      <span className="material-symbols-outlined">visibility</span>
                    </Link>
                  </td>
                </tr>
              )})}
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-surface-container-low/30 flex justify-between items-center px-6">
          <span className="text-label-md text-on-surface-variant">Showing {recentOrders.length} recent orders</span>
          <div className="flex gap-2">
            <button className="p-1 px-3 border border-outline-variant rounded text-label-md hover:bg-surface-container transition-colors disabled:opacity-50" disabled>Previous</button>
            <button className="p-1 px-3 border border-outline-variant rounded text-label-md hover:bg-surface-container transition-colors disabled:opacity-50" disabled>Next</button>

          </div>
        </div>
      </section>
    </div>
  );
}
