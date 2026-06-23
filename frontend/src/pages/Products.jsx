import { useState, useEffect } from 'react';
import { Pencil, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import DataTable from '../components/DataTable';
import ConfirmDialog from '../components/ConfirmDialog';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../api/productsApi';
import useAppStore from '../store/appStore';

// ---- Stock badge helper ----
function StockBadge({ qty }) {
  if (qty === 0)  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-error-container/20 text-error font-label-md text-[11px]">
      <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
      0 out of stock
    </span>
  );
  if (qty < 10)   return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-container/10 text-tertiary font-label-md text-[11px]">
      <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
      {qty} low stock
    </span>
  );
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container/20 text-on-secondary-container font-label-md text-[11px]">
      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
      {qty} in stock
    </span>
  );
}

// ---- Product Form Modal ----
function ProductModal({ product, onClose, onSaved }) {
  const isEdit = !!product;
  const [form, setForm] = useState({
    name: product?.name || '',
    sku:  product?.sku  || '',
    price: product?.price || '',
    quantity_in_stock: product?.quantity_in_stock ?? 0,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim())       e.name = 'Name is required';
    if (!form.sku.trim())        e.sku  = 'SKU is required';
    if (!form.price || Number(form.price) <= 0) e.price = 'Price must be > 0';
    if (Number(form.quantity_in_stock) < 0)     e.quantity_in_stock = 'Quantity must be ≥ 0';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const payload = {
        name: form.name.trim(),
        sku:  form.sku.trim().toUpperCase(),
        price: parseFloat(form.price),
        quantity_in_stock: parseInt(form.quantity_in_stock, 10),
      };
      if (isEdit) {
        await updateProduct(product.id, payload);
        toast.success('Product updated successfully');
      } else {
        await createProduct(payload);
        toast.success('Product created successfully');
      }
      onSaved();
    } catch (err) {
      const msg = err.message || 'Failed to save product';
      if (msg.toLowerCase().includes('sku')) {
        setErrors({ sku: msg });
      } else {
        toast.error(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-6 border-b border-surface-100 dark:border-surface-800">
          <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-100">
            {isEdit ? 'Edit Product' : 'Add Product'}
          </h2>
          <button onClick={onClose} className="text-surface-400 hover:text-surface-700 dark:hover:text-surface-200 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="label">Product Name *</label>
            <input id="product-name" className="input" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Wireless Mouse" />
            {errors.name && <p className="text-xs text-danger-500 mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="label">SKU *</label>
            <input id="product-sku" className="input font-mono" value={form.sku}
              onChange={(e) => setForm({ ...form, sku: e.target.value })} placeholder="e.g. WM-001" />
            {errors.sku && <p className="text-xs text-danger-500 mt-1">{errors.sku}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Price ($) *</label>
              <input id="product-price" type="number" step="0.01" min="0.01" className="input" value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="0.00" />
              {errors.price && <p className="text-xs text-danger-500 mt-1">{errors.price}</p>}
            </div>
            <div>
              <label className="label">Stock Quantity *</label>
              <input id="product-qty" type="number" min="0" className="input" value={form.quantity_in_stock}
                onChange={(e) => setForm({ ...form, quantity_in_stock: e.target.value })} />
              {errors.quantity_in_stock && <p className="text-xs text-danger-500 mt-1">{errors.quantity_in_stock}</p>}
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary" disabled={loading}>Cancel</button>
            <button id="product-submit-btn" type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Saving…' : isEdit ? 'Save Changes' : 'Create Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ---- Products Page ----
export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [modal, setModal]       = useState(null); // null | 'add' | product object
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const fetchDashboard = useAppStore((state) => state.fetchDashboard);

  const load = async () => {
    setLoading(true);
    try {
      const res = await getProducts();
      setProducts(res.data);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleSaved = () => {
    setModal(null);
    load();
    fetchDashboard();
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await deleteProduct(deleteTarget.id);
      toast.success(`"${deleteTarget.name}" deleted`);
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
      key: 'name', header: 'Product Name', sortable: true,
      render: (r) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center overflow-hidden border border-outline-variant flex-shrink-0">
            {r.image_url ? (
               <img src={r.image_url} alt={r.name} className="w-full h-full object-cover" />
            ) : (
               <span className="material-symbols-outlined text-on-surface-variant">inventory_2</span>
            )}
          </div>
          <div>
            <div className="font-headline-md text-[14px] text-on-surface">{r.name}</div>
            {r.category && <div className="text-on-surface-variant font-body-sm">{r.category}</div>}
          </div>
        </div>
      ),
    },
    {
      key: 'sku', header: 'SKU', sortable: true,
      render: (r) => (
        <span className="font-mono text-xs bg-surface-100 dark:bg-surface-700 px-2 py-0.5 rounded">{r.sku}</span>
      ),
    },
    {
      key: 'price', header: 'Price', sortable: true,
      render: (r) => `$${parseFloat(r.price).toFixed(2)}`,
    },
    {
      key: 'quantity_in_stock', header: 'Stock', sortable: true,
      render: (r) => <StockBadge qty={r.quantity_in_stock} />,
    },
    {
      key: 'created_at', header: 'Created',
      render: (r) => new Date(r.created_at).toLocaleDateString(),
    },
    {
      key: 'actions', header: '', // Empty header to right align
      render: (r) => (
        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            id={`edit-product-${r.id}`}
            onClick={() => setModal(r)}
            className="p-2 hover:bg-surface-container-high rounded-full text-on-surface-variant transition-all"
            title="Edit"
          >
            <span className="material-symbols-outlined text-[20px]">edit</span>
          </button>
          <button
            id={`delete-product-${r.id}`}
            onClick={() => setDeleteTarget(r)}
            className="p-2 hover:bg-error-container/20 rounded-full text-error transition-all"
            title="Delete"
          >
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
          <h2 className="font-display-sm text-display-sm text-on-surface tracking-tight">Products</h2>
          <p className="text-on-surface-variant font-body-md mt-1">Manage your inventory catalog and stock levels.</p>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={products}
        isLoading={loading}
        onAdd={() => setModal('add')}
        addLabel="Add Product"
        searchPlaceholder="Search products…"
        emptyMessage="No products yet. Add your first product!"
      />

      {modal && (
        <ProductModal
          product={modal === 'add' ? null : modal}
          onClose={() => setModal(null)}
          onSaved={handleSaved}
        />
      )}

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        isLoading={deleteLoading}
        title={`Delete "${deleteTarget?.name}"?`}
        description="This will permanently remove the product from your catalog."
      />
    </div>
  );
}
