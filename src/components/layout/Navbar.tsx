import React, { useState } from 'react';
import { Bell, ChevronDown, Menu, X, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { users } from '../../data/mockData';

interface NavbarProps {
  onMenuToggle: () => void;
  isMobileMenuOpen: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ onMenuToggle, isMobileMenuOpen }) => {
  const { user, logout, switchRole } = useAuth();
  const [showRoleSwitcher, setShowRoleSwitcher] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const roleLabels = {
    admin: 'Admin / Owner',
    mr: 'Medical Representative',
    asm: 'Area Sales Manager',
    rsm: 'Regional Sales Manager',
    stockist: 'Stockist',
    hr: 'HR / Accounts'
  };

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Left: Logo & Menu Toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={onMenuToggle}
              className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div className="flex items-center gap-3">
              <img src="/matikkal-logo.svg" alt="Matikkal Ayurveda" className="w-10 h-10" />
              <div>
                <h1 className="text-lg font-bold text-matikkal-primary">Matikkal One</h1>
                <p className="text-xs text-slate-500 hidden sm:block">Sales Force Automation & HR</p>
              </div>
            </div>
          </div>

          {/* Right: Notifications, Role Switcher, Profile */}
          <div className="flex items-center gap-2">
            {/* Notifications */}
            <button className="relative p-2 hover:bg-slate-100 rounded-lg transition-colors">
              <Bell className="w-5 h-5 text-slate-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* Demo Role Switcher */}
            <div className="relative">
              <button
                onClick={() => setShowRoleSwitcher(!showRoleSwitcher)}
                className="hidden md:flex items-center gap-2 px-3 py-2 bg-matikkal-gold/10 text-matikkal-gold border border-matikkal-gold/30 rounded-lg hover:bg-matikkal-gold/20 transition-colors text-sm font-medium"
              >
                <span>🎭 Switch Role</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {showRoleSwitcher && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowRoleSwitcher(false)}
                  />
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-slate-200 z-50">
                    <div className="p-3 border-b border-slate-200">
                      <p className="text-xs font-semibold text-slate-500 uppercase">Demo Mode - Quick Switch</p>
                    </div>
                    <div className="py-1">
                      {users.map((u) => (
                        <button
                          key={u.id}
                          onClick={() => {
                            switchRole(u.id);
                            setShowRoleSwitcher(false);
                          }}
                          className={`w-full px-4 py-2.5 text-left hover:bg-slate-50 transition-colors ${
                            user?.id === u.id ? 'bg-matikkal-primary/5' : ''
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-2 h-2 rounded-full ${user?.id === u.id ? 'bg-green-500' : 'bg-slate-300'}`} />
                            <div>
                              <p className="font-medium text-sm text-slate-900">{u.name}</p>
                              <p className="text-xs text-slate-500">{roleLabels[u.role]}</p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Profile Menu */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 px-3 py-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-matikkal-primary to-matikkal-accent flex items-center justify-center text-white font-semibold text-sm">
                  {user?.name.charAt(0)}
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium text-slate-900">{user?.name}</p>
                  <p className="text-xs text-slate-500">{user?.role && roleLabels[user.role]}</p>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-600 hidden md:block" />
              </button>

              {showProfileMenu && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowProfileMenu(false)}
                  />
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-slate-200 z-50">
                    <div className="p-3 border-b border-slate-200">
                      <p className="font-medium text-sm text-slate-900">{user?.name}</p>
                      <p className="text-xs text-slate-500">{user?.email}</p>
                      {user?.hq && <p className="text-xs text-matikkal-primary mt-1">HQ: {user.hq}</p>}
                    </div>
                    <div className="py-1">
                      <button
                        onClick={() => {
                          logout();
                          setShowProfileMenu(false);
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-red-50 transition-colors flex items-center gap-2 text-red-600"
                      >
                        <LogOut className="w-4 h-4" />
                        <span className="text-sm font-medium">Logout</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
