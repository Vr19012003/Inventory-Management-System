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
    <div className="modal-overlay fixed inset-0 bg-on-background/40 backdrop-blur-sm z-40" onClick={onClose}>
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-surface-container-lowest shadow-2xl z-50 flex flex-col transition-transform" onClick={(e) => e.stopPropagation()}>
        <div className="px-8 py-6 border-b border-outline-variant/20 flex justify-between items-center bg-surface-container-lowest">
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Add New Customer</h2>
          <button onClick={onClose} className="p-2 hover:bg-surface-container rounded-full transition-colors text-on-surface-variant">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-8 py-8 space-y-6">
          <div className="space-y-2">
            <label className="block font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Full Name</label>
            <input id="customer-name" className="w-full rounded-xl border border-outline-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 px-4 py-3 text-body-md transition-all outline-none" value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder="e.g. Jonathan Smith" />
            {errors.full_name && <p className="text-xs text-error mt-1">{errors.full_name}</p>}
          </div>
          <div className="space-y-2">
            <label className="block font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Email Address</label>
            <input id="customer-email" type="email" className="w-full rounded-xl border border-outline-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 px-4 py-3 text-body-md transition-all outline-none" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="jonathan@company.com" />
            {errors.email && <p className="text-xs text-error mt-1">{errors.email}</p>}
          </div>
          <div className="space-y-2">
            <label className="block font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Phone Number</label>
            <input id="customer-phone" type="tel" className="w-full rounded-xl border border-outline-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 px-4 py-3 text-body-md transition-all outline-none" value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+1 (555) 000-0000" />
          </div>
          
          <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant/30 flex items-start gap-4 mt-8">
            <span className="material-symbols-outlined text-primary">info</span>
            <p className="text-body-sm font-body-sm text-on-surface-variant leading-relaxed">
                Once added, the customer will receive a welcome invitation email to set up their portal access.
            </p>
          </div>
        </form>
        <div className="px-8 py-6 border-t border-outline-variant/20 flex gap-4 bg-surface-container-lowest">
          <button type="button" onClick={onClose} className="flex-1 px-6 py-3 border border-outline-variant rounded-xl font-body-md text-body-md text-on-surface-variant hover:bg-surface-container transition-all" disabled={loading}>Cancel</button>
          <button id="customer-submit-btn" onClick={handleSubmit} type="button" className="flex-1 px-6 py-3 bg-primary text-on-primary rounded-xl font-body-md text-body-md shadow-md hover:brightness-110 active:scale-95 transition-all" disabled={loading}>
            {loading ? 'Saving…' : 'Save Customer'}
          </button>
        </div>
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
      key: 'full_name', header: 'Full Name', sortable: true,
      render: (r) => {
        const initials = r.full_name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        return (
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary-fixed text-primary flex items-center justify-center font-bold text-label-md flex-shrink-0">
              {initials}
            </div>
            <span className="font-body-md text-body-md text-on-surface font-semibold">{r.full_name}</span>
          </div>
        );
      },
    },
    {
      key: 'email', header: 'Email Address', sortable: true,
      render: (r) => <span className="font-body-md text-body-md text-on-surface-variant">{r.email}</span>,
    },
    {
      key: 'phone', header: 'Phone Number',
      render: (r) => <span className="font-body-md text-body-md text-on-surface-variant">{r.phone || '—'}</span>,
    },
    {
      key: 'is_active', header: 'Status',
      render: (r) => (
        r.is_active ? 
          <span className="px-2.5 py-0.5 rounded-full bg-secondary-container/20 text-on-secondary-container text-label-md font-semibold">Active</span> :
          <span className="px-2.5 py-0.5 rounded-full bg-outline-variant/20 text-on-surface-variant text-label-md font-semibold">Inactive</span>
      )
    },
    {
      key: 'actions', header: '',
      render: (r) => (
        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            id={`delete-customer-${r.id}`}
            onClick={() => setDeleteTarget(r)}
            className="p-2 hover:bg-error-container/20 rounded-lg text-error"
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
      <div className="flex justify-between items-end mb-stack-lg">
        <div>
          <h3 className="text-on-surface font-headline-lg text-headline-lg">Customer Directory</h3>
          <p className="text-on-surface-variant font-body-md text-body-md">Manage your clients and their contact information.</p>
        </div>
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
