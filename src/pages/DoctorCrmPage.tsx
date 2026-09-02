import React, { useState } from 'react';
import { UserPlus, Search, Phone, Mail, MapPin, TrendingUp, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import MetricCard from '../components/common/MetricCard';
import StatusBadge from '../components/common/StatusBadge';
import ExportButtons from '../components/common/ExportButtons';
import DoctorFormModal from '../components/doctor/DoctorFormModal';
import { exportToPdf } from '../utils/exportPdf';
import { exportToExcel } from '../utils/exportExcel';
import { formatCurrency } from '../utils/formatters';

const DoctorCrmPage: React.FC = () => {
  const { doctors } = useApp();
  const { user } = useAuth();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filteredDoctors = doctors.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.clinicName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = categoryFilter === 'all' || doc.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const categoryACounts = doctors.filter(d => d.category === 'A').length;
  const categoryBCounts = doctors.filter(d => d.category === 'B').length;
  const categoryCCounts = doctors.filter(d => d.category === 'C').length;
  const loyalPrescribers = doctors.filter(d => d.conversionStatus === 'loyal_prescriber').length;

  const handleExportPdf = () => {
    exportToPdf({
      title: 'Doctor CRM Database - Matikkal Ayurveda',
      subtitle: `Total Doctors: ${doctors.length} | Cat A: ${categoryACounts} | Cat B: ${categoryBCounts} | Cat C: ${categoryCCounts}`,
      filename: 'Matikkal-Doctor-CRM.pdf',
      headers: ['Name', 'Specialty', 'Clinic/Hospital', 'Category', 'Phone', 'Potential (₹)', 'Current Rx (₹)'],
      data: doctors.map((d) => [
        d.name,
        d.specialty,
        d.clinicName,
        `Cat ${d.category}`,
        d.phone,
        d.potentialValueMonthly,
        d.currentMonthlyPrescription
      ])
    });
  };

  const handleExportExcel = () => {
    exportToExcel({
      filename: 'Matikkal-Doctor-Database.xlsx',
      sheetName: 'Doctors',
      data: doctors.map((d) => ({
        'Doctor ID': d.id,
        'Name': d.name,
        'Qualification': d.qualification,
        'Specialty': d.specialty,
        'Clinic/Hospital': d.clinicName,
        'Address': d.address,
        'City': d.city,
        'Phone': d.phone,
        'Email': d.email || '',
        'Category': d.category,
        'Potential Monthly (₹)': d.potentialValueMonthly,
        'Current Monthly Rx (₹)': d.currentMonthlyPrescription,
        'Conversion Status': d.conversionStatus,
        'Assigned MR': d.assignedMrName,
        'Territory': d.territory
      }))
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Doctor CRM Database</h2>
          <p className="text-sm text-slate-500 mt-1">
            Ayurvedic Physicians, Practitioners & Prescriber Management
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ExportButtons onExportPdf={handleExportPdf} onExportExcel={handleExportExcel} />
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-matikkal-primary text-white rounded-lg hover:bg-matikkal-secondary transition-colors text-sm font-semibold shadow-sm"
          >
            <UserPlus className="w-4 h-4" />
            <span>Add New Doctor</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Doctors"
          value={doctors.length}
          subtitle="Active in database"
          icon={Award}
          color="primary"
        />
        <MetricCard
          title="Category A (High Yield)"
          value={categoryACounts}
          subtitle="Top prescribers"
          icon={TrendingUp}
          color="success"
        />
        <MetricCard
          title="Loyal Prescribers"
          value={loyalPrescribers}
          subtitle="Converted doctors"
          icon={Award}
          color="warning"
        />
        <MetricCard
          title="Total Potential"
          value={formatCurrency(doctors.reduce((sum, d) => sum + d.potentialValueMonthly, 0))}
          subtitle="Monthly prescription value"
          icon={TrendingUp}
          color="info"
        />
      </div>

      {/* Search & Filters */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, specialty, or clinic..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium focus:ring-2 focus:ring-matikkal-primary cursor-pointer"
        >
          <option value="all">All Categories</option>
          <option value="A">Category A</option>
          <option value="B">Category B</option>
          <option value="C">Category C</option>
        </select>
      </div>

      {/* Doctor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDoctors.map((doc) => (
          <div
            key={doc.id}
            className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                  doc.category === 'A' ? 'bg-green-600' :
                  doc.category === 'B' ? 'bg-blue-600' : 'bg-amber-600'
                }`}>
                  {doc.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{doc.name}</h4>
                  <p className="text-xs text-slate-500">{doc.qualification}</p>
                </div>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                doc.category === 'A' ? 'bg-green-100 text-green-700' :
                doc.category === 'B' ? 'bg-blue-100 text-blue-700' :
                'bg-amber-100 text-amber-700'
              }`}>
                CAT {doc.category}
              </span>
            </div>

            <div className="space-y-2 text-xs text-slate-600 border-t border-slate-100 pt-3">
              <div className="flex items-center gap-2">
                <Award className="w-3.5 h-3.5 text-slate-400" />
                <span className="font-medium">{doc.specialty}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{doc.clinicName}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>{doc.phone}</span>
              </div>
              {doc.email && (
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span className="truncate">{doc.email}</span>
                </div>
              )}
            </div>

            <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs">
              <div className="bg-purple-50 p-2 rounded">
                <p className="text-purple-600 text-[10px] font-semibold">Potential</p>
                <p className="font-bold text-purple-900">{formatCurrency(doc.potentialValueMonthly)}</p>
              </div>
              <div className="bg-emerald-50 p-2 rounded">
                <p className="text-emerald-600 text-[10px] font-semibold">Current Rx</p>
                <p className="font-bold text-emerald-900">{formatCurrency(doc.currentMonthlyPrescription)}</p>
              </div>
            </div>

            <div className="mt-3">
              <StatusBadge status={doc.conversionStatus.replace('_', ' ')} size="sm" />
            </div>
          </div>
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-slate-200">
          <p className="text-slate-500">No doctors found matching your search criteria.</p>
        </div>
      )}

      <DoctorFormModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </div>
  );
};

export default DoctorCrmPage;
