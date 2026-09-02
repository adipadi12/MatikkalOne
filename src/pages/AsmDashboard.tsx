import React, { useState } from 'react';
import {
  Users,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Send,
  TrendingUp,
  Receipt,
  Award,
  Calendar,
  MapPin,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import MetricCard from '../components/common/MetricCard';
import StatusBadge from '../components/common/StatusBadge';
import DprReviewModal from '../components/dpr/DprReviewModal';
import { formatCurrency, formatCurrencyCompact, formatDate } from '../utils/formatters';
import type { Dpr } from '../types/sfa';

interface AsmDashboardProps {
  onNavigate?: (page: string) => void;
}

const AsmDashboard: React.FC<AsmDashboardProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { employees, dprs, attendance, expenses } = useApp();

  const [selectedDpr, setSelectedDpr] = useState<Dpr | null>(null);

  const pendingDprs = dprs.filter((d) => d.status === 'submitted');
  const pendingExpenses = expenses.filter((e) => e.status === 'submitted');
  const activeFieldRepCount = attendance.filter((a) => a.status === 'present').length;

  const territoryTarget = 4500000;
  const territoryAchieved = 4120000;
  const territoryAchievementPct = ((territoryAchieved / territoryTarget) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      {/* ASM Banner */}
      <div className="bg-gradient-to-br from-matikkal-primary via-slate-800 to-matikkal-secondary text-white p-6 rounded-2xl shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 bg-matikkal-gold/20 text-matikkal-gold rounded-full text-xs font-bold border border-matikkal-gold/30">
              AREA SALES MANAGER (ASM)
            </span>
            <span className="text-xs text-emerald-200">Territory: {user?.territory || 'Central Kerala Area'}</span>
          </div>
          <h2 className="text-2xl font-bold">Welcome, {user?.name}! 📊</h2>
          <p className="text-xs text-emerald-100 mt-0.5">
            Field Force Supervision, DPR Review Desk & Tier-1 Expense Authorizations
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate?.('dpr')}
            className="px-4 py-2 bg-matikkal-gold hover:bg-amber-400 text-slate-900 text-xs font-bold rounded-lg shadow transition-all"
          >
            Review DPR Queue ({pendingDprs.length})
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Area Target Achieved"
          value={`${territoryAchievementPct}%`}
          subtitle={`${formatCurrencyCompact(territoryAchieved)} / ${formatCurrencyCompact(territoryTarget)}`}
          icon={TrendingUp}
          color="primary"
          trend={{ value: 9.4, direction: 'up', label: 'vs last month' }}
        />
        <MetricCard
          title="Pending DPR Approvals"
          value={pendingDprs.length}
          subtitle="Submitted today"
          icon={Send}
          color={pendingDprs.length > 0 ? 'warning' : 'success'}
        />
        <MetricCard
          title="Pending Expense Tier-1"
          value={pendingExpenses.length}
          subtitle="Field claims awaiting review"
          icon={Receipt}
          color={pendingExpenses.length > 0 ? 'warning' : 'success'}
        />
        <MetricCard
          title="Field Attendance"
          value={`${activeFieldRepCount} Active`}
          subtitle="Checked-in with GPS/Selfie"
          icon={Users}
          color="info"
        />
      </div>

      {/* Pending DPR Approval Queue & Field Rep Status */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Pending DPRs */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-matikkal-primary" />
              <h3 className="font-bold text-slate-900 text-base">Pending DPR Review Desk</h3>
            </div>
            <span className="text-xs font-bold text-slate-500">{pendingDprs.length} Pending</span>
          </div>

          {pendingDprs.length === 0 ? (
            <div className="p-8 text-center text-slate-400 border border-dashed border-slate-200 rounded-xl">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
              <p className="text-xs font-semibold text-slate-600">All submitted DPRs are reviewed and approved!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {pendingDprs.map((dpr) => (
                <div
                  key={dpr.id}
                  className="p-4 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 flex items-center justify-between transition-all"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-slate-900 text-sm">{dpr.employeeName}</p>
                      <span className="text-xs text-slate-400">({dpr.territory})</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {dpr.doctorsVisited.length} Doctors • {dpr.chemistsVisited.length} Chemists • Orders: {formatCurrency(dpr.totalSalesAmount)}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedDpr(dpr)}
                    className="px-3 py-1.5 bg-matikkal-primary hover:bg-matikkal-secondary text-white text-xs font-bold rounded-lg shadow-sm"
                  >
                    Review & Sign-off
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Territory MR Performance */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-base">MR Team Roster</h3>
            <button
              onClick={() => onNavigate?.('hr')}
              className="text-xs text-matikkal-primary font-bold hover:underline"
            >
              View All
            </button>
          </div>

          <div className="space-y-3">
            {employees.slice(0, 4).map((emp) => (
              <div
                key={emp.id}
                className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs"
              >
                <div>
                  <p className="font-bold text-slate-900">{emp.name}</p>
                  <p className="text-slate-500">{emp.territory} • {emp.designation}</p>
                </div>

                <div className="text-right">
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full font-bold">
                    Active
                  </span>
                  <p className="text-[10px] text-slate-400 mt-1 font-mono">ID: {emp.employeeId}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* DPR Review Modal */}
      {selectedDpr && (
        <DprReviewModal
          isOpen={!!selectedDpr}
          onClose={() => setSelectedDpr(null)}
          dpr={selectedDpr}
          reviewerName={user?.name || 'Suresh Menon'}
        />
      )}
    </div>
  );
};

export default AsmDashboard;
