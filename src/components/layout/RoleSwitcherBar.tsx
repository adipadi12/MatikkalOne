import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { users } from '../../data/mockData';

const RoleSwitcherBar: React.FC = () => {
  const { user, switchRole } = useAuth();

  const roles = [
    { role: 'admin', label: 'Admin / Owner', color: 'bg-emerald-600', uId: 'U001' },
    { role: 'mr', label: 'Sales Rep (MR)', color: 'bg-blue-600', uId: 'U002' },
    { role: 'asm', label: 'Area Mgr (ASM)', color: 'bg-indigo-600', uId: 'U004' },
    { role: 'rsm', label: 'Regional Mgr (RSM)', color: 'bg-purple-600', uId: 'U005' },
    { role: 'stockist', label: 'Stockist Portal', color: 'bg-amber-600', uId: 'U006' },
    { role: 'hr', label: 'HR / Accounts', color: 'bg-rose-600', uId: 'U007' }
  ];

  return (
    <div className="bg-slate-900 text-white px-4 py-2 text-xs flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 shadow-inner">
      <div className="flex items-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="font-semibold text-slate-300">Live Role Simulator:</span>
        <span className="bg-slate-800 px-2.5 py-0.5 rounded border border-slate-700 text-amber-300 font-mono">
          {user?.name} ({user?.role.toUpperCase()})
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-slate-400 hidden sm:inline">Switch Persona:</span>
        {roles.map((r) => {
          const isActive = user?.role === r.role;
          return (
            <button
              key={r.role}
              onClick={() => switchRole(r.uId)}
              className={`px-2.5 py-1 rounded transition-all font-medium text-[11px] ${
                isActive
                  ? `${r.color} text-white shadow-sm ring-2 ring-white/50 font-bold`
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {r.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default RoleSwitcherBar;
