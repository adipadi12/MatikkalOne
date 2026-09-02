import React from 'react';

type StatusType =
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'submitted'
  | 'draft'
  | 'completed'
  | 'active'
  | 'inactive'
  | 'present'
  | 'absent'
  | 'half-day'
  | 'on-leave'
  | 'manager_approved'
  | 'manager_rejected'
  | 'accounts_approved'
  | 'accounts_rejected'
  | 'settled'
  | 'revision_requested'
  | 'dispatched'
  | 'delivered'
  | 'cancelled';

interface StatusBadgeProps {
  status: StatusType | string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '', size = 'md' }) => {
  const statusConfig: Record<string, { label: string; color: string }> = {
    pending: { label: 'Pending', color: 'bg-amber-100 text-amber-700 border-amber-200' },
    approved: { label: 'Approved', color: 'bg-green-100 text-green-700 border-green-200' },
    rejected: { label: 'Rejected', color: 'bg-red-100 text-red-700 border-red-200' },
    submitted: { label: 'Submitted', color: 'bg-blue-100 text-blue-700 border-blue-200' },
    draft: { label: 'Draft', color: 'bg-slate-100 text-slate-700 border-slate-200' },
    completed: { label: 'Completed', color: 'bg-green-100 text-green-700 border-green-200' },
    active: { label: 'Active', color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
    inactive: { label: 'Inactive', color: 'bg-slate-100 text-slate-600 border-slate-200' },
    present: { label: 'Present', color: 'bg-green-100 text-green-700 border-green-200' },
    absent: { label: 'Absent', color: 'bg-red-100 text-red-700 border-red-200' },
    'half-day': { label: 'Half Day', color: 'bg-orange-100 text-orange-700 border-orange-200' },
    'on-leave': { label: 'On Leave', color: 'bg-purple-100 text-purple-700 border-purple-200' },
    manager_approved: { label: 'Manager Approved', color: 'bg-cyan-100 text-cyan-700 border-cyan-200' },
    manager_rejected: { label: 'Manager Rejected', color: 'bg-red-100 text-red-700 border-red-200' },
    accounts_approved: { label: 'Accounts Approved', color: 'bg-green-100 text-green-700 border-green-200' },
    accounts_rejected: { label: 'Accounts Rejected', color: 'bg-red-100 text-red-700 border-red-200' },
    settled: { label: 'Settled', color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
    revision_requested: { label: 'Revision Requested', color: 'bg-orange-100 text-orange-700 border-orange-200' },
    dispatched: { label: 'Dispatched', color: 'bg-indigo-100 text-indigo-700 border-indigo-200' },
    delivered: { label: 'Delivered', color: 'bg-green-100 text-green-700 border-green-200' },
    cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-700 border-red-200' }
  };

  const config = statusConfig[status] || { label: status, color: 'bg-slate-100 text-slate-700 border-slate-200' };

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm'
  };

  return (
    <span
      className={`inline-flex items-center font-semibold rounded-full border ${config.color} ${sizeClasses[size]} ${className}`}
    >
      {config.label}
    </span>
  );
};

export default StatusBadge;
