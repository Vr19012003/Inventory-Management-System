import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Package, User, Calendar, DollarSign } from 'lucide-react';
import { getOrder } from '../api/ordersApi';

function StatusBadge({ status }) {
  if (status === 'confirmed') return <span className="badge-green">Confirmed</span>;
  if (status === 'pending')   return <span className="badge-yellow">Pending</span>;
  return <span className="badge-gray">Cancelled</span>;
}

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    getOrder(id)
      .then((res) => setOrder(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="skeleton h-8 w-48 rounded-lg" />
        <div className="card p-6 space-y-4">
          {[1, 2, 3].map((i) => <div key={i} className="skeleton h-4 w-full rounded-lg" />)}
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="card p-8 text-center animate-fade-in">
        <p className="text-danger-500 font-medium">{error || 'Order not found'}</p>
        <Link to="/orders" className="btn-secondary mt-4 inline-flex">
          <ArrowLeft className="w-4 h-4" /> Back to Orders
        </Link>
      </div>
    );
  }

  const total = parseFloat(order.total_amount);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Breadcrumb + header */}
      <div className="flex items-center gap-4">
        <Link to="/orders" className="btn-secondary btn-sm">
          <ArrowLeft className="w-3 h-3" /> Back
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">
            Order <span className="text-primary-600 dark:text-primary-400">#{order.id}</span>
          </h1>
          <p className="text-surface-500 dark:text-surface-400 text-sm">Full order details and line items</p>
        </div>
      </div>

      {/* Meta cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: User,     label: 'Customer', value: order.customer_name || '—', sub: order.customer_email },
          { icon: Calendar, label: 'Date',     value: new Date(order.created_at).toLocaleDateString(), sub: new Date(order.created_at).toLocaleTimeString() },
          { icon: Package,  label: 'Items',    value: `${order.items.length} line item${order.items.length !== 1 ? 's' : ''}` },
          { icon: DollarSign, label: 'Total',  value: `$${total.toFixed(2)}` },
        ].map(({ icon: Icon, label, value, sub }) => (
          <div key={label} className="card p-4 flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0">
              <Icon className="w-4 h-4 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <p className="text-xs text-surface-500 dark:text-surface-400 font-medium">{label}</p>
              <p className="font-semibold text-surface-900 dark:text-surface-100 text-sm">{value}</p>
              {sub && <p className="text-xs text-surface-400 dark:text-surface-500">{sub}</p>}
            </div>
          </div>
        ))}
      </div>

      {/* Status */}
      <div className="card p-4 flex items-center gap-3">
        <span className="text-sm font-medium text-surface-600 dark:text-surface-400">Status:</span>
        <StatusBadge status={order.status} />
      </div>

      {/* Line items */}
      <div className="card overflow-hidden">
        <div className="p-5 border-b border-surface-100 dark:border-surface-800">
          <h2 className="font-semibold text-surface-900 dark:text-surface-100">Line Items</h2>
        </div>
        <div className="table-container rounded-none border-0">
          <table className="table">
            <thead>
              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Unit Price (at order)</th>
                <th>Quantity</th>
                <th className="text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item) => {
                const subtotal = parseFloat(item.unit_price_at_order) * item.quantity;
                return (
                  <tr key={item.id}>
                    <td className="font-medium text-surface-900 dark:text-surface-100">{item.product_name || `Product #${item.product_id}`}</td>
                    <td>
                      <span className="font-mono text-xs bg-surface-100 dark:bg-surface-700 px-2 py-0.5 rounded">
                        {item.product_sku || '—'}
                      </span>
                    </td>
                    <td>${parseFloat(item.unit_price_at_order).toFixed(2)}</td>
                    <td>{item.quantity}</td>
                    <td className="text-right font-semibold">${subtotal.toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-surface-50 dark:bg-surface-900">
                <td colSpan={4} className="px-4 py-3 text-right font-semibold text-surface-700 dark:text-surface-300">
                  Order Total
                </td>
                <td className="px-4 py-3 text-right font-bold text-xl text-primary-600 dark:text-primary-400">
                  ${total.toFixed(2)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
