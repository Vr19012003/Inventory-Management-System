import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Package, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { login as loginApi } from '../api/authApi';
import useAppStore from '../store/appStore';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const navigate = useNavigate();
  const login = useAppStore((state) => state.login);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await loginApi({ email: email.trim(), password });
      login(res.data.access_token, res.data.user);
      toast.success('Welcome back!');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen items-center justify-center p-gutter bg-background relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-[100px]"></div>
      </div>

      {/* Brand Header */}
      <header className="flex flex-col items-center mb-stack-lg z-10 animate-fade-in">
        <Link to="/" className="flex items-center gap-stack-sm mb-stack-sm hover:opacity-80 transition-opacity">
          <span className="material-symbols-outlined text-primary text-[40px]">inventory_2</span>
          <h1 className="font-headline-lg text-headline-lg font-bold text-primary">StockFlow</h1>
        </Link>
      </header>

      {/* Login Card */}
      <main className="w-full max-w-[400px] bg-surface-container-lowest rounded-xl p-stack-lg shadow-[0_1px_3px_rgba(0,0,0,0.05)] border border-outline-variant/30 z-10 animate-fade-in">
        <div className="text-center mb-stack-lg">
          <h2 className="font-display-sm text-display-sm text-on-surface mb-base tracking-tight">Welcome back</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">Log in to your account</p>
        </div>

        <form className="space-y-stack-md" onSubmit={handleSubmit}>
          {error && (
            <div className="p-3 rounded-lg bg-error-container/20 border border-error/20 text-error text-sm text-center">
              {error}
            </div>
          )}

          {/* Email Address */}
          <div className="space-y-base">
            <label className="font-label-md text-label-md text-on-surface-variant block" htmlFor="email">Email Address</label>
            <div className="relative group">
              <input 
                id="email" 
                name="email" 
                type="email" 
                required 
                placeholder="name@company.com" 
                className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-stack-md py-3 font-body-md text-on-surface focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all duration-200"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-base">
            <div className="flex justify-between items-center">
              <label className="font-label-md text-label-md text-on-surface-variant block" htmlFor="password">Password</label>
              <a href="#" className="font-label-md text-label-md text-primary hover:underline transition-all">Forgot password?</a>
            </div>
            <div className="relative">
              <input 
                id="password" 
                name="password" 
                type="password" 
                required 
                placeholder="••••••••" 
                className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-stack-md py-3 font-body-md text-on-surface focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all duration-200"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {/* CTA */}
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-primary text-on-primary font-headline-md text-headline-md py-stack-md rounded-lg shadow-sm hover:bg-primary-container active:scale-[0.98] transition-all duration-200 mt-stack-md flex items-center justify-center gap-stack-sm"
          >
            {loading ? 'Authenticating...' : 'Log In'}
            {!loading && <span className="material-symbols-outlined text-[20px]">login</span>}
          </button>
        </form>

        {/* Alternative Auth */}
        <div className="mt-stack-lg">
          <div className="relative flex items-center mb-stack-lg">
            <div className="flex-grow border-t border-outline-variant/50"></div>
            <span className="flex-shrink mx-4 font-label-md text-label-md text-on-surface-variant bg-surface-container-lowest px-2 uppercase tracking-wider">Or continue with</span>
            <div className="flex-grow border-t border-outline-variant/50"></div>
          </div>
          <div className="grid grid-cols-2 gap-stack-sm">
            <button className="flex items-center justify-center gap-base border border-outline-variant rounded-lg py-2 hover:bg-surface-container transition-colors duration-200 active:scale-95">
              <svg className="w-4 h-4" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path></svg>
              <span className="font-label-md text-label-md text-on-surface">Google</span>
            </button>
            <button className="flex items-center justify-center gap-base border border-outline-variant rounded-lg py-2 hover:bg-surface-container transition-colors duration-200 active:scale-95">
              <span className="material-symbols-outlined text-[18px]">terminal</span>
              <span className="font-label-md text-label-md text-on-surface">SSO</span>
            </button>
          </div>
        </div>
      </main>

      {/* Bottom Link */}
      <footer className="mt-stack-lg z-10 animate-fade-in">
        <p className="font-body-md text-body-md text-on-surface-variant">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary font-semibold hover:underline">Sign up</Link>
        </p>
      </footer>
    </div>
  );
}
