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
  if (status === 'completed' || status === 'confirmed') return (
    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase bg-secondary-container/20 text-on-secondary-container">
      Completed
    </span>
  );
  if (status === 'pending') return (
    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase bg-tertiary-container/10 text-tertiary">
      Pending
    </span>
  );
  return (
    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase bg-error-container/20 text-error">
      Cancelled
    </span>
  );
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
    <div className="modal-overlay fixed inset-0 bg-on-background/40 backdrop-blur-sm z-40" onClick={onClose}>
      <div className="fixed top-0 right-0 h-full w-full max-w-lg bg-surface-container-lowest shadow-2xl z-50 flex flex-col transition-transform" onClick={(e) => e.stopPropagation()}>
        <div className="px-8 py-6 border-b border-outline-variant/20 flex justify-between items-center bg-surface-container-lowest">
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Create Order</h2>
          <button onClick={onClose} className="p-2 hover:bg-surface-container rounded-full transition-colors text-on-surface-variant">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {loadingData ? (
          <div className="p-8 text-center text-on-surface-variant flex-1 flex items-center justify-center">
            <span className="material-symbols-outlined animate-spin text-[32px]">sync</span>
          </div>
        ) : (
          <form className="flex-1 overflow-y-auto px-8 py-8 flex flex-col">
            <div className="space-y-6 flex-1">
            {/* Customer */}
            <div className="space-y-2">
              <label className="block font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Customer *</label>
              <select id="order-customer" className="w-full rounded-xl border border-outline-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 px-4 py-3 text-body-md transition-all outline-none" value={customerId} onChange={(e) => setCustomerId(e.target.value)}>
                <option value="">Select a customer…</option>
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>{c.full_name} ({c.email})</option>
                ))}
              </select>
              {errors.customer && <p className="text-xs text-danger-500 mt-1">{errors.customer}</p>}
            </div>

            {/* Line items */}
            <div className="space-y-2 mt-6">
              <div className="flex items-center justify-between mb-2">
                <label className="block font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Line Items *</label>
                <button type="button" onClick={addItem} className="flex items-center gap-1 text-primary hover:bg-surface-container px-2 py-1 rounded transition-colors text-label-md font-bold">
                  <span className="material-symbols-outlined text-[16px]">add</span> Add Item
                </button>
              </div>

                {items.map((item, i) => {
                  const selectedProduct = products.find((p) => String(p.id) === String(item.product_id));
                  return (
                    <div key={i} className="flex gap-2 items-start">
                      <div className="flex-1">
                        <select
                          id={`order-product-${i}`}
                          className="w-full rounded-xl border border-outline-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 px-4 py-3 text-body-md transition-all outline-none"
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
                        {errors[`product_${i}`] && <p className="text-xs text-error mt-0.5">{errors[`product_${i}`]}</p>}
                      </div>
                      <div className="w-24">
                        <input
                          id={`order-qty-${i}`}
                          type="number"
                          min="1"
                          max={selectedProduct?.quantity_in_stock || 9999}
                          className="w-full rounded-xl border border-outline-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 px-4 py-3 text-body-md transition-all outline-none"
                          value={item.quantity}
                          onChange={(e) => updateItem(i, 'quantity', e.target.value)}
                        />
                        {errors[`qty_${i}`] && <p className="text-xs text-error mt-0.5">{errors[`qty_${i}`]}</p>}
                      </div>
                      {items.length > 1 && (
                        <button type="button" onClick={() => removeItem(i)}
                          className="p-3 hover:bg-error-container/20 rounded-xl text-error transition-all flex-shrink-0">
                          <span className="material-symbols-outlined text-[20px]">delete</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
              {errors.duplicate && <p className="text-xs text-error mt-1">{errors.duplicate}</p>}

            {/* Estimated total */}
            <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant/30 flex items-center justify-between mt-8">
              <span className="font-label-md text-label-md text-on-surface-variant uppercase">Estimated Total</span>
              <span className="text-[24px] font-bold text-primary">
                ${estimatedTotal.toFixed(2)}
              </span>
            </div>
            
            </div>
            <div className="px-8 py-6 border-t border-outline-variant/20 flex gap-4 bg-surface-container-lowest -mx-8 -mb-8 mt-6">
              <button type="button" onClick={onClose} className="flex-1 px-6 py-3 border border-outline-variant rounded-xl font-body-md text-body-md text-on-surface-variant hover:bg-surface-container transition-all" disabled={loading}>Cancel</button>
              <button id="order-submit-btn" onClick={handleSubmit} type="button" className="flex-1 px-6 py-3 bg-primary text-on-primary rounded-xl font-body-md text-body-md shadow-md hover:brightness-110 active:scale-95 transition-all" disabled={loading}>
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
      key: 'id', header: 'ORDER ID', sortable: true,
      render: (r) => <span className="font-label-md text-label-md text-primary">#ORD-{r.id}</span>,
    },
    {
      key: 'customer_name', header: 'CUSTOMER NAME', sortable: true,
      render: (r) => {
        const initials = (r.customer_name || 'U').split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        return (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-surface-dim flex items-center justify-center font-bold text-[10px] text-primary flex-shrink-0">{initials}</div>
            <span className="font-body-md text-body-md text-on-surface">{r.customer_name || '—'}</span>
          </div>
        )
      },
    },
    {
      key: 'items', header: 'ITEMS COUNT',
      render: (r) => (
        <span className="font-body-md text-body-md text-on-surface">{r.items?.length ?? 0} item{r.items?.length !== 1 ? 's' : ''}</span>
      ),
    },
    {
      key: 'total_amount', header: 'TOTAL AMOUNT', sortable: true,
      render: (r) => <span className="font-body-md text-body-md font-semibold text-on-surface">${parseFloat(r.total_amount).toFixed(2)}</span>,
    },
    {
      key: 'status', header: 'STATUS',
      render: (r) => <StatusBadge status={r.status} />,
    },
    {
      key: 'created_at', header: 'DATE',
      render: (r) => <span className="font-body-sm text-body-sm text-on-surface-variant">{new Date(r.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric'})}</span>,
    },
    {
      key: 'actions', header: 'ACTION',
      render: (r) => (
        <div className="flex items-center gap-2">
          <Link id={`view-order-${r.id}`} to={`/orders/${r.id}`} className="text-primary font-label-md text-label-md hover:underline pr-2">
            View
          </Link>
          <button id={`delete-order-${r.id}`} onClick={() => setDeleteTarget(r)} className="p-2 hover:bg-error-container/20 rounded-lg text-error opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="material-symbols-outlined text-[20px]">delete</span>
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="animate-fade-in pb-container-padding pt-2">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="font-display-sm text-display-sm text-on-surface tracking-tight">Orders</h2>
          <p className="text-on-surface-variant font-body-md mt-1">
            Create and manage customer orders. Cancelling an order restores stock automatically.
          </p>
        </div>
      </div>
      
      {/* Stats Overview - Bento Style */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter mb-8">
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/20 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">shopping_cart</span>
            </div>
          </div>
          <p className="text-on-surface-variant font-label-md text-label-md">Total Orders</p>
          <h3 className="font-display-sm text-display-sm mt-1">{orders.length.toLocaleString()}</h3>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/20 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-full bg-tertiary/10 flex items-center justify-center text-tertiary">
              <span className="material-symbols-outlined">pending_actions</span>
            </div>
          </div>
          <p className="text-on-surface-variant font-label-md text-label-md">Pending Fulfillment</p>
          <h3 className="font-display-sm text-display-sm mt-1">
            {orders.filter(o => o.status === 'pending').length}
          </h3>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/20 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined">check_circle</span>
            </div>
          </div>
          <p className="text-on-surface-variant font-label-md text-label-md">Completed Today</p>
          <h3 className="font-display-sm text-display-sm mt-1">
            {orders.filter(o => {
              if (o.status !== 'completed' && o.status !== 'confirmed') return false;
              const today = new Date().toDateString();
              return new Date(o.created_at).toDateString() === today;
            }).length}
          </h3>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/20 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">payments</span>
            </div>
          </div>
          <p className="text-on-surface-variant font-label-md text-label-md">Total Revenue</p>
          <h3 className="font-display-sm text-display-sm mt-1">
            ${orders.reduce((sum, o) => {
              if (o.status === 'completed' || o.status === 'confirmed') return sum + parseFloat(o.total_amount);
              return sum;
            }, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h3>
        </div>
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
