import { useEffect } from 'react';
import { Package, Users, ShoppingCart, AlertTriangle } from 'lucide-react';
import StatCard from '../components/StatCard';
import { SkeletonBlock } from '../components/LoadingSkeleton';
import useAppStore from '../store/appStore';

export default function Dashboard() {
  const { dashboard, dashboardLoading, fetchDashboard } = useAppStore();

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const stats = [
    {
      title: 'Total Products',
      value: dashboard?.total_products,
      icon: Package,
      color: 'indigo',
    },
    {
      title: 'Total Customers',
      value: dashboard?.total_customers,
      icon: Users,
      color: 'green',
    },
    {
      title: 'Total Orders',
      value: dashboard?.total_orders,
      icon: ShoppingCart,
      color: 'indigo',
    },
    {
      title: 'Low Stock Items',
      value: dashboard?.low_stock_count,
      icon: AlertTriangle,
      color: dashboard?.low_stock_count > 0 ? 'red' : 'green',
      subtitle: 'Quantity below threshold',
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">Dashboard</h1>
        <p className="text-surface-500 dark:text-surface-400 text-sm mt-1">
          Overview of your inventory and order activity
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) =>
          dashboardLoading ? (
            <div key={stat.title} className="card p-6">
              <SkeletonBlock className="h-4 w-32 mb-3" />
              <SkeletonBlock className="h-8 w-20" />
            </div>
          ) : (
            <StatCard key={stat.title} {...stat} />
          )
        )}
      </div>

      {/* Low stock table */}
      {!dashboardLoading && dashboard?.low_stock_items?.length > 0 && (
        <div className="card overflow-hidden animate-slide-up">
          <div className="flex items-center gap-3 p-5 border-b border-surface-100 dark:border-surface-800">
            <div className="w-8 h-8 rounded-lg bg-warning-50 dark:bg-warning-600/20 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-warning-600 dark:text-warning-500" />
            </div>
            <div>
              <h2 className="font-semibold text-surface-900 dark:text-surface-100">Low Stock Alert</h2>
              <p className="text-xs text-surface-500 dark:text-surface-400">
                {dashboard.low_stock_items.length} product(s) need restocking
              </p>
            </div>
          </div>
          <div className="table-container rounded-none border-0">
            <table className="table">
              <thead>
                <tr>
                  <th>Product Name</th>
                  <th>SKU</th>
                  <th>Stock</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {dashboard.low_stock_items.map((item) => (
                  <tr key={item.id}>
                    <td className="font-medium text-surface-900 dark:text-surface-100">{item.name}</td>
                    <td>
                      <span className="font-mono text-xs bg-surface-100 dark:bg-surface-700 px-2 py-0.5 rounded">
                        {item.sku}
                      </span>
                    </td>
                    <td className="font-semibold">{item.quantity_in_stock}</td>
                    <td>
                      {item.quantity_in_stock === 0 ? (
                        <span className="badge-red">Out of Stock</span>
                      ) : (
                        <span className="badge-yellow">Low Stock</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Empty state when everything is fine */}
      {!dashboardLoading && dashboard && dashboard.low_stock_count === 0 && (
        <div className="card p-8 text-center animate-slide-up">
          <div className="w-12 h-12 rounded-full bg-success-50 dark:bg-success-600/10 flex items-center justify-center mx-auto mb-3">
            <Package className="w-6 h-6 text-success-600 dark:text-success-500" />
          </div>
          <h3 className="font-semibold text-surface-900 dark:text-surface-100">All stock levels healthy</h3>
          <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
            No products are below the low-stock threshold.
          </p>
        </div>
      )}
    </div>
  );
}
