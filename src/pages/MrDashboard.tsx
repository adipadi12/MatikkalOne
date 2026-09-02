import React, { useState } from 'react';
import {
  MapPin,
  Camera,
  Calendar,
  Clock,
  TrendingUp,
  Target,
  Award,
  Plus,
  CheckCircle2,
  AlertCircle,
  FileText,
  DollarSign,
  Send,
  UserCheck,
  ShoppingBag,
  IndianRupee,
  Navigation
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import MetricCard from '../components/common/MetricCard';
import StatusBadge from '../components/common/StatusBadge';
import CameraCaptureModal from '../components/attendance/CameraCaptureModal';
import GpsLocationCard from '../components/attendance/GpsLocationCard';
import DprFormModal from '../components/dpr/DprFormModal';
import ExpenseClaimModal from '../components/expense/ExpenseClaimModal';
import { formatCurrency, formatCurrencyCompact, formatDate } from '../utils/formatters';
import type { GeoLocation } from '../types/hr';

interface MrDashboardProps {
  onNavigate?: (page: string) => void;
}

const MrDashboard: React.FC<MrDashboardProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { doctors, chemists, dprs, targets, attendance, expenses, addAttendance } = useApp();

  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isDprOpen, setIsDprOpen] = useState(false);
  const [isExpenseOpen, setIsExpenseOpen] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<GeoLocation | null>({
    latitude: 9.9816,
    longitude: 76.2999,
    accuracy: 8,
    address: 'MG Road Medical Square, Ernakulam, Kochi',
    timestamp: new Date().toISOString()
  });

  const todayStr = new Date().toISOString().split('T')[0];
  const todayAttendance = attendance.find((a) => a.employeeId === user?.employeeId && a.date === todayStr);
  const isCheckedIn = !!todayAttendance?.checkIn;
  const isCheckedOut = !!todayAttendance?.checkOut;

  // Personal Target Calculation
  const myTarget = targets.find((t) => t.employeeId === user?.employeeId) || {
    targetAmount: 850000,
    achievedAmount: 698000,
    month: 'September 2026'
  };

  const myAchievementPct = ((myTarget.achievedAmount / myTarget.targetAmount) * 100).toFixed(1);
  const myEstimatedIncentive = Math.round(myTarget.achievedAmount * (Number(myAchievementPct) >= 100 ? 0.04 : 0.02));

  // Today's Doctor Visits
  const todayDoctors = doctors.slice(0, 5);

  const handleCaptureSelfie = (photoDataUrl: string) => {
    addAttendance({
      id: `ATT-${Date.now()}`,
      employeeId: user?.employeeId || 'E001',
      employeeName: user?.name || 'Arun Nair',
      date: todayStr,
      checkIn: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      location: currentLocation || {
        latitude: 9.9816,
        longitude: 76.2999,
        accuracy: 10,
        address: 'MG Road Medical Square, Ernakulam, Kochi',
        timestamp: new Date().toISOString()
      },
      selfieUrl: photoDataUrl,
      status: 'present'
    });
    setIsCameraOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* MR Field Greeting Banner */}
      <div className="bg-gradient-to-br from-matikkal-primary via-emerald-800 to-matikkal-secondary text-white p-6 rounded-2xl shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 bg-matikkal-gold/20 text-matikkal-gold rounded-full text-xs font-bold border border-matikkal-gold/30">
              MR FIELD WORKSPACE
            </span>
            <span className="text-xs text-emerald-200">HQ: {user?.territory || 'Kochi Central'}</span>
          </div>
          <h2 className="text-2xl font-bold">Good Day, {user?.name}! 🌿</h2>
          <p className="text-xs text-emerald-100 mt-0.5">
            Empowering Kerala with Authentic Ayurvedic Healthcare Formulations
          </p>
        </div>

        {/* Quick Punch In / Out Card */}
        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-emerald-200">Attendance Status</p>
            <p className="text-xs font-bold">
              {isCheckedOut ? '✅ Shift Ended' : isCheckedIn ? '🟢 Checked In' : '🔴 Not Checked In'}
            </p>
          </div>

          {!isCheckedIn ? (
            <button
              onClick={() => setIsCameraOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 bg-matikkal-gold hover:bg-amber-400 text-slate-900 text-xs font-bold rounded-lg shadow transition-all"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Punch In (Selfie)</span>
            </button>
          ) : !isCheckedOut ? (
            <button
              onClick={() => {
                if (todayAttendance) {
                  addAttendance({
                    ...todayAttendance,
                    checkOut: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
                    workingHours: 8.5
                  });
                }
              }}
              className="flex items-center gap-1.5 px-3 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg shadow transition-all"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Punch Out</span>
            </button>
          ) : (
            <span className="text-xs font-bold text-emerald-300">Completed (8.5h)</span>
          )}
        </div>
      </div>

      {/* Quick Action Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          onClick={() => setIsDprOpen(true)}
          className="p-4 bg-white hover:bg-emerald-50/50 rounded-xl border border-slate-200 text-left transition-all hover:border-matikkal-primary shadow-sm group"
        >
          <div className="w-8 h-8 rounded-lg bg-emerald-100 text-matikkal-primary flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
            <Send className="w-4 h-4" />
          </div>
          <p className="font-bold text-slate-900 text-sm">Submit DPR</p>
          <p className="text-[11px] text-slate-500">Log doctor & chemist calls</p>
        </button>

        <button
          onClick={() => onNavigate?.('doctors')}
          className="p-4 bg-white hover:bg-emerald-50/50 rounded-xl border border-slate-200 text-left transition-all hover:border-matikkal-primary shadow-sm group"
        >
          <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
            <UserCheck className="w-4 h-4" />
          </div>
          <p className="font-bold text-slate-900 text-sm">Doctor CRM</p>
          <p className="text-[11px] text-slate-500">{doctors.length} doctors mapped</p>
        </button>

        <button
          onClick={() => onNavigate?.('chemists')}
          className="p-4 bg-white hover:bg-emerald-50/50 rounded-xl border border-slate-200 text-left transition-all hover:border-matikkal-primary shadow-sm group"
        >
          <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
            <ShoppingBag className="w-4 h-4" />
          </div>
          <p className="font-bold text-slate-900 text-sm">Chemist POB</p>
          <p className="text-[11px] text-slate-500">{chemists.length} retail counters</p>
        </button>

        <button
          onClick={() => setIsExpenseOpen(true)}
          className="p-4 bg-white hover:bg-emerald-50/50 rounded-xl border border-slate-200 text-left transition-all hover:border-matikkal-primary shadow-sm group"
        >
          <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
            <IndianRupee className="w-4 h-4" />
          </div>
          <p className="font-bold text-slate-900 text-sm">Claim Expense</p>
          <p className="text-[11px] text-slate-500">DA / TA / Fuel / Hotel</p>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Monthly Target"
          value={formatCurrency(myTarget.targetAmount)}
          subtitle={`Achieved: ${formatCurrency(myTarget.achievedAmount)}`}
          icon={Target}
          color="primary"
        />
        <MetricCard
          title="Achievement Run-Rate"
          value={`${myAchievementPct}%`}
          subtitle="On track for Tier-1 bonus"
          icon={TrendingUp}
          color={Number(myAchievementPct) >= 80 ? 'success' : 'warning'}
        />
        <MetricCard
          title="Estimated Incentive"
          value={formatCurrency(myEstimatedIncentive)}
          subtitle="Tiered achievement slab"
          icon={Award}
          color="warning"
        />
        <MetricCard
          title="Calls Completed"
          value="68 / 85"
          subtitle="80% monthly beat compliance"
          icon={CheckCircle2}
          color="info"
        />
      </div>

      {/* Main Content Split: Beat Planner & Live GPS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Today's Doctor Beat List */}
        <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Today's Assigned Doctor Beat</h3>
              <p className="text-xs text-slate-500">Route: Kochi Central Hospital & Clinic Cluster</p>
            </div>
            <span className="px-2.5 py-1 bg-emerald-50 text-matikkal-primary rounded-full text-xs font-bold">
              {todayDoctors.length} Calls Planned
            </span>
          </div>

          <div className="space-y-3">
            {todayDoctors.map((doc, idx) => (
              <div
                key={doc.id}
                className="p-3.5 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 flex items-center justify-between transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-matikkal-primary text-white flex items-center justify-center text-xs font-bold">
                    {idx + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-slate-900 text-sm">{doc.name}</p>
                      <span className={`px-2 py-0.2 rounded text-[10px] font-bold ${
                        doc.category === 'A'
                          ? 'bg-amber-100 text-amber-800'
                          : doc.category === 'B'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-slate-200 text-slate-700'
                      }`}>
                        Cat {doc.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">{doc.specialty} • {doc.clinicName}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-500 hidden sm:inline">
                    Potential: {formatCurrency(doc.potentialValueMonthly)}
                  </span>
                  <button
                    onClick={() => setIsDprOpen(true)}
                    className="px-3 py-1.5 bg-white border border-slate-300 hover:border-matikkal-primary text-slate-700 hover:text-matikkal-primary text-xs font-semibold rounded-lg shadow-sm"
                  >
                    Log Call
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* GPS Radar Card */}
        <div className="lg:col-span-4">
          <GpsLocationCard
            location={currentLocation}
            onRefreshLocation={(loc) => setCurrentLocation(loc)}
          />
        </div>
      </div>

      {/* Modals */}
      <CameraCaptureModal
        isOpen={isCameraOpen}
        onClose={() => setIsCameraOpen(false)}
        onCapture={handleCaptureSelfie}
      />
      <DprFormModal isOpen={isDprOpen} onClose={() => setIsDprOpen(false)} />
      <ExpenseClaimModal isOpen={isExpenseOpen} onClose={() => setIsExpenseOpen(false)} />
    </div>
  );
};

export default MrDashboard;
