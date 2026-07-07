import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useJobStore } from '../store/jobStore';
import { Briefcase, ArrowLeft, Mail, Shield, Sparkles, AlertCircle, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { UserRole } from '../types';

export default function Login() {
  const navigate = useNavigate();
  const { login, loading, error: authError } = useAuthStore();
  const loadSavedJobsForUser = useJobStore((state) => state.loadSavedJobsForUser);

  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('seeker');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Forgot password mock
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');
  const [showForgotModal, setShowForgotModal] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email) {
      setError('Please provide your email address.');
      return;
    }

    try {
      const user = await login(email, role);
      
      // Load user bookmarks after login
      if (user.role === 'seeker') {
        loadSavedJobsForUser(user.id);
        navigate('/dashboard');
      } else if (user.role === 'employer') {
        navigate('/employer/dashboard');
      } else if (user.role === 'admin') {
        navigate('/admin/dashboard');
      }
    } catch (err: any) {
      setError(authError || 'Login failed. Please double-check your credentials and selected role.');
    }
  };

  const handleQuickLogin = (quickEmail: string, quickRole: UserRole) => {
    setEmail(quickEmail);
    setRole(quickRole);
  };

  const handleForgotPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (!forgotPasswordEmail) return;

    try {
      await useAuthStore.getState().forgotPassword(forgotPasswordEmail);
      setSuccess('A temporary password reset link has been dispatched to your inbox (simulation).');
      setTimeout(() => setShowForgotModal(false), 3000);
    } catch (err) {
      setError('Email address not recognized in our system.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-gray-950 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden" id="login-page">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-indigo-200 dark:bg-indigo-950/20 rounded-full filter blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-200 dark:bg-purple-950/20 rounded-full filter blur-3xl opacity-30 translate-x-1/2 translate-y-1/2" />

      {/* Back button */}
      <div className="absolute top-6 left-6">
        <Link to="/" className="flex items-center space-x-1.5 text-sm font-semibold text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors">
          <ArrowLeft className="h-4 w-4" />
          <span>Home</span>
        </Link>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center">
        <Link to="/" className="inline-flex items-center space-x-2 font-display text-2xl font-bold text-indigo-600 dark:text-indigo-400">
          <div className="p-2 bg-indigo-50 dark:bg-indigo-950/50 rounded-xl">
            <Briefcase className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
          </div>
          <span className="tracking-tight text-gray-900 dark:text-white">CareerHub</span>
        </Link>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white font-display tracking-tight">
          Sign In to Your Hub
        </h2>
        <p className="mt-2 text-center text-sm text-gray-500 dark:text-gray-400">
          Or{' '}
          <Link to="/register" className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
            register a brand new account
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white dark:bg-gray-900 py-8 px-4 shadow-xl border border-gray-100 dark:border-gray-800 rounded-3xl sm:px-10 space-y-6">
          {error && (
            <div className="flex items-start space-x-2 p-3 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 text-rose-700 dark:text-rose-400 text-xs rounded-xl" id="login-error-alert">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="flex items-start space-x-2 p-3 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 text-emerald-700 dark:text-emerald-400 text-xs rounded-xl">
              <CheckCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{success}</span>
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Role Select tab strip */}
            <div>
              <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Select Your Portal Role</label>
              <div className="grid grid-cols-3 gap-2 bg-gray-50 dark:bg-gray-800 p-1 rounded-xl">
                {(['seeker', 'employer', 'admin'] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`py-2 text-xs font-bold capitalize rounded-lg transition-all ${
                      role === r
                        ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm'
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Email Address
              </label>
              <div className="mt-1 relative">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="appearance-none block w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
              </div>
            </div>

            {/* Simulated Password */}
            <div>
              <label htmlFor="password-mock" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Password (Mock Mode)
              </label>
              <div className="mt-1">
                <input
                  id="password-mock"
                  type="password"
                  placeholder="••••••••"
                  defaultValue="password"
                  disabled
                  className="appearance-none block w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-100 dark:bg-gray-800/50 text-gray-400 dark:text-gray-500 text-sm cursor-not-allowed"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">Password checks are bypassed for testing.</span>
              <button
                type="button"
                onClick={() => setShowForgotModal(true)}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-md text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all disabled:opacity-50"
                id="login-submit-button"
              >
                {loading ? 'Authenticating...' : 'Sign In'}
              </button>
            </div>
          </form>

          {/* Quick login assistant */}
          <div className="border-t border-gray-50 dark:border-gray-800 pt-4 text-center">
            <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest block mb-3">Quick Login Assistance</span>
            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={() => handleQuickLogin('seeker@example.com', 'seeker')}
                className="flex items-center justify-between px-3 py-2 text-xs bg-gray-50 hover:bg-indigo-50/50 dark:bg-gray-800/50 dark:hover:bg-indigo-950/20 text-gray-600 dark:text-gray-300 rounded-xl transition-all"
              >
                <span className="flex items-center space-x-1.5 font-medium">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
                  <span>John (Job Seeker)</span>
                </span>
                <span className="text-indigo-600 dark:text-indigo-400 font-bold">seeker@example.com</span>
              </button>

              <button
                onClick={() => handleQuickLogin('employer@example.com', 'employer')}
                className="flex items-center justify-between px-3 py-2 text-xs bg-gray-50 hover:bg-indigo-50/50 dark:bg-gray-800/50 dark:hover:bg-indigo-950/20 text-gray-600 dark:text-gray-300 rounded-xl transition-all"
              >
                <span className="flex items-center space-x-1.5 font-medium">
                  <Briefcase className="h-3.5 w-3.5 text-indigo-500" />
                  <span>Jane at Stripe (Employer)</span>
                </span>
                <span className="text-indigo-600 dark:text-indigo-400 font-bold">employer@example.com</span>
              </button>

              <button
                onClick={() => handleQuickLogin('admin@example.com', 'admin')}
                className="flex items-center justify-between px-3 py-2 text-xs bg-gray-50 hover:bg-indigo-50/50 dark:bg-gray-800/50 dark:hover:bg-indigo-950/20 text-gray-600 dark:text-gray-300 rounded-xl transition-all"
              >
                <span className="flex items-center space-x-1.5 font-medium">
                  <Shield className="h-3.5 w-3.5 text-indigo-500" />
                  <span>Alex (System Admin)</span>
                </span>
                <span className="text-indigo-600 dark:text-indigo-400 font-bold">admin@example.com</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Forgot password modal */}
      {showForgotModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 rounded-2xl shadow-xl max-w-sm w-full space-y-4">
            <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">Recover Password</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Input your email. The platform will look up user credentials and trigger a reset link.
            </p>
            <form onSubmit={handleForgotPasswordSubmit} className="space-y-3">
              <input
                type="email"
                placeholder="name@example.com"
                value={forgotPasswordEmail}
                onChange={(e) => setForgotPasswordEmail(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-xl text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
              <div className="flex space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForgotModal(false)}
                  className="flex-1 py-2 text-sm text-gray-500 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 text-sm text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl font-semibold"
                >
                  Send Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
