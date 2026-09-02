import React, { useState } from 'react';
import { Building2, Plus, Search, Phone, MapPin, Package, IndianRupee } from 'lucide-react';
import { useApp } from '../context/AppContext';
import MetricCard from '../components/common/MetricCard';
import ExportButtons from '../components/common/ExportButtons';
import { exportToPdf } from '../utils/exportPdf';
import { exportToExcel } from '../utils/exportExcel';
import { formatCurrency, formatDate } from '../utils/formatters';

const ChemistCrmPage: React.FC = () => {
  const { chemists } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredChemists = chemists.filter((chem) =>
    chem.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chem.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chem.contactPerson.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalMonthlyPurchase = chemists.reduce((sum, c) => sum + c.monthlyPurchaseAvg, 0);

  const handleExportPdf = () => {
    exportToPdf({
      title: 'Chemist / Retail Pharmacy Database',
      subtitle: `Total Chemists: ${chemists.length} | Total Monthly Purchase: ${formatCurrency(totalMonthlyPurchase)}`,
      filename: 'Matikkal-Chemist-Database.pdf',
      headers: ['Name', 'Contact Person', 'City', 'Phone', 'Linked Stockist', 'Avg Monthly Purchase (₹)'],
      data: chemists.map((c) => [
        c.name,
        c.contactPerson,
        c.city,
        c.phone,
        c.linkedStockistName,
        c.monthlyPurchaseAvg
      ])
    });
  };

  const handleExportExcel = () => {
    exportToExcel({
      filename: 'Matikkal-Chemist-Database.xlsx',
      sheetName: 'Chemists',
      data: chemists.map((c) => ({
        'Chemist ID': c.id,
        'Pharmacy Name': c.name,
        'Contact Person': c.contactPerson,
        'Phone': c.phone,
        'Email': c.email || '',
        'Address': c.address,
        'City': c.city,
        'Territory': c.territory,
        'Drug License': c.drugLicenseNo,
        'GSTIN': c.gstin || '',
        'Linked Stockist': c.linkedStockistName,
        'Monthly Purchase Avg (₹)': c.monthlyPurchaseAvg,
        'Last Order Date': c.lastOrderDate || 'N/A',
        'Assigned MR': c.assignedMrName
      }))
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Chemist & Retail Pharmacy Management</h2>
          <p className="text-sm text-slate-500 mt-1">
            Ayurvedic pharmacy network, POB tracking & stock monitoring
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ExportButtons onExportPdf={handleExportPdf} onExportExcel={handleExportExcel} />
          <button className="flex items-center gap-2 px-4 py-2 bg-matikkal-primary text-white rounded-lg hover:bg-matikkal-secondary transition-colors text-sm font-semibold shadow-sm">
            <Plus className="w-4 h-4" />
            <span>Add New Chemist</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <MetricCard
          title="Total Chemists"
          value={chemists.length}
          subtitle="Active retail network"
          icon={Building2}
          color="primary"
        />
        <MetricCard
          title="Total Monthly Purchase"
          value={formatCurrency(totalMonthlyPurchase)}
          subtitle="Secondary sales"
          icon={IndianRupee}
          color="success"
        />
        <MetricCard
          title="Avg Purchase per Chemist"
          value={formatCurrency(Math.round(totalMonthlyPurchase / chemists.length))}
          subtitle="Monthly average"
          icon={Package}
          color="info"
        />
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by pharmacy name, contact person, or city..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
          />
        </div>
      </div>

      {/* Chemist Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredChemists.map((chem) => (
          <div
            key={chem.id}
            className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center text-white font-bold">
                  {chem.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{chem.name}</h4>
                  <p className="text-xs text-slate-500">{chem.contactPerson}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-600 border-t border-slate-100 pt-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{chem.address}, {chem.city}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>{chem.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Package className="w-3.5 h-3.5 text-slate-400" />
                <span>Linked: {chem.linkedStockistName}</span>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-100">
              <div className="bg-emerald-50 p-3 rounded-lg">
                <p className="text-emerald-600 text-[10px] font-semibold mb-1">Monthly Purchase Average</p>
                <p className="text-xl font-bold text-emerald-900">{formatCurrency(chem.monthlyPurchaseAvg)}</p>
                {chem.lastOrderDate && (
                  <p className="text-[10px] text-emerald-600 mt-1">Last Order: {formatDate(chem.lastOrderDate)}</p>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
              <span>DL: {chem.drugLicenseNo}</span>
              <span className="text-matikkal-primary font-medium">MR: {chem.assignedMrName}</span>
            </div>
          </div>
        ))}
      </div>

      {filteredChemists.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-slate-200">
          <p className="text-slate-500">No chemists found matching your search criteria.</p>
        </div>
      )}
    </div>
  );
};

export default ChemistCrmPage;
