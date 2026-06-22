import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, X, Plus, Minus, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import DataTable from '../components/DataTable';
import ConfirmDialog from '../components/ConfirmDialog';
import { getOrders, createOrder, deleteOrder } from '../api/ordersApi';
import { getProducts } from '../api/productsApi';
import { getCustomers } from '../api/customersApi';
import useAppStore from '../store/appStore';

// ---- Order status badge ----
function StatusBadge({ status }) {
  if (status === 'confirmed') return <span className="badge-green">Confirmed</span>;
  if (status === 'pending')   return <span className="badge-yellow">Pending</span>;
  return <span className="badge-gray">Cancelled</span>;
}

// ---- Create Order Modal ----
function CreateOrderModal({ onClose, onSaved }) {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts]   = useState([]);
  const [customerId, setCustomerId] = useState('');
  const [items, setItems] = useState([{ product_id: '', quantity: 1 }]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    Promise.all([getCustomers(), getProducts()]).then(([c, p]) => {
      setCustomers(c.data);
      setProducts(p.data);
    }).finally(() => setLoadingData(false));
  }, []);

  const addItem = () => setItems([...items, { product_id: '', quantity: 1 }]);
  const removeItem = (i) => setItems(items.filter((_, idx) => idx !== i));
  const updateItem = (i, field, value) => {
    const next = [...items];
    next[i] = { ...next[i], [field]: value };
    setItems(next);
  };

  // Live estimated total
  const estimatedTotal = items.reduce((sum, item) => {
    const product = products.find((p) => String(p.id) === String(item.product_id));
    if (!product || !item.quantity) return sum;
    return sum + parseFloat(product.price) * parseInt(item.quantity || 0, 10);
  }, 0);

  const validate = () => {
    const e = {};
    if (!customerId) e.customer = 'Please select a customer';
    items.forEach((item, i) => {
      if (!item.product_id) e[`product_${i}`] = 'Select a product';
      if (!item.quantity || item.quantity <= 0) e[`qty_${i}`] = 'Qty must be > 0';
    });
    // Check for duplicate products
    const ids = items.map((i) => i.product_id).filter(Boolean);
    if (new Set(ids).size !== ids.length) e.duplicate = 'Duplicate products in order — combine quantities instead';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await createOrder({
        customer_id: parseInt(customerId, 10),
        items: items.map((i) => ({
          product_id: parseInt(i.product_id, 10),
          quantity: parseInt(i.quantity, 10),
        })),
      });
      toast.success('Order created successfully');
      onSaved();
    } catch (err) {
      toast.error(err.message || 'Failed to create order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-panel max-w-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-6 border-b border-surface-100 dark:border-surface-800">
          <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-100">Create Order</h2>
          <button onClick={onClose} className="text-surface-400 hover:text-surface-700 dark:hover:text-surface-200 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {loadingData ? (
          <div className="p-8 text-center text-surface-500 dark:text-surface-400">Loading…</div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Customer */}
            <div>
              <label className="label">Customer *</label>
              <select id="order-customer" className="input" value={customerId} onChange={(e) => setCustomerId(e.target.value)}>
                <option value="">Select a customer…</option>
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>{c.full_name} ({c.email})</option>
                ))}
              </select>
              {errors.customer && <p className="text-xs text-danger-500 mt-1">{errors.customer}</p>}
            </div>

            {/* Line items */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="label mb-0">Line Items *</label>
                <button type="button" onClick={addItem} className="btn-secondary btn-sm">
                  <Plus className="w-3 h-3" /> Add Item
                </button>
              </div>

              <div className="space-y-3">
                {items.map((item, i) => {
                  const selectedProduct = products.find((p) => String(p.id) === String(item.product_id));
                  return (
                    <div key={i} className="flex gap-2 items-start">
                      <div className="flex-1">
                        <select
                          id={`order-product-${i}`}
                          className="input"
                          value={item.product_id}
                          onChange={(e) => updateItem(i, 'product_id', e.target.value)}
                        >
                          <option value="">Select product…</option>
                          {products.map((p) => (
                            <option key={p.id} value={p.id} disabled={p.quantity_in_stock === 0}>
                              {p.name} — ${parseFloat(p.price).toFixed(2)} (stock: {p.quantity_in_stock})
                            </option>
                          ))}
                        </select>
                        {errors[`product_${i}`] && <p className="text-xs text-danger-500 mt-0.5">{errors[`product_${i}`]}</p>}
                      </div>
                      <div className="w-20">
                        <input
                          id={`order-qty-${i}`}
                          type="number"
                          min="1"
                          max={selectedProduct?.quantity_in_stock || 9999}
                          className="input"
                          value={item.quantity}
                          onChange={(e) => updateItem(i, 'quantity', e.target.value)}
                        />
                        {errors[`qty_${i}`] && <p className="text-xs text-danger-500 mt-0.5">{errors[`qty_${i}`]}</p>}
                      </div>
                      {items.length > 1 && (
                        <button type="button" onClick={() => removeItem(i)}
                          className="btn-secondary btn-sm mt-0 p-2">
                          <Minus className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
              {errors.duplicate && <p className="text-xs text-danger-500 mt-1">{errors.duplicate}</p>}
            </div>

            {/* Estimated total */}
            <div className="bg-surface-50 dark:bg-surface-800 rounded-xl p-4 flex items-center justify-between">
              <span className="text-sm text-surface-600 dark:text-surface-400 font-medium">Estimated Total</span>
              <span className="text-xl font-bold text-primary-600 dark:text-primary-400">
                ${estimatedTotal.toFixed(2)}
              </span>
            </div>
            <p className="text-xs text-surface-400 dark:text-surface-500 -mt-3">
              Final total is calculated server-side from current product prices.
            </p>

            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={onClose} className="btn-secondary" disabled={loading}>Cancel</button>
              <button id="order-submit-btn" type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Creating…' : 'Place Order'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

// ---- Orders Page ----
export default function Orders() {
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal]       = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const fetchDashboard = useAppStore((state) => state.fetchDashboard);

  const load = async () => {
    setLoading(true);
    try {
      const res = await getOrders();
      setOrders(res.data);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleSaved = () => {
    setShowModal(false);
    load();
    fetchDashboard();
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await deleteOrder(deleteTarget.id);
      toast.success(`Order #${deleteTarget.id} cancelled — stock restored`);
      setDeleteTarget(null);
      load();
      fetchDashboard();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleteLoading(false);
    }
  };

  const columns = [
    {
      key: 'id', header: 'Order #', sortable: true,
      render: (r) => <span className="font-mono font-semibold text-primary-600 dark:text-primary-400">#{r.id}</span>,
    },
    {
      key: 'customer_name', header: 'Customer', sortable: true,
      render: (r) => (
        <div>
          <div className="font-medium text-surface-900 dark:text-surface-100">{r.customer_name || '—'}</div>
          <div className="text-xs text-surface-400">{r.customer_email}</div>
        </div>
      ),
    },
    {
      key: 'total_amount', header: 'Total', sortable: true,
      render: (r) => <span className="font-semibold">${parseFloat(r.total_amount).toFixed(2)}</span>,
    },
    {
      key: 'status', header: 'Status',
      render: (r) => <StatusBadge status={r.status} />,
    },
    {
      key: 'items', header: 'Items',
      render: (r) => (
        <span className="badge-blue">{r.items?.length ?? 0} item{r.items?.length !== 1 ? 's' : ''}</span>
      ),
    },
    {
      key: 'created_at', header: 'Date',
      render: (r) => new Date(r.created_at).toLocaleDateString(),
    },
    {
      key: 'actions', header: 'Actions',
      render: (r) => (
        <div className="flex items-center gap-2">
          <Link id={`view-order-${r.id}`} to={`/orders/${r.id}`} className="btn-secondary btn-sm">
            <Eye className="w-3 h-3" /> View
          </Link>
          <button id={`delete-order-${r.id}`} onClick={() => setDeleteTarget(r)} className="btn-danger btn-sm">
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">Orders</h1>
        <p className="text-surface-500 dark:text-surface-400 text-sm mt-1">
          Create and manage customer orders. Cancelling an order restores stock automatically.
        </p>
      </div>

      <DataTable
        columns={columns}
        data={orders}
        isLoading={loading}
        onAdd={() => setShowModal(true)}
        addLabel="Create Order"
        searchPlaceholder="Search orders…"
        emptyMessage="No orders yet. Create your first order!"
      />

      {showModal && (
        <CreateOrderModal onClose={() => setShowModal(false)} onSaved={handleSaved} />
      )}

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        isLoading={deleteLoading}
        title={`Cancel Order #${deleteTarget?.id}?`}
        description="This will permanently delete the order and restore stock for all line items."
        confirmLabel="Cancel Order"
      />
    </div>
  );
}
