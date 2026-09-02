import React from 'react';
import { TrendingUp, Users, Package, IndianRupee, Calendar, Target, FileText, Award, Download } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import MetricCard from '../components/common/MetricCard';
import ExportButtons from '../components/common/ExportButtons';
import { exportToPdf } from '../utils/exportPdf';
import { exportToExcel } from '../utils/exportExcel';
import { formatCurrency, formatCurrencyCompact, formatDate } from '../utils/formatters';

const ManagementDashboard: React.FC = () => {
  const { user } = useAuth();
  const { employees, dprs, targets, attendance } = useApp();

  const todaySales = 285000;
  const monthlySales = 12450000;
  const monthlyTarget = 15000000;
  const achievementPercentage = ((monthlySales / monthlyTarget) * 100).toFixed(1);

  const presentToday = attendance.filter(a => a.status === 'present').length;
  const pendingDprs = dprs.filter(d => d.status === 'submitted').length;

  const handleExportPdf = () => {
    exportToPdf({
      title: 'Matikkal Ayurveda - Executive Management Briefing',
      subtitle: 'Board of Directors & Executive Performance Summary',
      filename: 'Matikkal-Executive-Summary.pdf',
      summary: [
        { label: 'MTD Revenue', value: formatCurrencyCompact(monthlySales) },
        { label: 'Achievement', value: `${achievementPercentage}%` },
        { label: 'Stock Valuation', value: formatCurrencyCompact(42500000) },
        { label: 'Market Outstanding', value: formatCurrencyCompact(14700000) }
      ],
      headers: ['Metric', 'Current Period', 'Target / Baseline', 'Status'],
      data: [
        ['MTD Primary Sales', formatCurrency(monthlySales), formatCurrency(monthlyTarget), `${achievementPercentage}% Run-rate`],
        ['Today Revenue', formatCurrency(todaySales), '₹2.50 Lakhs/day', '+12.5% vs Yesterday'],
        ['Total Stock Valuation', formatCurrency(42500000), '₹4.00 Cr Buffer', 'Optimal Coverage'],
        ['Market Outstanding Dues', formatCurrency(14700000), '< ₹1.50 Cr Limit', 'Within 30-Day Bucket'],
        ['Active Field Reps', `${presentToday} / ${employees.length}`, `${employees.length} Roster`, '90%+ Field Compliance'],
        ['Top Performer', 'Priya Krishnan (Thrissur)', '₹12.5 Lakhs Target', 'Rank #1 Star']
      ]
    });
  };

  const handleExportExcel = () => {
    exportToExcel({
      filename: 'Matikkal-Executive-KPIs.xlsx',
      sheetName: 'Executive KPIs',
      data: [
        { Metric: 'MTD Primary Sales', Value: monthlySales, Target: monthlyTarget, AchievementPct: `${achievementPercentage}%` },
        { Metric: 'Today Sales', Value: todaySales, Target: 250000, Status: 'On-track' },
        { Metric: 'Total Stock Valuation', Value: 42500000, Status: 'Audited' },
        { Metric: 'Market Outstanding Dues', Value: 14700000, Status: 'Aging < 45d' },
        { Metric: 'Active Field Reps', Value: presentToday, Total: employees.length, Status: 'Present' }
      ]
    });
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-matikkal-primary to-matikkal-accent text-white p-8 rounded-2xl shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}! 🙏</h1>
          <p className="text-emerald-100 text-lg">
            Matikkal Ayurveda Management Dashboard - Live Business Intelligence
          </p>
          <div className="flex items-center gap-6 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>Today: {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>{employees.length} Field Force Active</span>
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20">
          <ExportButtons onExportPdf={handleExportPdf} onExportExcel={handleExportExcel} />
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Today's Sales"
          value={formatCurrency(todaySales)}
          subtitle="Across all territories"
          icon={IndianRupee}
          color="success"
          trend={{ value: 12.5, direction: 'up', label: 'vs yesterday' }}
        />
        <MetricCard
          title="Monthly Achievement"
          value={`${achievementPercentage}%`}
          subtitle={`${formatCurrencyCompact(monthlySales)} / ${formatCurrencyCompact(monthlyTarget)}`}
          icon={Target}
          color="primary"
          trend={{ value: 8.3, direction: 'up', label: 'on track' }}
        />
        <MetricCard
          title="Field Force Active"
          value={`${presentToday} / ${employees.length}`}
          subtitle="Marked present today"
          icon={Users}
          color="info"
        />
        <MetricCard
          title="Pending DPR Reviews"
          value={pendingDprs}
          subtitle="Awaiting manager approval"
          icon={FileText}
          color={pendingDprs > 0 ? 'warning' : 'success'}
        />
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <MetricCard
          title="Total Stock Valuation"
          value={formatCurrencyCompact(42500000)}
          subtitle="Stockist inventory value"
          icon={Package}
          color="primary"
        />
        <MetricCard
          title="Outstanding Dues"
          value={formatCurrencyCompact(14700000)}
          subtitle="To be collected from market"
          icon={IndianRupee}
          color="warning"
        />
        <MetricCard
          title="Top Performer"
          value="Priya Krishnan"
          subtitle="82.1% target achievement"
          icon={Award}
          color="success"
        />
      </div>

      {/* Quick Insights */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Today's Snapshot</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
            <p className="text-blue-600 font-semibold mb-1">Doctor Visits</p>
            <p className="text-2xl font-bold text-blue-900">47</p>
            <p className="text-xs text-blue-600 mt-1">Across all MRs</p>
          </div>
          <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
            <p className="text-emerald-600 font-semibold mb-1">Chemist Coverage</p>
            <p className="text-2xl font-bold text-emerald-900">28</p>
            <p className="text-xs text-emerald-600 mt-1">POB orders booked</p>
          </div>
          <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
            <p className="text-amber-600 font-semibold mb-1">Samples Distributed</p>
            <p className="text-2xl font-bold text-amber-900">152</p>
            <p className="text-xs text-amber-600 mt-1">New doctor trials</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
            <p className="text-purple-600 font-semibold mb-1">Orders Value</p>
            <p className="text-2xl font-bold text-purple-900">{formatCurrencyCompact(285000)}</p>
            <p className="text-xs text-purple-600 mt-1">Primary + Secondary</p>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-matikkal-gold via-amber-400 to-matikkal-gold-light text-slate-900 p-6 rounded-2xl shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold mb-1">🎯 September Target Achievement</h3>
            <p className="text-sm text-slate-700">
              {formatCurrency(monthlyTarget - monthlySales)} remaining to achieve 100% target
            </p>
          </div>
          <button className="px-6 py-3 bg-white text-matikkal-primary rounded-lg font-bold shadow-md hover:shadow-lg transition-all">
            View Detailed Analytics
          </button>
        </div>
      </div>
    </div>
  );
};

export default ManagementDashboard;
