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
    <div className="flex items-center justify-center min-h-screen p-gutter relative overflow-hidden bg-background">
      {/* Atmospheric Background Element */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary-container rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-secondary-container rounded-full blur-[120px]"></div>
      </div>

      {/* Main Content Canvas */}
      <main className="w-full max-w-[440px] z-10 flex flex-col items-center animate-fade-in">
        {/* Brand Identity / Logo Header */}
        <header className="flex flex-col items-center mb-stack-lg">
          <Link to="/" className="flex items-center gap-base mb-stack-sm hover:opacity-80 transition-opacity">
            <span className="material-symbols-outlined text-[40px] text-primary">inventory_2</span>
            <span className="font-headline-lg text-headline-lg font-bold text-primary tracking-tight">StockFlow</span>
          </Link>
          <h1 className="font-display-sm text-display-sm text-on-surface text-center">Create an account</h1>
          <p className="font-body-md text-body-md text-on-surface-variant mt-base text-center">Join your warehouse team on StockFlow</p>
        </header>

        {/* Signup Form Container */}
        <div className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-stack-lg shadow-[0_1px_3px_rgba(0,0,0,0.05),0_10px_15px_-3px_rgba(0,0,0,0.05)]">
          <form className="flex flex-col gap-stack-md" onSubmit={handleSubmit}>
            {error && (
              <div className="p-3 rounded-lg bg-error-container/20 border border-error/20 text-error text-sm text-center">
                {error}
              </div>
            )}

            {/* Full Name Field */}
            <div className="flex flex-col gap-base">
              <label className="font-label-md text-label-md text-on-surface-variant px-base" htmlFor="name">Full Name</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-stack-sm top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">person</span>
                <input 
                  id="name" 
                  type="text" 
                  required 
                  placeholder="John Doe" 
                  className="w-full h-12 pl-10 pr-stack-sm rounded-lg border border-outline-variant bg-surface-bright focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-body-md text-body-md text-on-surface"
                  value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                />
              </div>
            </div>

            {/* Work Email Field */}
            <div className="flex flex-col gap-base">
              <label className="font-label-md text-label-md text-on-surface-variant px-base" htmlFor="email">Work Email</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-stack-sm top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">mail</span>
                <input 
                  id="email" 
                  type="email" 
                  required 
                  placeholder="name@company.com" 
                  className="w-full h-12 pl-10 pr-stack-sm rounded-lg border border-outline-variant bg-surface-bright focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-body-md text-body-md text-on-surface"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-base">
              <label className="font-label-md text-label-md text-on-surface-variant px-base" htmlFor="password">Password</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-stack-sm top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">lock</span>
                <input 
                  id="password" 
                  type="password" 
                  required 
                  placeholder="••••••••" 
                  className="w-full h-12 pl-10 pr-10 rounded-lg border border-outline-variant bg-surface-bright focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-body-md text-body-md text-on-surface"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
              </div>
            </div>

            {/* Confirm Password Field */}
            <div className="flex flex-col gap-base">
              <label className="font-label-md text-label-md text-on-surface-variant px-base" htmlFor="confirm_password">Confirm Password</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-stack-sm top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">lock_reset</span>
                <input 
                  id="confirm_password" 
                  type="password" 
                  required 
                  placeholder="••••••••" 
                  className="w-full h-12 pl-10 pr-10 rounded-lg border border-outline-variant bg-surface-bright focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-body-md text-body-md text-on-surface"
                  value={form.confirm}
                  onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                />
              </div>
            </div>

            {/* Password strength indicators */}
            {form.password.length > 0 && (
              <div className="space-y-1 mt-2 text-[11px] px-base">
                <div className={`flex items-center gap-1.5 ${isLength ? 'text-secondary dark:text-secondary-fixed' : 'text-surface-500'}`}>
                  <span className="material-symbols-outlined text-[14px]">{isLength ? 'check' : 'close'}</span>
                  <span>At least 8 characters</span>
                </div>
                <div className={`flex items-center gap-1.5 ${hasNumber ? 'text-secondary dark:text-secondary-fixed' : 'text-surface-500'}`}>
                  <span className="material-symbols-outlined text-[14px]">{hasNumber ? 'check' : 'close'}</span>
                  <span>Contains a number</span>
                </div>
                {form.confirm.length > 0 && (
                  <div className={`flex items-center gap-1.5 ${passwordsMatch ? 'text-secondary dark:text-secondary-fixed' : 'text-surface-500'}`}>
                    <span className="material-symbols-outlined text-[14px]">{passwordsMatch ? 'check' : 'close'}</span>
                    <span>Passwords match</span>
                  </div>
                )}
              </div>
            )}

            {/* Terms & Privacy Checkbox */}
            <div className="flex items-start gap-stack-sm py-base px-base">
              <div className="relative flex items-center h-5">
                <input 
                  id="terms" 
                  type="checkbox" 
                  required
                  className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary cursor-pointer transition-all" 
                />
              </div>
              <label htmlFor="terms" className="font-body-sm text-body-sm text-on-surface-variant leading-tight">
                I agree to the <a href="#" className="text-primary hover:underline font-semibold">Terms of Service</a> and <a href="#" className="text-primary hover:underline font-semibold">Privacy Policy</a>.
              </label>
            </div>

            {/* Primary CTA */}
            <button 
              type="submit" 
              disabled={loading || !isLength || !passwordsMatch}
              className="w-full h-12 mt-base flex items-center justify-center bg-primary text-on-primary rounded-lg font-headline-md text-headline-md shadow-lg shadow-primary/20 hover:bg-primary-container active:scale-[0.98] transition-all duration-200"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>

            {/* Social Divider */}
            <div className="relative flex items-center py-stack-md">
              <div className="flex-grow border-t border-outline-variant/30"></div>
              <span className="flex-shrink mx-stack-md text-label-md font-label-md text-outline uppercase tracking-widest">or sign up with</span>
              <div className="flex-grow border-t border-outline-variant/30"></div>
            </div>

            {/* Social Action Buttons */}
            <div className="grid grid-cols-2 gap-stack-sm">
              <button type="button" className="flex items-center justify-center gap-stack-sm h-11 border border-outline-variant bg-surface-container-lowest rounded-lg hover:bg-surface-container transition-colors active:scale-95 duration-100">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBeJp5b6jv_PAZ9hL6n-Ql4bnGTa0Y4y09C9STzmjmGGBEKv6kqkPNptGnU9TtREIbaZEv90_y8ySrN0jaDs9Q9p3QuEyJPCPD2WubAHwayuqYbapleajcSs_zReuZsyXAGWSZw4gR7lFiYCKrDnQl5zIV82a9Pg1gFFr-3-eba2lWr5zbSEQ7hsvEabI120daxbhLEc1tsDV1F3VJhRQIitftAnnlPxXENr1ZJukmdu7bv8LYiWhZ3LXrQQFaZY0P-bg8_l2WGjYP3" alt="Google" className="w-4 h-4"/>
                <span className="font-label-md text-label-md text-on-surface">Google</span>
              </button>
              <button type="button" className="flex items-center justify-center gap-stack-sm h-11 border border-outline-variant bg-surface-container-lowest rounded-lg hover:bg-surface-container transition-colors active:scale-95 duration-100">
                <span className="material-symbols-outlined text-[18px]">terminal</span>
                <span className="font-label-md text-label-md text-on-surface">SSO</span>
              </button>
            </div>
          </form>
        </div>

        {/* Footer Link */}
        <footer className="mt-stack-lg z-10 animate-fade-in">
          <p className="font-body-md text-body-md text-on-surface-variant">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-semibold hover:underline decoration-2 underline-offset-4">Log in</Link>
          </p>
        </footer>

        {/* Security Badge */}
        <div className="mt-stack-lg flex items-center gap-base text-outline opacity-60 z-10 animate-fade-in">
          <span className="material-symbols-outlined text-[16px]">shield</span>
          <span className="font-label-md text-label-md">SSO & Enterprise Grade Encryption</span>
        </div>
      </main>
    </div>
  );
}
