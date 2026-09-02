import React, { useState } from 'react';
import { Package, AlertTriangle, AlertCircle, ShoppingCart, IndianRupee, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import MetricCard from '../components/common/MetricCard';
import ExportButtons from '../components/common/ExportButtons';
import { exportToPdf } from '../utils/exportPdf';
import { exportToExcel } from '../utils/exportExcel';
import { formatCurrency, formatDate } from '../utils/formatters';

const StockistPortalPage: React.FC = () => {
  const { inventory, stockists } = useApp();
  const [filterType, setFilterType] = useState<'all' | 'low' | 'expiry'>('all');

  const stockist = stockists[0]; // Malabar Ayurvedic Distributors

  const lowStockItems = inventory.filter(item => item.isLowStock);
  const nearExpiryItems = inventory.filter(item => item.isNearExpiry);

  const filteredInventory = inventory.filter(item => {
    if (filterType === 'low') return item.isLowStock;
    if (filterType === 'expiry') return item.isNearExpiry;
    return true;
  });

  const totalStockValuation = inventory.reduce((sum, item) => sum + item.totalValue, 0);

  const handleExportPdf = () => {
    exportToPdf({
      title: 'Stockist Inventory & Stock Valuation Report',
      subtitle: `${stockist?.name} | Total Valuation: ${formatCurrency(totalStockValuation)}`,
      filename: 'Matikkal-Stockist-Inventory.pdf',
      headers: ['Product Name', 'Batch', 'Expiry Date', 'Opening', 'Purchase', 'Sales', 'Closing', 'Valuation (₹)'],
      data: inventory.map(item => [
        item.productName,
        item.batchNumber,
        formatDate(item.expiryDate),
        item.openingStock,
        item.purchasesThisMonth,
        item.salesThisMonth,
        item.closingStock,
        item.totalValue
      ])
    });
  };

  const handleExportExcel = () => {
    exportToExcel({
      filename: 'Matikkal-Stockist-Inventory.xlsx',
      sheetName: 'Inventory',
      data: inventory.map(item => ({
        'Product Name': item.productName,
        'Pack Size': item.packSize,
        'Batch Number': item.batchNumber,
        'Mfg Date': item.mfgDate,
        'Expiry Date': item.expiryDate,
        'Opening Stock': item.openingStock,
        'Purchases This Month': item.purchasesThisMonth,
        'Sales This Month': item.salesThisMonth,
        'Closing Stock': item.closingStock,
        'PTR (₹)': item.ptr,
        'Total Valuation (₹)': item.totalValue,
        'Low Stock Alert': item.isLowStock ? 'YES' : 'NO',
        'Near Expiry Alert': item.isNearExpiry ? 'YES' : 'NO'
      }))
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Stockist Management Portal</h2>
          <p className="text-sm text-slate-500 mt-1">
            {stockist?.name} • DL: {stockist?.drugLicenseNo} • GST: {stockist?.gstin}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ExportButtons onExportPdf={handleExportPdf} onExportExcel={handleExportExcel} />
          <button className="flex items-center gap-2 px-4 py-2 bg-matikkal-primary text-white rounded-lg hover:bg-matikkal-secondary transition-colors text-sm font-semibold shadow-sm">
            <ShoppingCart className="w-4 h-4" />
            <span>Place Primary Order</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Current Stock Value"
          value={formatCurrency(totalStockValuation)}
          subtitle="Closing stock valuation"
          icon={Package}
          color="primary"
        />
        <MetricCard
          title="Outstanding Balance"
          value={formatCurrency(stockist?.currentOutstanding || 0)}
          subtitle={`Credit Limit: ${formatCurrency(stockist?.creditLimit || 0)}`}
          icon={IndianRupee}
          color="warning"
        />
        <MetricCard
          title="Low Stock Alerts"
          value={lowStockItems.length}
          subtitle="Below safety buffer"
          icon={AlertTriangle}
          color={lowStockItems.length > 0 ? 'danger' : 'success'}
        />
        <MetricCard
          title="Expiry Alerts (<90d)"
          value={nearExpiryItems.length}
          subtitle="Near expiry batches"
          icon={AlertCircle}
          color={nearExpiryItems.length > 0 ? 'danger' : 'success'}
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200">
        <button
          onClick={() => setFilterType('all')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-all ${
            filterType === 'all'
              ? 'border-matikkal-primary text-matikkal-primary'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          All SKUs ({inventory.length})
        </button>
        <button
          onClick={() => setFilterType('low')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 ${
            filterType === 'low'
              ? 'border-matikkal-primary text-matikkal-primary'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <span>Low Stock Alerts</span>
          {lowStockItems.length > 0 && (
            <span className="px-1.5 py-0.2 bg-red-100 text-red-700 rounded-full text-[10px]">
              {lowStockItems.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setFilterType('expiry')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 ${
            filterType === 'expiry'
              ? 'border-matikkal-primary text-matikkal-primary'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <span>Near Expiry Batches</span>
          {nearExpiryItems.length > 0 && (
            <span className="px-1.5 py-0.2 bg-amber-100 text-amber-700 rounded-full text-[10px]">
              {nearExpiryItems.length}
            </span>
          )}
        </button>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-700 uppercase border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">Product Name</th>
                <th className="px-5 py-3">Batch & Expiry</th>
                <th className="px-5 py-3 text-right">Opening</th>
                <th className="px-5 py-3 text-right">Purchases</th>
                <th className="px-5 py-3 text-right">Sales</th>
                <th className="px-5 py-3 text-right">Closing</th>
                <th className="px-5 py-3 text-right">Valuation (₹)</th>
                <th className="px-5 py-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredInventory.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-bold text-slate-900">
                    <div>
                      <p>{item.productName}</p>
                      <p className="text-xs text-slate-400">{item.packSize}</p>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-xs font-mono">
                    <p className="text-slate-800">{item.batchNumber}</p>
                    <p className={item.isNearExpiry ? 'text-red-600 font-bold' : 'text-slate-500'}>
                      Exp: {formatDate(item.expiryDate)}
                    </p>
                  </td>
                  <td className="px-5 py-4 text-right font-medium">{item.openingStock}</td>
                  <td className="px-5 py-4 text-right font-medium text-emerald-600">+{item.purchasesThisMonth}</td>
                  <td className="px-5 py-4 text-right font-medium text-blue-600">-{item.salesThisMonth}</td>
                  <td className="px-5 py-4 text-right font-bold text-slate-900">{item.closingStock}</td>
                  <td className="px-5 py-4 text-right font-bold text-slate-900">
                    {formatCurrency(item.totalValue)}
                  </td>
                  <td className="px-5 py-4 text-center whitespace-nowrap">
                    {item.isLowStock && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full mr-1">
                        <AlertTriangle className="w-3 h-3" />
                        Low Stock
                      </span>
                    )}
                    {item.isNearExpiry && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-100 text-amber-700 text-xs font-bold rounded-full">
                        <AlertCircle className="w-3 h-3" />
                        Near Expiry
                      </span>
                    )}
                    {!item.isLowStock && !item.isNearExpiry && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                        <CheckCircle2 className="w-3 h-3" />
                        Optimal
                      </span>
                    )}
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

export default StockistPortalPage;
