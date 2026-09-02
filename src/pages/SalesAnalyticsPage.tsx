import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend
} from 'recharts';
import { TrendingUp, BarChart3, PieChart as PieIcon, Award, MapPin } from 'lucide-react';
import MetricCard from '../components/common/MetricCard';
import ExportButtons from '../components/common/ExportButtons';
import { exportToPdf } from '../utils/exportPdf';
import { exportToExcel } from '../utils/exportExcel';
import { formatCurrency, formatCurrencyCompact } from '../utils/formatters';

const SalesAnalyticsPage: React.FC = () => {
  // Mock analytics data
  const monthlyTrends = [
    { month: 'Apr', target: 12000000, primary: 11500000, secondary: 10800000 },
    { month: 'May', target: 12500000, primary: 12800000, secondary: 12100000 },
    { month: 'Jun', target: 13000000, primary: 13200000, secondary: 12900000 },
    { month: 'Jul', target: 14000000, primary: 13800000, secondary: 13400000 },
    { month: 'Aug', target: 14500000, primary: 14900000, secondary: 14200000 },
    { month: 'Sep', target: 15000000, primary: 12450000, secondary: 11800000 }
  ];

  const productCategoryData = [
    { name: 'Arishtams & Asavams', value: 4200000, color: '#0F5132' },
    { name: 'Kwaths & Kashayams', value: 3600000, color: '#1B4332' },
    { name: 'Proprietary Oils & Gels', value: 2800000, color: '#2D6A4F' },
    { name: 'Guggulu & Vati Tablets', value: 2100000, color: '#D4AF37' },
    { name: 'Lehyams & Churnas', value: 1750000, color: '#F3C623' }
  ];

  const territorySales = [
    { territory: 'Kochi Central', target: 4500000, achieved: 4120000, percent: 91.5 },
    { territory: 'Thrissur Town', target: 3800000, achieved: 3680000, percent: 96.8 },
    { territory: 'Calicut Malabar', target: 5200000, achieved: 4950000, percent: 95.2 },
    { territory: 'Trivandrum South', target: 4200000, achieved: 3450000, percent: 82.1 },
    { territory: 'Bengaluru Hub', target: 3500000, achieved: 2800000, percent: 80.0 }
  ];

  const handleExportPdf = () => {
    exportToPdf({
      title: 'Matikkal Ayurveda - Sales Business Intelligence',
      subtitle: 'Comprehensive Secondary & Primary Sales Analysis',
      filename: 'Matikkal-Sales-BI.pdf',
      headers: ['Territory', 'Monthly Target (₹)', 'Achieved (₹)', 'Achievement %'],
      data: territorySales.map(t => [
        t.territory,
        t.target,
        t.achieved,
        `${t.percent}%`
      ])
    });
  };

  const handleExportExcel = () => {
    exportToExcel({
      filename: 'Matikkal-Sales-BI.xlsx',
      sheetName: 'Sales Analytics',
      data: territorySales.map(t => ({
        Territory: t.territory,
        'Target Amount (₹)': t.target,
        'Achieved Amount (₹)': t.achieved,
        'Achievement (%)': t.percent
      }))
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Sales Analytics & Business Intelligence</h2>
          <p className="text-sm text-slate-500 mt-1">
            Real-time Revenue Trends, Primary vs Secondary Sales, Product Mix & Territory Health
          </p>
        </div>

        <ExportButtons onExportPdf={handleExportPdf} onExportExcel={handleExportExcel} />
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="MTD Primary Sales"
          value={formatCurrencyCompact(12450000)}
          subtitle="Target: ₹1.50 Cr"
          icon={TrendingUp}
          color="primary"
          trend={{ value: 14.2, direction: 'up', label: 'vs last month' }}
        />
        <MetricCard
          title="MTD Secondary Sales"
          value={formatCurrencyCompact(11800000)}
          subtitle="Chemist POB fulfillment"
          icon={BarChart3}
          color="success"
          trend={{ value: 9.8, direction: 'up', label: 'run-rate' }}
        />
        <MetricCard
          title="Overall Achievement"
          value="83.0%"
          subtitle="Run-rate: 94.2% projected"
          icon={Award}
          color="warning"
        />
        <MetricCard
          title="Active Prescribers"
          value="482"
          subtitle="+38 new doctors converted"
          icon={MapPin}
          color="info"
        />
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly Trend Chart */}
        <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-base">Monthly Revenue Trend & Target Run-Rate</h3>
            <span className="text-xs text-slate-500">FY 2026-27</span>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis
                  stroke="#64748b"
                  fontSize={12}
                  tickFormatter={(val) => `₹${val / 1000000}M`}
                />
                <Tooltip
                  formatter={(val: any) => [`₹${Number(val).toLocaleString('en-IN')}`, '']}
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                />
                <Legend />
                <Bar dataKey="target" name="Monthly Target" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="primary" name="Primary Sales" fill="#0F5132" radius={[4, 4, 0, 0]} />
                <Bar dataKey="secondary" name="Secondary Sales" fill="#D4AF37" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Product Contribution Pie Chart */}
        <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-base">Product Category Mix</h3>
            <PieIcon className="w-4 h-4 text-slate-400" />
          </div>

          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={productCategoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {productCategoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(val: any) => formatCurrency(Number(val))} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 text-xs">
            {productCategoryData.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-700">{item.name}</span>
                </div>
                <span className="font-bold text-slate-900">{formatCurrencyCompact(item.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Territory Performance Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-base">Territory Performance Heat Table</h3>
          <span className="text-xs text-slate-500">Ranked by Achievement Index</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-700 uppercase">
              <tr>
                <th className="px-5 py-3">Territory</th>
                <th className="px-5 py-3 text-right">Target (₹)</th>
                <th className="px-5 py-3 text-right">Achieved (₹)</th>
                <th className="px-5 py-3 text-right">Achievement %</th>
                <th className="px-5 py-3">Run-Rate Bar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {territorySales.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-bold text-slate-900">{item.territory}</td>
                  <td className="px-5 py-4 text-right">{formatCurrency(item.target)}</td>
                  <td className="px-5 py-4 text-right font-bold text-emerald-800">
                    {formatCurrency(item.achieved)}
                  </td>
                  <td className="px-5 py-4 text-right font-bold">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs ${
                        item.percent >= 90
                          ? 'bg-green-100 text-green-800'
                          : item.percent >= 80
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {item.percent}%
                    </span>
                  </td>
                  <td className="px-5 py-4 w-48">
                    <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                      <div
                        className={`h-2.5 rounded-full ${
                          item.percent >= 90
                            ? 'bg-green-600'
                            : item.percent >= 80
                            ? 'bg-amber-500'
                            : 'bg-red-500'
                        }`}
                        style={{ width: `${Math.min(item.percent, 100)}%` }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SalesAnalyticsPage;
