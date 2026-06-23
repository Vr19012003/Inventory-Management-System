import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Package, User, Calendar, DollarSign } from 'lucide-react';
import { getOrder } from '../api/ordersApi';

function StatusBadge({ status }) {
  if (status === 'completed' || status === 'confirmed') return (
    <span className="px-3 py-1 bg-secondary-container/20 text-on-secondary-container text-label-md rounded-full flex items-center gap-1.5 uppercase font-bold tracking-wider">
      <span className="w-1.5 h-1.5 rounded-full bg-on-secondary-container"></span>
      Completed
    </span>
  );
  if (status === 'pending') return (
    <span className="px-3 py-1 bg-tertiary-container/10 text-tertiary text-[11px] font-bold rounded-full uppercase tracking-wider flex items-center gap-1.5">
      <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
      Pending
    </span>
  );
  return (
    <span className="px-3 py-1 bg-error-container/20 text-error text-[11px] font-bold rounded-full uppercase tracking-wider flex items-center gap-1.5">
      <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
      Cancelled
    </span>
  );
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
    <div className="pb-12 pt-2 animate-fade-in">
      {/* Breadcrumb & Header Action */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <nav className="flex items-center gap-2 text-on-surface-variant mb-2">
            <Link to="/orders" className="font-label-md text-label-md hover:text-primary transition-colors">Orders</Link>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="font-label-md text-label-md font-bold text-on-surface">Order #{order.id}</span>
          </nav>
          <div className="flex items-center gap-4">
            <h2 className="font-display-sm text-display-sm text-on-background">Order #{order.id}</h2>
            <StatusBadge status={order.status} />
          </div>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Left Column: Line Items (Wide) */}
        <div className="col-span-1 lg:col-span-8 space-y-gutter">
          <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden border border-outline-variant/10">
            <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-lowest">
              <h3 className="font-headline-md text-headline-md">Line Items</h3>
              <span className="text-body-sm text-on-surface-variant">{order.items.length} Items Total</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-surface-container-low">
                  <tr>
                    <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Product</th>
                    <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-center">Qty</th>
                    <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-right">Unit Price</th>
                    <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10 bg-surface-container-lowest">
                  {order.items.map((item) => {
                    const subtotal = parseFloat(item.unit_price_at_order) * item.quantity;
                    return (
                      <tr key={item.id} className="hover:bg-surface-container-low/50 transition-colors">
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-surface-container-high rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0 text-primary">
                              <span className="material-symbols-outlined">inventory_2</span>
                            </div>
                            <div>
                              <p className="font-body-md text-body-md font-semibold text-on-surface">{item.product_name || `Product #${item.product_id}`}</p>
                              <p className="text-[11px] text-on-surface-variant mt-0.5">SKU: {item.product_sku || '—'}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-5 text-center font-body-md text-body-md text-on-surface">{item.quantity}</td>
                        <td className="px-6 py-5 text-right font-body-md text-body-md text-on-surface-variant">${parseFloat(item.unit_price_at_order).toFixed(2)}</td>
                        <td className="px-6 py-5 text-right font-body-md text-body-md font-semibold text-on-surface">${subtotal.toFixed(2)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="p-6 bg-surface-container-low/30 border-t border-outline-variant/10">
              <div className="flex flex-col items-end space-y-2">
                <div className="flex justify-between w-64 pt-4 mt-2 border-t border-outline-variant/20">
                  <span className="font-headline-md text-headline-md text-on-surface">Grand Total</span>
                  <span className="font-headline-md text-headline-md text-primary">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Info Cards (Narrow) */}
        <div className="col-span-1 lg:col-span-4 space-y-gutter">
          {/* Customer Card */}
          <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/10">
            <div className="p-6 border-b border-outline-variant/10 flex items-center justify-between">
              <h3 className="font-headline-md text-headline-md">Customer</h3>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary-fixed border-2 border-surface flex items-center justify-center text-primary font-bold text-[20px]">
                  {(order.customer_name || 'U').charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-body-lg text-body-lg font-bold text-on-surface">{order.customer_name || '—'}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-on-surface-variant mt-0.5">mail</span>
                  <div>
                    <p className="text-label-md text-label-md text-on-surface-variant uppercase tracking-wide">Email</p>
                    <p className="text-body-md text-body-md text-on-surface">{order.customer_email || '—'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Info Card */}
          <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/10 overflow-hidden">
            <div className="p-6 border-b border-outline-variant/10">
              <h3 className="font-headline-md text-headline-md">Order Info</h3>
            </div>
            <div className="p-6 space-y-5">
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant text-body-sm">Created Date</span>
                <span className="font-body-md text-body-md text-on-surface">{new Date(order.created_at).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
