import React, { useState } from 'react';
import { LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const quickLogins = [
    { name: 'Rajesh Kumar', role: 'Admin / Owner', email: 'rajesh.kumar@matikkal.com', color: 'from-emerald-600 to-matikkal-primary' },
    { name: 'Arun Nair', role: 'Medical Representative', email: 'arun.nair@matikkal.com', color: 'from-blue-600 to-blue-700' },
    { name: 'Suresh Menon', role: 'Area Sales Manager', email: 'suresh.menon@matikkal.com', color: 'from-indigo-600 to-indigo-700' },
    { name: 'Vineeth Thomas', role: 'Regional Sales Manager', email: 'vineeth.thomas@matikkal.com', color: 'from-purple-600 to-purple-700' },
    { name: 'Malabar Distributors', role: 'Stockist Portal', email: 'malabar@distributors.com', color: 'from-amber-600 to-amber-700' },
    { name: 'Lakshmi Menon', role: 'HR / Accounts', email: 'lakshmi.m@matikkal.com', color: 'from-rose-600 to-rose-700' }
  ];

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const success = await login(username, 'demo');
    if (!success) {
      alert('Login failed. Try: arun.nair@matikkal.com');
    }
    setIsLoading(false);
  };

  const handleQuickLogin = async (email: string) => {
    setIsLoading(true);
    await login(email, 'demo');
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
          <div className="p-10">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Welcome Back</h2>
              <p className="text-sm text-slate-500">Sign in to access your dashboard</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 mb-6">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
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
                  placeholder="••••••••"
                  defaultValue="demo"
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

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-3 bg-white text-slate-500 font-medium">
                  Or quick login as
                </span>
              </div>
            </div>

            {/* Quick Login Buttons */}
            <div className="space-y-2">
              {quickLogins.map((ql) => (
                <button
                  key={ql.email}
                  onClick={() => handleQuickLogin(ql.email)}
                  className="w-full flex items-center justify-between px-4 py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors text-left"
                >
                  <div>
                    <p className="font-semibold text-sm text-slate-900">{ql.name}</p>
                    <p className="text-xs text-slate-500">{ql.role}</p>
                  </div>
                  <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${ql.color}`}></div>
                </button>
              ))}
            </div>

            <p className="text-xs text-slate-400 text-center mt-6">
              Demo Mode • All roles available for instant testing
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
