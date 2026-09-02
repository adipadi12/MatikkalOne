import React, { useState } from 'react';
import {
  Receipt,
  Plus,
  CheckCircle,
  Clock,
  CheckCircle2,
  XCircle,
  IndianRupee,
  Calendar,
  User,
  MapPin,
  FileText,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import MetricCard from '../components/common/MetricCard';
import StatusBadge from '../components/common/StatusBadge';
import ExportButtons from '../components/common/ExportButtons';
import Modal from '../components/common/Modal';
import ExpenseClaimModal from '../components/expense/ExpenseClaimModal';
import { exportToPdf } from '../utils/exportPdf';
import { exportToExcel } from '../utils/exportExcel';
import { formatCurrency, formatDate } from '../utils/formatters';
import type { ExpenseClaim, ExpenseApprovalStatus } from '../types/expense';

const ExpenseManagementPage: React.FC = () => {
  const { expenses, updateExpenseStatus } = useApp();
  const { user } = useAuth();

  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [selectedClaim, setSelectedClaim] = useState<ExpenseClaim | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [actionRemarks, setActionRemarks] = useState('');
  const [paymentRef, setPaymentRef] = useState('');

  const filteredExpenses = expenses.filter((exp) => {
    if (statusFilter !== 'all' && exp.status !== statusFilter) return false;
    return true;
  });

  const totalClaimed = expenses.reduce((sum, e) => sum + e.totalAmount, 0);
  const totalApproved = expenses
    .filter((e) => ['accounts_approved', 'settled'].includes(e.status))
    .reduce((sum, e) => sum + (e.accountsApprovedAmount || e.managerApprovedAmount || e.totalAmount), 0);
  const pendingManager = expenses.filter((e) => e.status === 'submitted').length;
  const pendingAccounts = expenses.filter((e) => e.status === 'manager_approved').length;

  const handleExportPdf = () => {
    exportToPdf({
      title: 'Field Expense Claims & 3-Tier Settlement Matrix',
      subtitle: 'Matikkal Ayurveda Field Travel & Daily Allowance Ledger',
      filename: 'Matikkal-Expense-Report.pdf',
      headers: ['Claim #', 'Employee', 'Territory', 'Month', 'Total (₹)', 'Status', 'Paid Ref'],
      data: filteredExpenses.map((e) => [
        e.claimNumber,
        e.employeeName,
        e.territory,
        e.month,
        e.totalAmount,
        e.status.toUpperCase(),
        e.paymentReferenceUtr || 'N/A'
      ])
    });
  };

  const handleExportExcel = () => {
    exportToExcel({
      filename: 'Matikkal-Expense-Ledger.xlsx',
      sheetName: 'Expenses',
      data: filteredExpenses.map((e) => ({
        'Claim Number': e.claimNumber,
        'Employee ID': e.employeeId,
        'Employee Name': e.employeeName,
        Designation: e.designation,
        Territory: e.territory,
        Month: e.month,
        'Total Amount (₹)': e.totalAmount,
        'Approved Amount (₹)': e.accountsApprovedAmount || e.managerApprovedAmount || e.totalAmount,
        Status: e.status,
        'Manager Remarks': e.managerRemarks || '',
        'Accounts Remarks': e.accountsRemarks || '',
        'Payment Reference (UTR)': e.paymentReferenceUtr || '',
        'Submission Date': e.createdAt
      }))
    });
  };

  const handleManagerAction = (claimId: string, newStatus: ExpenseApprovalStatus) => {
    updateExpenseStatus(claimId, newStatus, 'manager', user?.name || 'Manager', actionRemarks);
    setSelectedClaim(null);
    setActionRemarks('');
  };

  const handleAccountsAction = (claimId: string, newStatus: ExpenseApprovalStatus) => {
    updateExpenseStatus(claimId, newStatus, 'accounts', user?.name || 'Accounts', actionRemarks, undefined, paymentRef);
    setSelectedClaim(null);
    setActionRemarks('');
    setPaymentRef('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Expense Management & 3-Tier Settlement</h2>
          <p className="text-sm text-slate-500 mt-1">
            Field Travel, DA, Lodging Claims • Employee Submission → Manager Verification → Accounts Payout
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ExportButtons onExportPdf={handleExportPdf} onExportExcel={handleExportExcel} />
          <button
            onClick={() => setIsSubmitModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-matikkal-primary text-white rounded-lg hover:bg-matikkal-secondary transition-colors text-sm font-semibold shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Submit New Claim</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Claims Submitted"
          value={formatCurrency(totalClaimed)}
          subtitle={`${expenses.length} claims filed`}
          icon={Receipt}
          color="primary"
        />
        <MetricCard
          title="Settled & Disbursed"
          value={formatCurrency(totalApproved)}
          subtitle="Processed to bank"
          icon={CheckCircle}
          color="success"
        />
        <MetricCard
          title="Pending Tier-1 (ASM)"
          value={pendingManager}
          subtitle="Awaiting manager sign-off"
          icon={Clock}
          color={pendingManager > 0 ? 'warning' : 'success'}
        />
        <MetricCard
          title="Pending Tier-2 (Accounts)"
          value={pendingAccounts}
          subtitle="Ready for UTR settlement"
          icon={IndianRupee}
          color={pendingAccounts > 0 ? 'danger' : 'success'}
        />
      </div>

      {/* 3-Tier Workflow Guide Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-4 rounded-xl border border-slate-700 shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-matikkal-gold/20 text-matikkal-gold rounded-lg font-bold">3-TIER PIPELINE</span>
            <span className="text-slate-300">Audited expense authorization pipeline:</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <span className="px-2 py-1 bg-white/10 rounded font-semibold text-white">1. MR Submits</span>
            <span>➔</span>
            <span className="px-2 py-1 bg-amber-500/20 text-amber-300 rounded font-semibold">2. Manager Review</span>
            <span>➔</span>
            <span className="px-2 py-1 bg-emerald-500/20 text-emerald-300 rounded font-semibold">3. Accounts Payout</span>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 overflow-x-auto pb-1">
        {['all', 'submitted', 'manager_approved', 'manager_rejected', 'accounts_approved', 'accounts_rejected', 'settled'].map((st) => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`px-4 py-2.5 text-xs font-bold whitespace-nowrap border-b-2 transition-all capitalize ${
              statusFilter === st
                ? 'border-matikkal-primary text-matikkal-primary'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            {st.replace(/_/g, ' ')} (
            {st === 'all' ? expenses.length : expenses.filter((e) => e.status === st).length})
          </button>
        ))}
      </div>

      {/* Expense Claims Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-700 uppercase border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">Claim Info</th>
                <th className="px-5 py-3">Employee & Territory</th>
                <th className="px-5 py-3">Period / Month</th>
                <th className="px-5 py-3 text-right">Items Count</th>
                <th className="px-5 py-3 text-right">Claim Amount (₹)</th>
                <th className="px-5 py-3 text-center">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredExpenses.map((exp) => (
                <tr key={exp.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <p className="font-bold text-slate-900 font-mono text-xs">{exp.claimNumber}</p>
                    <p className="text-xs text-slate-400">{formatDate(exp.createdAt)}</p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-bold text-slate-900">{exp.employeeName}</p>
                    <p className="text-xs text-slate-500">{exp.designation} • {exp.territory}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span className="px-2.5 py-1 bg-slate-100 rounded-md text-xs font-medium text-slate-800">
                      {exp.month}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right font-medium">{exp.items.length} items</td>
                  <td className="px-5 py-4 text-right font-bold text-slate-900 text-base">
                    {formatCurrency(exp.totalAmount)}
                  </td>
                  <td className="px-5 py-4 text-center">
                    <StatusBadge status={exp.status} />
                    {exp.paymentReferenceUtr && (
                      <p className="text-[10px] font-mono text-emerald-700 mt-1">UTR: {exp.paymentReferenceUtr}</p>
                    )}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => setSelectedClaim(exp)}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors"
                    >
                      Audit / Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Claim Detail & Approval Modal */}
      {selectedClaim && (
        <Modal
          isOpen={!!selectedClaim}
          onClose={() => setSelectedClaim(null)}
          title={`Expense Claim Audit - ${selectedClaim.claimNumber}`}
          size="xl"
          footer={
            <div className="flex items-center justify-between w-full">
              <button
                type="button"
                onClick={() => setSelectedClaim(null)}
                className="px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 rounded-lg"
              >
                Close
              </button>

              <div className="flex items-center gap-2">
                {/* Manager Tier-1 Actions */}
                {selectedClaim.status === 'submitted' && (
                  <>
                    <button
                      onClick={() => handleManagerAction(selectedClaim.id, 'manager_rejected')}
                      className="px-3 py-1.5 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 rounded-lg border border-red-200"
                    >
                      Reject Claim
                    </button>
                    <button
                      onClick={() => handleManagerAction(selectedClaim.id, 'manager_approved')}
                      className="px-4 py-2 text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-lg shadow-sm"
                    >
                      Approve as Manager (Tier-1)
                    </button>
                  </>
                )}

                {/* Accounts Tier-2 Actions */}
                {selectedClaim.status === 'manager_approved' && (
                  <>
                    <button
                      onClick={() => handleAccountsAction(selectedClaim.id, 'accounts_rejected')}
                      className="px-3 py-1.5 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 rounded-lg border border-red-200"
                    >
                      Reject Claim
                    </button>
                    <button
                      onClick={() => handleAccountsAction(selectedClaim.id, 'accounts_approved')}
                      className="px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm"
                    >
                      Approve for Payout (Tier-2)
                    </button>
                  </>
                )}

                {/* Final Payout Disbursal */}
                {selectedClaim.status === 'accounts_approved' && (
                  <button
                    onClick={() => handleAccountsAction(selectedClaim.id, 'settled')}
                    className="px-4 py-2 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg shadow-sm flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Mark Disbursed / Paid (Bank UTR)
                  </button>
                )}
              </div>
            </div>
          }
        >
          <div className="space-y-6 text-slate-800">
            {/* Header info */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
              <div>
                <p className="text-slate-400">Claimant</p>
                <p className="font-bold text-slate-900">{selectedClaim.employeeName}</p>
                <p className="text-slate-500">{selectedClaim.designation}</p>
              </div>
              <div>
                <p className="text-slate-400">Territory / HQ</p>
                <p className="font-bold text-slate-900">{selectedClaim.territory}</p>
              </div>
              <div>
                <p className="text-slate-400">Month</p>
                <p className="font-bold text-slate-900">{selectedClaim.month}</p>
              </div>
              <div>
                <p className="text-slate-400">Total Claim</p>
                <p className="text-base font-bold text-matikkal-primary">
                  {formatCurrency(selectedClaim.totalAmount)}
                </p>
              </div>
            </div>

            {/* Line items table */}
            <div>
              <h4 className="text-xs font-bold uppercase text-slate-500 mb-2">Itemized Breakdown</h4>
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-xs">
                  <thead className="bg-slate-50 font-semibold text-slate-700 border-b border-slate-200">
                    <tr>
                      <th className="px-3 py-2 text-left">Date</th>
                      <th className="px-3 py-2 text-left">Category</th>
                      <th className="px-3 py-2 text-left">Description</th>
                      <th className="px-3 py-2 text-right">Amount (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {selectedClaim.items.map((it, idx) => (
                      <tr key={idx} className="hover:bg-slate-50">
                        <td className="px-3 py-2 text-slate-600">{formatDate(it.date)}</td>
                        <td className="px-3 py-2 font-medium capitalize text-slate-800">
                          {it.category.replace(/_/g, ' ')}
                        </td>
                        <td className="px-3 py-2 text-slate-600">{it.description}</td>
                        <td className="px-3 py-2 text-right font-bold text-slate-900">
                          {formatCurrency(it.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Audit Trails & Remarks */}
            <div className="space-y-3 pt-2 border-t border-slate-200">
              <h4 className="text-xs font-bold uppercase text-slate-500">Audit Trails & Remarks</h4>

              {selectedClaim.managerRemarks && (
                <div className="p-3 bg-amber-50 rounded-lg text-xs border border-amber-200">
                  <p className="font-bold text-amber-900">Manager Tier-1 Sign-off ({selectedClaim.managerName}):</p>
                  <p className="text-amber-800 mt-0.5">{selectedClaim.managerRemarks}</p>
                </div>
              )}

              {selectedClaim.accountsRemarks && (
                <div className="p-3 bg-emerald-50 rounded-lg text-xs border border-emerald-200">
                  <p className="font-bold text-emerald-900">Accounts Tier-2 Sign-off ({selectedClaim.accountsName}):</p>
                  <p className="text-emerald-800 mt-0.5">{selectedClaim.accountsRemarks}</p>
                  {selectedClaim.paymentReferenceUtr && (
                    <p className="font-mono text-emerald-900 mt-1">Bank UTR Ref: {selectedClaim.paymentReferenceUtr}</p>
                  )}
                </div>
              )}

              {/* Action input for reviewers */}
              {['submitted', 'manager_approved', 'accounts_approved'].includes(selectedClaim.status) && (
                <div className="space-y-2 bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <label className="block text-xs font-bold text-slate-700">Add Approval / Audit Remarks</label>
                  <input
                    type="text"
                    value={actionRemarks}
                    onChange={(e) => setActionRemarks(e.target.value)}
                    placeholder="e.g. Field itinerary verified with doctor beat logs..."
                    className="w-full text-xs border border-slate-200 rounded-lg p-2 focus:ring-1 focus:ring-matikkal-primary focus:outline-none"
                  />

                  {selectedClaim.status === 'accounts_approved' && (
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mt-2">Bank UTR / Transaction Reference #</label>
                      <input
                        type="text"
                        value={paymentRef}
                        onChange={(e) => setPaymentRef(e.target.value)}
                        placeholder="e.g. UTR-HDFC-992817294"
                        className="w-full text-xs border border-slate-200 rounded-lg p-2 font-mono font-bold focus:ring-1 focus:ring-matikkal-primary focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </Modal>
      )}

      {/* Submit New Claim Modal */}
      <ExpenseClaimModal isOpen={isSubmitModalOpen} onClose={() => setIsSubmitModalOpen(false)} />
    </div>
  );
};

export default ExpenseManagementPage;
