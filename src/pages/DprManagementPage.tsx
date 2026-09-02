import React, { useState } from 'react';
import { FileText, Plus, Eye, CheckCircle2, AlertCircle, Clock, Calendar, Users, Building2, Package } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import MetricCard from '../components/common/MetricCard';
import StatusBadge from '../components/common/StatusBadge';
import ExportButtons from '../components/common/ExportButtons';
import DprFormModal from '../components/dpr/DprFormModal';
import DprReviewModal from '../components/dpr/DprReviewModal';
import { exportToPdf } from '../utils/exportPdf';
import { exportToExcel } from '../utils/exportExcel';
import { formatCurrency, formatDate } from '../utils/formatters';
import type { Dpr } from '../types/sfa';

const DprManagementPage: React.FC = () => {
  const { dprs } = useApp();
  const { user } = useAuth();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedDpr, setSelectedDpr] = useState<Dpr | null>(null);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredDprs = dprs.filter((dpr) => {
    if (statusFilter === 'all') return true;
    return dpr.status === statusFilter;
  });

  const totalSalesAllDprs = dprs.reduce((sum, d) => sum + d.totalSalesAmount, 0);
  const totalDoctorsAllDprs = dprs.reduce((sum, d) => sum + d.doctorsVisited.length, 0);
  const totalChemistsAllDprs = dprs.reduce((sum, d) => sum + d.chemistsVisited.length, 0);

  const handleExportPdf = () => {
    exportToPdf({
      title: 'Daily Performance Reports (DPR) Summary',
      subtitle: `Total Reports: ${dprs.length} | Total Sales: ${formatCurrency(totalSalesAllDprs)}`,
      filename: 'Matikkal-DPR-Report.pdf',
      headers: ['Date', 'MR Name', 'Territory', 'Doctors', 'Chemists', 'Sales (₹)', 'Status'],
      data: dprs.map((d) => [
        formatDate(d.date),
        d.employeeName,
        d.territory,
        d.doctorsVisited.length,
        d.chemistsVisited.length,
        d.totalSalesAmount,
        d.status.toUpperCase()
      ])
    });
  };

  const handleExportExcel = () => {
    exportToExcel({
      filename: 'Matikkal-DPR-Summary.xlsx',
      sheetName: 'DPR Records',
      data: dprs.map((d) => ({
        ID: d.id,
        Date: d.date,
        'Employee Name': d.employeeName,
        Territory: d.territory,
        'Doctors Visited': d.doctorsVisited.length,
        'Chemists Visited': d.chemistsVisited.length,
        'Sales Amount': d.totalSalesAmount,
        'Payment Collected': d.totalPaymentCollected,
        'Promotional Activity': d.promotionalActivity,
        'Market Feedback': d.marketFeedback,
        Status: d.status,
        'Reviewed By': d.reviewedBy || 'Pending'
      }))
    });
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Daily Performance Reports (DPR)</h2>
          <p className="text-sm text-slate-500 mt-1">
            Track daily field visits, doctor calls, chemist coverage & order bookings
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ExportButtons onExportPdf={handleExportPdf} onExportExcel={handleExportExcel} />

          <button
            onClick={() => setIsFormOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-matikkal-primary text-white rounded-lg hover:bg-matikkal-secondary transition-colors text-sm font-semibold shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Submit Today's DPR</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total DPRs Submitted"
          value={dprs.length}
          subtitle="This month"
          icon={FileText}
          color="primary"
        />
        <MetricCard
          title="Total Doctor Calls"
          value={totalDoctorsAllDprs}
          subtitle="Direct consultations"
          icon={Users}
          color="success"
        />
        <MetricCard
          title="Chemist Visits (POB)"
          value={totalChemistsAllDprs}
          subtitle="Retail orders booked"
          icon={Building2}
          color="info"
        />
        <MetricCard
          title="Total POB Sales"
          value={formatCurrency(totalSalesAllDprs)}
          subtitle="Secondary orders"
          icon={Package}
          color="warning"
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200">
        <button
          onClick={() => setStatusFilter('all')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-all ${
            statusFilter === 'all'
              ? 'border-matikkal-primary text-matikkal-primary'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          All Reports ({dprs.length})
        </button>
        <button
          onClick={() => setStatusFilter('submitted')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-all ${
            statusFilter === 'submitted'
              ? 'border-matikkal-primary text-matikkal-primary'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          Pending Review ({dprs.filter(d => d.status === 'submitted').length})
        </button>
        <button
          onClick={() => setStatusFilter('approved')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-all ${
            statusFilter === 'approved'
              ? 'border-matikkal-primary text-matikkal-primary'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          Approved ({dprs.filter(d => d.status === 'approved').length})
        </button>
      </div>

      {/* DPR Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-700 uppercase border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">Report ID</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">MR Details</th>
                <th className="px-5 py-3">Coverage</th>
                <th className="px-5 py-3">Sales Amount</th>
                <th className="px-5 py-3">Next Day Plan</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredDprs.map((dpr) => (
                <tr key={dpr.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-4 font-mono text-xs font-bold text-matikkal-primary">
                    {dpr.id}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-xs font-semibold">
                    {formatDate(dpr.date)}
                  </td>
                  <td className="px-5 py-4">
                    <div>
                      <p className="font-bold text-slate-900">{dpr.employeeName}</p>
                      <p className="text-xs text-slate-400">{dpr.territory}</p>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="text-xs space-y-0.5">
                      <p className="font-medium text-slate-800">
                        👨‍⚕️ {dpr.doctorsVisited.length} Doctors
                      </p>
                      <p className="font-medium text-slate-800">
                        🏪 {dpr.chemistsVisited.length} Chemists
                      </p>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-bold text-slate-900 text-sm">
                      {formatCurrency(dpr.totalSalesAmount)}
                    </p>
                    {dpr.distributedSamples.length > 0 && (
                      <p className="text-[11px] text-amber-600">
                        {dpr.distributedSamples.length} Samples Given
                      </p>
                    )}
                  </td>
                  <td className="px-5 py-4 max-w-xs text-xs truncate">
                    {dpr.nextDayPlan?.route || 'Route planned'}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <StatusBadge status={dpr.status} />
                  </td>
                  <td className="px-5 py-4 text-right whitespace-nowrap">
                    <button
                      onClick={() => {
                        setSelectedDpr(dpr);
                        setIsReviewOpen(true);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{user?.role === 'admin' || user?.role === 'asm' ? 'Review' : 'View'}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* DPR Submission Form Modal */}
      <DprFormModal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />

      {/* DPR Review Modal */}
      <DprReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        dpr={selectedDpr}
        reviewerName={user?.name || 'Manager'}
      />
    </div>
  );
};

export default DprManagementPage;
