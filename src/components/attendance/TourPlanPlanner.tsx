import React, { useState } from 'react';
import { Plus, Map, CheckCircle2, Clock } from 'lucide-react';
import Modal from '../common/Modal';
import StatusBadge from '../common/StatusBadge';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import type { TourPlan } from '../../types/sfa';
import { formatDate } from '../../utils/formatters';

const TourPlanPlanner: React.FC = () => {
  const { tourPlans, addTourPlan, doctors, chemists } = useApp();
  const { user } = useAuth();

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [routeTitle, setRouteTitle] = useState('');
  const [planDate, setPlanDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedDoctors, setSelectedDoctors] = useState<string[]>([]);
  const [selectedChemists, setSelectedChemists] = useState<string[]>([]);
  const [remarks, setRemarks] = useState('');

  const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayName = daysOfWeek[new Date(planDate).getDay()];

  const handleToggleDoctor = (id: string) => {
    setSelectedDoctors((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    );
  };

  const handleToggleChemist = (id: string) => {
    setSelectedChemists((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const handleSavePlan = (e: React.FormEvent) => {
    e.preventDefault();

    const newPlan: TourPlan = {
      id: `TP${Date.now().toString().slice(-4)}`,
      employeeId: user?.employeeId || 'E001',
      employeeName: user?.name || 'Arun Nair',
      date: planDate,
      dayOfWeek: dayName,
      routeTitle,
      territory: user?.territory || 'Kochi Central',
      plannedDoctors: selectedDoctors,
      plannedChemists: selectedChemists,
      plannedStockists: [],
      status: 'submitted',
      remarks
    };

    addTourPlan(newPlan);
    setIsCreateModalOpen(false);
    setRouteTitle('');
    setSelectedDoctors([]);
    setSelectedChemists([]);
    setRemarks('');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-bold text-slate-900 text-base">Monthly Tour Plan (MTP) & Beat Routes</h4>
          <p className="text-xs text-slate-500">Scheduled doctor calls & chemist coverage</p>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center gap-2 px-3 py-2 bg-matikkal-primary text-white rounded-lg hover:bg-matikkal-secondary text-xs font-semibold shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>New Tour Plan</span>
        </button>
      </div>

      {/* List of tour plans */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tourPlans.map((tp) => (
          <div
            key={tp.id}
            className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-bold text-matikkal-primary uppercase tracking-wider">
                  {tp.dayOfWeek} • {formatDate(tp.date)}
                </span>
                <h5 className="font-bold text-slate-900 text-sm mt-0.5">{tp.routeTitle}</h5>
                <p className="text-xs text-slate-500">{tp.employeeName} ({tp.territory})</p>
              </div>
              <StatusBadge status={tp.status} size="sm" />
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-lg">
              <div>
                <p className="text-slate-500">Planned Doctors:</p>
                <p className="font-bold text-slate-800">{tp.plannedDoctors.length} Doctors</p>
              </div>
              <div>
                <p className="text-slate-500">Planned Chemists:</p>
                <p className="font-bold text-slate-800">{tp.plannedChemists.length} Pharmacies</p>
              </div>
            </div>

            {tp.remarks && (
              <p className="text-xs text-slate-600 italic">"{tp.remarks}"</p>
            )}

            {tp.approvedBy && (
              <div className="flex items-center gap-1 text-[11px] text-emerald-600 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Approved by {tp.approvedBy}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Tour Plan Creation Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Schedule New Tour Plan"
        size="lg"
        footer={
          <>
            <button
              type="button"
              onClick={() => setIsCreateModalOpen(false)}
              className="px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSavePlan}
              className="px-5 py-2 text-sm font-semibold text-white bg-matikkal-primary hover:bg-matikkal-secondary rounded-lg shadow-sm"
            >
              Submit Tour Plan
            </button>
          </>
        }
      >
        <form onSubmit={handleSavePlan} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Target Date *</label>
              <input
                type="date"
                required
                value={planDate}
                onChange={(e) => setPlanDate(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Route / Beat Name *</label>
              <input
                type="text"
                required
                value={routeTitle}
                onChange={(e) => setRouteTitle(e.target.value)}
                placeholder="e.g. Broadway - Marine Drive Ayurvedic Hub"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Select Doctors to Visit ({selectedDoctors.length} selected)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto border border-slate-200 p-2 rounded-lg bg-slate-50">
              {doctors.map((doc) => (
                <label
                  key={doc.id}
                  className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer text-xs transition-colors ${
                    selectedDoctors.includes(doc.id) ? 'bg-emerald-100 text-emerald-900 font-semibold' : 'bg-white hover:bg-slate-100'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selectedDoctors.includes(doc.id)}
                    onChange={() => handleToggleDoctor(doc.id)}
                    className="rounded text-matikkal-primary focus:ring-matikkal-primary"
                  />
                  <div className="truncate">
                    <p className="truncate">{doc.name}</p>
                    <span className="text-[10px] text-slate-500 font-normal">Cat {doc.category} • {doc.specialty}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Select Chemists to Visit ({selectedChemists.length} selected)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto border border-slate-200 p-2 rounded-lg bg-slate-50">
              {chemists.map((chem) => (
                <label
                  key={chem.id}
                  className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer text-xs transition-colors ${
                    selectedChemists.includes(chem.id) ? 'bg-emerald-100 text-emerald-900 font-semibold' : 'bg-white hover:bg-slate-100'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selectedChemists.includes(chem.id)}
                    onChange={() => handleToggleChemist(chem.id)}
                    className="rounded text-matikkal-primary focus:ring-matikkal-primary"
                  />
                  <div className="truncate">
                    <p className="truncate">{chem.name}</p>
                    <span className="text-[10px] text-slate-500 font-normal">{chem.address}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Focus & Strategy Remarks</label>
            <input
              type="text"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="e.g. Focus on promoting Yogaraja Guggulu & Balarishtam"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default TourPlanPlanner;
