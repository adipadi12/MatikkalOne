import React, { useState } from 'react';
import {
  Users,
  Calendar,
  Clock,
  IndianRupee,
  CheckCircle2,
  XCircle,
  FileText,
  Receipt,
  Award,
  DollarSign
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import MetricCard from '../components/common/MetricCard';
import StatusBadge from '../components/common/StatusBadge';
import { formatCurrency, formatDate } from '../utils/formatters';

interface HrAccountsDashboardProps {
  onNavigate?: (page: string) => void;
}

const HrAccountsDashboard: React.FC<HrAccountsDashboardProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { employees, attendance, leaveRequests, expenses, updateLeaveStatus } = useApp();

  const [selectedLeaveId, setSelectedLeaveId] = useState<string | null>(null);

  const pendingLeaves = leaveRequests.filter((l) => l.status === 'pending');
  const pendingExpenseSettlements = expenses.filter((e) => e.status === 'manager_approved');
  const presentCount = attendance.filter((a) => a.status === 'present').length;
  const attendanceRate = ((presentCount / employees.length) * 100).toFixed(0);

  const totalPayrollIncentives = 145200;

  return (
    <div className="space-y-6">
      {/* HR Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-matikkal-primary text-white p-6 rounded-2xl shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 bg-matikkal-gold/20 text-matikkal-gold rounded-full text-xs font-bold border border-matikkal-gold/30">
              HR & ACCOUNTS OPERATIONS
            </span>
            <span className="text-xs text-emerald-200">Payroll, Compliance & Claims</span>
          </div>
          <h2 className="text-2xl font-bold">Welcome, {user?.name}! 📑</h2>
          <p className="text-xs text-emerald-100 mt-0.5">
            Attendance Verification, Leave Approvals, Expense Payouts & Incentive Disbursement
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate?.('expenses')}
            className="px-4 py-2 bg-matikkal-gold hover:bg-amber-400 text-slate-900 text-xs font-bold rounded-lg shadow transition-all"
          >
            Expense Settlement Matrix
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Active Workforce"
          value={employees.length}
          subtitle={`${presentCount} present today (${attendanceRate}%)`}
          icon={Users}
          color="primary"
        />
        <MetricCard
          title="Pending Leave Requests"
          value={pendingLeaves.length}
          subtitle="Awaiting HR sign-off"
          icon={Calendar}
          color={pendingLeaves.length > 0 ? 'warning' : 'success'}
        />
        <MetricCard
          title="Claims Ready for Payout"
          value={pendingExpenseSettlements.length}
          subtitle="Manager-approved claims"
          icon={Receipt}
          color={pendingExpenseSettlements.length > 0 ? 'danger' : 'success'}
        />
        <MetricCard
          title="Monthly Incentive Accrued"
          value={formatCurrency(totalPayrollIncentives)}
          subtitle="September 2026 payroll pool"
          icon={Award}
          color="success"
        />
      </div>

      {/* Pending Leave Requests & Settlement Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Pending Leave Approvals */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-base">Leave Applications Queue</h3>
            <span className="text-xs text-slate-500">{pendingLeaves.length} Pending</span>
          </div>

          {pendingLeaves.length === 0 ? (
            <div className="p-8 text-center text-slate-400 border border-dashed border-slate-200 rounded-xl">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
              <p className="text-xs font-semibold text-slate-600">All employee leave applications are processed!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {pendingLeaves.map((req) => (
                <div
                  key={req.id}
                  className="p-4 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 flex items-center justify-between transition-all"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-slate-900 text-sm">{req.employeeName}</p>
                      <span className="px-2 py-0.2 bg-blue-100 text-blue-800 rounded text-[10px] font-bold capitalize">
                        {req.leaveType} Leave
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {formatDate(req.fromDate)} to {formatDate(req.toDate)} ({req.days} days)
                    </p>
                    <p className="text-xs text-slate-600 italic mt-1">"{req.reason}"</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateLeaveStatus(req.id, 'rejected', user?.name, 'Business requirements')}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg border border-red-200 text-xs font-semibold"
                      title="Reject"
                    >
                      <XCircle className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => updateLeaveStatus(req.id, 'approved', user?.name)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-sm flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Approve
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick HR Links */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-900 text-base">HR & Payroll Actions</h3>

          <div className="space-y-2.5">
            <button
              onClick={() => onNavigate?.('hr')}
              className="w-full p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 text-left transition-all flex items-center justify-between text-xs"
            >
              <div>
                <p className="font-bold text-slate-900">Employee Directory & Profiles</p>
                <p className="text-slate-500">Manage {employees.length} team members and credentials</p>
              </div>
              <Users className="w-4 h-4 text-slate-400" />
            </button>

            <button
              onClick={() => onNavigate?.('attendance')}
              className="w-full p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 text-left transition-all flex items-center justify-between text-xs"
            >
              <div>
                <p className="font-bold text-slate-900">Attendance & GPS Logs</p>
                <p className="text-slate-500">Review field punch selfies & working hours</p>
              </div>
              <Clock className="w-4 h-4 text-slate-400" />
            </button>

            <button
              onClick={() => onNavigate?.('targets')}
              className="w-full p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 text-left transition-all flex items-center justify-between text-xs"
            >
              <div>
                <p className="font-bold text-slate-900">Incentive Calculation Engine</p>
                <p className="text-slate-500">Tiered achievement calculation & payouts</p>
              </div>
              <Award className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HrAccountsDashboard;
