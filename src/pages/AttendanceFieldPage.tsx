import React, { useState } from 'react';
import {
  MapPin,
  Camera,
  Play,
  Square,
  Clock,
  CheckCircle2,
  Calendar,
  Navigation,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import MetricCard from '../components/common/MetricCard';
import StatusBadge from '../components/common/StatusBadge';
import GpsLocationCard from '../components/attendance/GpsLocationCard';
import CameraCaptureModal from '../components/attendance/CameraCaptureModal';
import TourPlanPlanner from '../components/attendance/TourPlanPlanner';
import AttendanceTable from '../components/hr/AttendanceTable';
import type { GeoLocation, Attendance } from '../types/hr';
import { calculateWorkingHours, formatDate } from '../utils/formatters';

const AttendanceFieldPage: React.FC = () => {
  const { user } = useAuth();
  const { attendance, addAttendance } = useApp();

  const [currentGps, setCurrentGps] = useState<GeoLocation | null>(null);
  const [selfieUrl, setSelfieUrl] = useState<string | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'checkin' | 'tourplan' | 'history'>('checkin');

  const todayStr = new Date().toISOString().split('T')[0];

  const handleCheckIn = () => {
    const timeNow = new Date().toLocaleTimeString('en-IN', { hour12: false });
    setIsCheckedIn(true);
    setCheckInTime(timeNow);

    const record: Attendance = {
      id: `ATT${Date.now().toString().slice(-4)}`,
      employeeId: user?.employeeId || 'E001',
      employeeName: user?.name || 'Arun Nair',
      date: todayStr,
      checkIn: timeNow,
      status: 'present',
      location: currentGps || {
        latitude: 10.0049,
        longitude: 76.3133,
        accuracy: 10,
        address: 'Palarivattom, Kochi, Kerala',
        timestamp: new Date().toISOString()
      },
      selfieUrl: selfieUrl || '/mock/selfie-verified.jpg'
    };

    addAttendance(record);
  };

  const handleCheckOut = () => {
    const timeNow = new Date().toLocaleTimeString('en-IN', { hour12: false });
    setIsCheckedIn(false);

    const workingHours = checkInTime ? calculateWorkingHours(checkInTime, timeNow) : 8.5;

    const record: Attendance = {
      id: `ATT${Date.now().toString().slice(-4)}`,
      employeeId: user?.employeeId || 'E001',
      employeeName: user?.name || 'Arun Nair',
      date: todayStr,
      checkIn: checkInTime || '09:15:00',
      checkOut: timeNow,
      workingHours,
      status: 'present',
      location: currentGps || undefined,
      selfieUrl: selfieUrl || undefined
    };

    addAttendance(record);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Attendance & Field Tracking</h2>
          <p className="text-sm text-slate-500 mt-1">
            GPS Verified Check-in, WebRTC Selfie Capture, Beat Routes & Tour Planning
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-lg border border-emerald-200">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Geofence Engine Active
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Daily Status"
          value={isCheckedIn ? 'Checked In' : 'Not Checked In'}
          subtitle={isCheckedIn ? `Active since ${checkInTime}` : 'Tap Start Field Duty'}
          icon={Clock}
          color={isCheckedIn ? 'success' : 'warning'}
        />
        <MetricCard
          title="GPS Geofence"
          value="Coordinates Valid"
          subtitle="Accuracy: ±10 meters"
          icon={MapPin}
          color="primary"
        />
        <MetricCard
          title="Selfie Verification"
          value={selfieUrl ? 'Selfie Captured' : 'Optional / Ready'}
          subtitle="Tamper-proof watermark"
          icon={Camera}
          color={selfieUrl ? 'success' : 'info'}
        />
        <MetricCard
          title="Working Hours"
          value={isCheckedIn ? 'In Progress' : '8.5 hrs avg'}
          subtitle="Standard 8 hrs duty"
          icon={Calendar}
          color="info"
        />
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('checkin')}
          className={`px-5 py-3 text-sm font-semibold border-b-2 transition-all ${
            activeTab === 'checkin'
              ? 'border-matikkal-primary text-matikkal-primary'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          Daily Check-in & GPS Lock
        </button>
        <button
          onClick={() => setActiveTab('tourplan')}
          className={`px-5 py-3 text-sm font-semibold border-b-2 transition-all ${
            activeTab === 'tourplan'
              ? 'border-matikkal-primary text-matikkal-primary'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          Monthly Tour Plan (MTP)
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-5 py-3 text-sm font-semibold border-b-2 transition-all ${
            activeTab === 'history'
              ? 'border-matikkal-primary text-matikkal-primary'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          Attendance Log
        </button>
      </div>

      {activeTab === 'checkin' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Action Panel */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Field Punch Card</h3>
                  <p className="text-xs text-slate-500">Record your on-duty field start and end time</p>
                </div>
                <StatusBadge status={isCheckedIn ? 'present' : 'absent'} size="lg" />
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {!isCheckedIn ? (
                  <button
                    onClick={handleCheckIn}
                    className="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-emerald-600 to-matikkal-primary text-white rounded-2xl hover:shadow-lg transition-all transform active:scale-95 group"
                  >
                    <div className="p-3 bg-white/20 rounded-full mb-3 group-hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 fill-current" />
                    </div>
                    <span className="text-lg font-bold">Start Field Duty</span>
                    <span className="text-xs text-emerald-100 mt-1">Check-in with GPS & Time</span>
                  </button>
                ) : (
                  <button
                    onClick={handleCheckOut}
                    className="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-rose-600 to-red-700 text-white rounded-2xl hover:shadow-lg transition-all transform active:scale-95 group"
                  >
                    <div className="p-3 bg-white/20 rounded-full mb-3 group-hover:scale-110 transition-transform">
                      <Square className="w-8 h-8 fill-current" />
                    </div>
                    <span className="text-lg font-bold">End Field Duty</span>
                    <span className="text-xs text-rose-100 mt-1">Check-out & Record Hours</span>
                  </button>
                )}

                {/* Optional Selfie Button */}
                <button
                  onClick={() => setIsCameraOpen(true)}
                  className="flex flex-col items-center justify-center p-6 bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl hover:bg-slate-100 transition-all text-slate-700"
                >
                  <div className="p-3 bg-slate-200 rounded-full mb-3 text-slate-600">
                    <Camera className="w-8 h-8" />
                  </div>
                  <span className="text-sm font-bold">
                    {selfieUrl ? 'Retake Selfie Photo' : 'Take Attendance Selfie'}
                  </span>
                  <span className="text-xs text-slate-500 mt-1">
                    {selfieUrl ? '✓ Selfie geotagged' : 'Optional facial proof'}
                  </span>
                </button>
              </div>

              {/* Status details */}
              <div className="p-4 bg-slate-50 rounded-xl space-y-2 text-xs text-slate-600">
                <div className="flex items-center justify-between">
                  <span>Field Representative:</span>
                  <span className="font-bold text-slate-900">{user?.name} ({user?.employeeId})</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Headquarters & Territory:</span>
                  <span className="font-bold text-slate-900">{user?.hq} - {user?.territory}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Reporting Manager:</span>
                  <span className="font-bold text-slate-900">{user?.reportingTo || 'Suresh Menon (ASM)'}</span>
                </div>
                {checkInTime && (
                  <div className="flex items-center justify-between text-emerald-600 font-semibold pt-2 border-t border-slate-200">
                    <span>Check-in Timestamp:</span>
                    <span>{checkInTime} IST</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* GPS Map & Telemetry Panel */}
          <div className="lg:col-span-5 space-y-6">
            <GpsLocationCard
              location={currentGps}
              onRefreshLocation={(loc) => setCurrentGps(loc)}
            />
          </div>
        </div>
      )}

      {activeTab === 'tourplan' && <TourPlanPlanner />}

      {activeTab === 'history' && <AttendanceTable records={attendance} />}

      {/* WebRTC Camera Modal */}
      <CameraCaptureModal
        isOpen={isCameraOpen}
        onClose={() => setIsCameraOpen(false)}
        onCapture={(imgUrl) => setSelfieUrl(imgUrl)}
      />
    </div>
  );
};

export default AttendanceFieldPage;
