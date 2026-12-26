import React, { useState } from 'react';
import { LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const success = await login(email, password);
    if (!success) {
      setError('Invalid email or password. Please try again.');
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-matikkal-primary via-matikkal-secondary to-matikkal-accent flex items-center justify-center p-4">
      <div className="max-w-5xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Panel - Branding */}
          <div className="bg-gradient-to-br from-matikkal-primary to-matikkal-secondary p-10 text-white flex flex-col justify-center">
            <div className="mb-8">
              <img src="/matikkal-logo.svg" alt="Matikkal Logo" className="w-20 h-20 mb-4" />
              <h1 className="text-4xl font-bold mb-2">Matikkal One</h1>
              <p className="text-lg text-emerald-100 font-medium">
                Sales Force Automation & HR Platform
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-matikkal-gold rounded-full"></div>
                <span>Complete SFA with Doctor & Chemist CRM</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-matikkal-gold rounded-full"></div>
                <span>GPS-Verified Attendance & Field Tracking</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-matikkal-gold rounded-full"></div>
                <span>Daily Performance Report (DPR) Management</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-matikkal-gold rounded-full"></div>
                <span>Target & Incentive Engine with Leaderboard</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-matikkal-gold rounded-full"></div>
                <span>Business Intelligence & Analytics Dashboard</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/20">
              <p className="text-xs text-emerald-100">
                Matikkal Ayurveda Pharmaceuticals Pvt Ltd
                <br />
                Excellence in Ayurvedic Healthcare • Kerala, India
              </p>
            </div>
          </div>

          {/* Right Panel - Login Form */}
          <div className="p-10 flex flex-col justify-center">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Welcome Back</h2>
              <p className="text-sm text-slate-500">Sign in to access your dashboard</p>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@matikkal.com"
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-matikkal-primary text-white rounded-lg hover:bg-matikkal-secondary transition-colors font-semibold text-sm shadow-sm disabled:opacity-50"
              >
                <LogIn className="w-4 h-4" />
                <span>{isLoading ? 'Signing In...' : 'Sign In'}</span>
              </button>
            </form>

            <p className="text-xs text-slate-400 text-center mt-8">
              Matikkal One v1.0 • Contact IT support if you need access
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
