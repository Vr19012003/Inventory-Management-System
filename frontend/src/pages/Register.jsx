import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Package, ArrowRight, Check, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { register as registerApi } from '../api/authApi';
import useAppStore from '../store/appStore';

export default function Register() {
  const [form, setForm] = useState({ full_name: '', email: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const navigate = useNavigate();
  const login = useAppStore((state) => state.login);

  // Simple password strength check
  const isLength = form.password.length >= 8;
  const hasNumber = /\d/.test(form.password);
  const passwordsMatch = form.password && form.password === form.confirm;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.full_name || !form.email || !form.password) {
      setError('Please fill in all fields');
      return;
    }
    if (!isLength) {
      setError('Password must be at least 8 characters');
      return;
    }
    if (!passwordsMatch) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      // The register API returns the exact same format as login (TokenResponse)
      const res = await registerApi({
        full_name: form.full_name.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      
      login(res.data.access_token, res.data.user);
      toast.success('Account created successfully!');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center text-white shadow-lg shadow-primary-600/20">
            <Package className="w-6 h-6" />
          </div>
          <span className="font-bold text-2xl tracking-tight text-surface-900 dark:text-white">EtharaOS</span>
        </Link>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-surface-900 dark:text-white">
          Create your account
        </h2>
        <p className="mt-2 text-center text-sm text-surface-600 dark:text-surface-400">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300">
            Sign in instead
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white dark:bg-surface-900 py-8 px-4 shadow sm:rounded-2xl sm:px-10 border border-surface-200 dark:border-surface-800">
          <form className="space-y-5" onSubmit={handleSubmit}>
            {error && (
              <div className="p-3 rounded-lg bg-danger-50 dark:bg-danger-900/30 border border-danger-200 dark:border-danger-800 text-danger-600 dark:text-danger-400 text-sm">
                {error}
              </div>
            )}
            
            <div>
              <label className="label">Full Name</label>
              <input
                type="text"
                required
                className="input"
                placeholder="Jane Doe"
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              />
            </div>

            <div>
              <label className="label">Email address</label>
              <input
                type="email"
                required
                className="input"
                placeholder="jane@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div>
              <label className="label">Password</label>
              <input
                type="password"
                required
                className="input"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>

            <div>
              <label className="label">Confirm Password</label>
              <input
                type="password"
                required
                className="input"
                placeholder="••••••••"
                value={form.confirm}
                onChange={(e) => setForm({ ...form, confirm: e.target.value })}
              />
            </div>

            {/* Password strength indicators */}
            {form.password.length > 0 && (
              <div className="space-y-1 mt-2 text-xs">
                <div className={`flex items-center gap-1.5 ${isLength ? 'text-green-600 dark:text-green-400' : 'text-surface-500'}`}>
                  {isLength ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                  <span>At least 8 characters</span>
                </div>
                <div className={`flex items-center gap-1.5 ${hasNumber ? 'text-green-600 dark:text-green-400' : 'text-surface-500'}`}>
                  {hasNumber ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                  <span>Contains a number</span>
                </div>
                {form.confirm.length > 0 && (
                  <div className={`flex items-center gap-1.5 ${passwordsMatch ? 'text-green-600 dark:text-green-400' : 'text-surface-500'}`}>
                    {passwordsMatch ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                    <span>Passwords match</span>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !isLength || !passwordsMatch}
              className="btn-primary w-full flex items-center justify-center gap-2 py-2.5 mt-6"
            >
              {loading ? 'Creating account...' : 'Create account'}
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
