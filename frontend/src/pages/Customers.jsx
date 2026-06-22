import { useState, useEffect } from 'react';
import { Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import DataTable from '../components/DataTable';
import ConfirmDialog from '../components/ConfirmDialog';
import { getCustomers, createCustomer, deleteCustomer } from '../api/customersApi';
import useAppStore from '../store/appStore';

// ---- Customer Form Modal ----
function CustomerModal({ onClose, onSaved }) {
  const [form, setForm] = useState({ full_name: '', email: '', phone: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.full_name.trim()) e.full_name = 'Full name is required';
    if (!form.email.trim())     e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email format';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await createCustomer({
        full_name: form.full_name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim() || null,
      });
      toast.success('Customer created successfully');
      onSaved();
    } catch (err) {
      const msg = err.message || 'Failed to create customer';
      if (msg.toLowerCase().includes('email')) {
        setErrors({ email: msg });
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
          <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-100">Add Customer</h2>
          <button onClick={onClose} className="text-surface-400 hover:text-surface-700 dark:hover:text-surface-200 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="label">Full Name *</label>
            <input id="customer-name" className="input" value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder="Jane Doe" />
            {errors.full_name && <p className="text-xs text-danger-500 mt-1">{errors.full_name}</p>}
          </div>
          <div>
            <label className="label">Email *</label>
            <input id="customer-email" type="email" className="input" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="jane@example.com" />
            {errors.email && <p className="text-xs text-danger-500 mt-1">{errors.email}</p>}
          </div>
          <div>
            <label className="label">Phone (optional)</label>
            <input id="customer-phone" type="tel" className="input" value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+1 555 000 0000" />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary" disabled={loading}>Cancel</button>
            <button id="customer-submit-btn" type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Creating…' : 'Create Customer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ---- Customers Page ----
export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const fetchDashboard = useAppStore((state) => state.fetchDashboard);

  const load = async () => {
    setLoading(true);
    try {
      const res = await getCustomers();
      setCustomers(res.data);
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
      await deleteCustomer(deleteTarget.id);
      toast.success(`"${deleteTarget.full_name}" deleted`);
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
      key: 'full_name', header: 'Name', sortable: true,
      render: (r) => <span className="font-medium text-surface-900 dark:text-surface-100">{r.full_name}</span>,
    },
    {
      key: 'email', header: 'Email', sortable: true,
      render: (r) => <a href={`mailto:${r.email}`} className="text-primary-600 dark:text-primary-400 hover:underline">{r.email}</a>,
    },
    {
      key: 'phone', header: 'Phone',
      render: (r) => r.phone || <span className="text-surface-400 dark:text-surface-600 text-xs">—</span>,
    },
    {
      key: 'created_at', header: 'Joined',
      render: (r) => new Date(r.created_at).toLocaleDateString(),
    },
    {
      key: 'actions', header: 'Actions',
      render: (r) => (
        <button
          id={`delete-customer-${r.id}`}
          onClick={() => setDeleteTarget(r)}
          className="btn-danger btn-sm"
        >
          <Trash2 className="w-3 h-3" /> Delete
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">Customers</h1>
        <p className="text-surface-500 dark:text-surface-400 text-sm mt-1">View and manage your customer records</p>
      </div>

      <DataTable
        columns={columns}
        data={customers}
        isLoading={loading}
        onAdd={() => setShowModal(true)}
        addLabel="Add Customer"
        searchPlaceholder="Search customers…"
        emptyMessage="No customers yet. Add your first customer!"
      />

      {showModal && (
        <CustomerModal onClose={() => setShowModal(false)} onSaved={handleSaved} />
      )}

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        isLoading={deleteLoading}
        title={`Delete "${deleteTarget?.full_name}"?`}
        description="This will permanently remove the customer. Orders they have placed will remain in the system."
      />
    </div>
  );
}
