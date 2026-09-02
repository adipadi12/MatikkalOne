import React, { useState } from 'react';
import { UserPlus, Calendar, FileCheck, Users, Search, Phone, Mail, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import MetricCard from '../components/common/MetricCard';
import StatusBadge from '../components/common/StatusBadge';
import ExportButtons from '../components/common/ExportButtons';
import EmployeeFormModal from '../components/hr/EmployeeFormModal';
import LeaveRequestModal from '../components/hr/LeaveRequestModal';
import AttendanceTable from '../components/hr/AttendanceTable';
import { exportToPdf } from '../utils/exportPdf';
import { exportToExcel } from '../utils/exportExcel';
import { formatDate } from '../utils/formatters';

const HrEmployeePage: React.FC = () => {
  const { employees, leaveRequests, updateLeaveStatus, attendance } = useApp();
  const { user } = useAuth();

  const [activeTab, setActiveTab] = useState<'employees' | 'leaves' | 'attendance'>('employees');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddEmployeeOpen, setIsAddEmployeeOpen] = useState(false);
  const [isApplyLeaveOpen, setIsApplyLeaveOpen] = useState(false);

  // Filter employees
  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.employeeId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.territory.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.designation.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pendingLeaves = leaveRequests.filter((l) => l.status === 'pending');

  const handleExportPdf = () => {
    if (activeTab === 'employees') {
      exportToPdf({
        title: 'Matikkal Ayurveda - Employee Directory',
        subtitle: `Total Active Staff: ${employees.length}`,
        filename: 'Matikkal-Employees.pdf',
        headers: ['Emp ID', 'Name', 'Designation', 'HQ / Territory', 'Manager', 'Joining Date', 'Phone'],
        data: employees.map((e) => [
          e.employeeId,
          e.name,
          e.designation,
          `${e.hq} - ${e.territory}`,
          e.reportingManager,
          formatDate(e.joiningDate),
          e.phone
        ])
      });
    } else if (activeTab === 'leaves') {
      exportToPdf({
        title: 'Leave Applications Report',
        subtitle: `Pending Applications: ${pendingLeaves.length}`,
        filename: 'Matikkal-Leave-Report.pdf',
        headers: ['Emp Name', 'Leave Type', 'From', 'To', 'Days', 'Reason', 'Status'],
        data: leaveRequests.map((l) => [
          l.employeeName,
          l.leaveType.toUpperCase(),
          formatDate(l.fromDate),
          formatDate(l.toDate),
          l.days,
          l.reason,
          l.status.toUpperCase()
        ])
      });
    } else {
      exportToPdf({
        title: 'Attendance Ledger Report',
        filename: 'Matikkal-Attendance.pdf',
        headers: ['Employee', 'Date', 'Check In', 'Check Out', 'Hours', 'Status'],
        data: attendance.map((a) => [
          a.employeeName,
          formatDate(a.date),
          a.checkIn || '--',
          a.checkOut || '--',
          a.workingHours || '--',
          a.status.toUpperCase()
        ])
      });
    }
  };

  const handleExportExcel = () => {
    if (activeTab === 'employees') {
      exportToExcel({
        filename: 'Matikkal-Employees.xlsx',
        sheetName: 'Employees',
        data: employees.map((e) => ({
          'Employee ID': e.employeeId,
          Name: e.name,
          Designation: e.designation,
          Department: e.department,
          HQ: e.hq,
          Territory: e.territory,
          'Reporting Manager': e.reportingManager,
          'Joining Date': e.joiningDate,
          Email: e.email,
          Phone: e.phone,
          Status: e.isActive ? 'Active' : 'Inactive'
        }))
      });
    } else if (activeTab === 'leaves') {
      exportToExcel({
        filename: 'Matikkal-Leaves.xlsx',
        sheetName: 'Leave Requests',
        data: leaveRequests.map((l) => ({
          'Employee ID': l.employeeId,
          'Employee Name': l.employeeName,
          'Leave Type': l.leaveType,
          'From Date': l.fromDate,
          'To Date': l.toDate,
          Days: l.days,
          Reason: l.reason,
          Status: l.status,
          'Applied Date': l.appliedDate
        }))
      });
    } else {
      exportToExcel({
        filename: 'Matikkal-Attendance.xlsx',
        sheetName: 'Attendance',
        data: attendance.map((a) => ({
          'Employee ID': a.employeeId,
          'Employee Name': a.employeeName,
          Date: a.date,
          'Check In': a.checkIn,
          'Check Out': a.checkOut,
          'Working Hours': a.workingHours,
          Status: a.status,
          Location: a.location?.address || 'N/A'
        }))
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Employee & HR Management</h2>
          <p className="text-sm text-slate-500 mt-1">
            Matikkal Ayurveda Field Staff Directory, Attendance Records & Leave Approvals
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ExportButtons onExportPdf={handleExportPdf} onExportExcel={handleExportExcel} />

          {user?.role === 'admin' || user?.role === 'hr' ? (
            <button
              onClick={() => setIsAddEmployeeOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-matikkal-primary text-white rounded-lg hover:bg-matikkal-secondary transition-colors text-sm font-semibold shadow-sm"
            >
              <UserPlus className="w-4 h-4" />
              <span>Add Employee</span>
            </button>
          ) : (
            <button
              onClick={() => setIsApplyLeaveOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-matikkal-primary text-white rounded-lg hover:bg-matikkal-secondary transition-colors text-sm font-semibold shadow-sm"
            >
              <Calendar className="w-4 h-4" />
              <span>Apply Leave</span>
            </button>
          )}
        </div>
      </div>

      {/* KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Field Force"
          value={employees.length}
          subtitle="MRs, ASMs, RSMs"
          icon={Users}
          color="primary"
        />
        <MetricCard
          title="Present Today"
          value={attendance.filter((a) => a.status === 'present').length}
          subtitle="Checked in with GPS"
          icon={FileCheck}
          color="success"
        />
        <MetricCard
          title="Pending Leaves"
          value={pendingLeaves.length}
          subtitle="Awaiting Approval"
          icon={Calendar}
          color={pendingLeaves.length > 0 ? 'warning' : 'info'}
        />
        <MetricCard
          title="Field Coverage"
          value="94.2%"
          subtitle="Territory active index"
          icon={MapPin}
          color="info"
        />
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('employees')}
          className={`px-5 py-3 text-sm font-semibold border-b-2 transition-all ${
            activeTab === 'employees'
              ? 'border-matikkal-primary text-matikkal-primary'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          Staff Directory ({employees.length})
        </button>
        <button
          onClick={() => setActiveTab('leaves')}
          className={`px-5 py-3 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'leaves'
              ? 'border-matikkal-primary text-matikkal-primary'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <span>Leave Requests</span>
          {pendingLeaves.length > 0 && (
            <span className="px-2 py-0.5 text-xs bg-amber-100 text-amber-800 rounded-full font-bold">
              {pendingLeaves.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('attendance')}
          className={`px-5 py-3 text-sm font-semibold border-b-2 transition-all ${
            activeTab === 'attendance'
              ? 'border-matikkal-primary text-matikkal-primary'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          Attendance Ledger
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'employees' && (
        <div className="space-y-4">
          {/* Search bar */}
          <div className="relative max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, ID, territory or designation..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            />
          </div>

          {/* Employee Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEmployees.map((emp) => (
              <div
                key={emp.id}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-matikkal-primary to-matikkal-accent flex items-center justify-center text-white font-bold text-lg shadow-sm">
                        {emp.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">{emp.name}</h4>
                        <p className="text-xs font-semibold text-matikkal-primary">{emp.designation}</p>
                        <span className="text-[11px] font-mono text-slate-400">{emp.employeeId}</span>
                      </div>
                    </div>
                    <StatusBadge status={emp.isActive ? 'active' : 'inactive'} size="sm" />
                  </div>

                  <div className="space-y-2 text-xs text-slate-600 border-t border-slate-100 pt-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>HQ: <strong>{emp.hq}</strong> ({emp.territory})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-3.5 h-3.5 text-slate-400" />
                      <span>Reports to: {emp.reportingManager}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <span>{emp.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      <span className="truncate">{emp.email}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                  <span>Joined: {formatDate(emp.joiningDate)}</span>
                  <span className="text-matikkal-primary font-medium hover:underline cursor-pointer">
                    View Documents
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'leaves' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-xs font-semibold text-slate-700 uppercase border-b border-slate-200">
                <tr>
                  <th className="px-5 py-3">Employee</th>
                  <th className="px-5 py-3">Leave Type</th>
                  <th className="px-5 py-3">Duration</th>
                  <th className="px-5 py-3">Days</th>
                  <th className="px-5 py-3">Reason</th>
                  <th className="px-5 py-3">Applied On</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {leaveRequests.map((req) => (
                  <tr key={req.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-medium text-slate-900">
                      <div>
                        <p>{req.employeeName}</p>
                        <p className="text-xs text-slate-400">{req.employeeId}</p>
                      </div>
                    </td>
                    <td className="px-5 py-4 uppercase text-xs font-semibold text-slate-700">
                      {req.leaveType} Leave
                    </td>
                    <td className="px-5 py-4 text-xs whitespace-nowrap">
                      {formatDate(req.fromDate)} → {formatDate(req.toDate)}
                    </td>
                    <td className="px-5 py-4 font-bold text-slate-800">{req.days}</td>
                    <td className="px-5 py-4 max-w-xs text-xs truncate" title={req.reason}>
                      {req.reason}
                    </td>
                    <td className="px-5 py-4 text-xs whitespace-nowrap">{formatDate(req.appliedDate)}</td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <StatusBadge status={req.status} />
                    </td>
                    <td className="px-5 py-4 text-right whitespace-nowrap">
                      {req.status === 'pending' && (user?.role === 'admin' || user?.role === 'asm' || user?.role === 'hr') ? (
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => updateLeaveStatus(req.id, 'approved', user?.name)}
                            className="px-3 py-1 bg-green-600 text-white rounded text-xs font-semibold hover:bg-green-700"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => updateLeaveStatus(req.id, 'rejected', user?.name, 'Leave limit reached')}
                            className="px-3 py-1 bg-red-600 text-white rounded text-xs font-semibold hover:bg-red-700"
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400">
                          {req.approvedBy ? `Reviewed by ${req.approvedBy}` : 'Completed'}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'attendance' && (
        <AttendanceTable records={attendance} />
      )}

      {/* Modals */}
      <EmployeeFormModal isOpen={isAddEmployeeOpen} onClose={() => setIsAddEmployeeOpen(false)} />
      <LeaveRequestModal isOpen={isApplyLeaveOpen} onClose={() => setIsApplyLeaveOpen(false)} />
    </div>
  );
};

export default HrEmployeePage;
