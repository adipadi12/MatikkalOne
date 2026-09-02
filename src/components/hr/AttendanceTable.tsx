import React from 'react';
import StatusBadge from '../common/StatusBadge';
import { formatDate } from '../../utils/formatters';
import type { Attendance } from '../../types/hr';
import { MapPin, Camera, Clock } from 'lucide-react';

interface AttendanceTableProps {
  records: Attendance[];
  onViewLocation?: (record: Attendance) => void;
}

const AttendanceTable: React.FC<AttendanceTableProps> = ({ records, onViewLocation }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 text-xs font-semibold text-slate-700 uppercase border-b border-slate-200">
            <tr>
              <th className="px-5 py-3">Employee</th>
              <th className="px-5 py-3">Date</th>
              <th className="px-5 py-3">Check-In</th>
              <th className="px-5 py-3">Check-Out</th>
              <th className="px-5 py-3">Hours</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">GPS Location</th>
              <th className="px-5 py-3 text-right">Selfie</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {records.map((rec) => (
              <tr key={rec.id} className="hover:bg-slate-50/80 transition-colors">
                <td className="px-5 py-4 font-medium text-slate-900">
                  <div>
                    <p>{rec.employeeName}</p>
                    <p className="text-xs text-slate-500">{rec.employeeId}</p>
                  </div>
                </td>
                <td className="px-5 py-4 whitespace-nowrap">{formatDate(rec.date)}</td>
                <td className="px-5 py-4 whitespace-nowrap">
                  <span className="font-mono text-xs bg-slate-100 px-2 py-1 rounded text-slate-700">
                    {rec.checkIn || '--:--'}
                  </span>
                </td>
                <td className="px-5 py-4 whitespace-nowrap">
                  <span className="font-mono text-xs bg-slate-100 px-2 py-1 rounded text-slate-700">
                    {rec.checkOut || '--:--'}
                  </span>
                </td>
                <td className="px-5 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-1.5 font-medium text-slate-700">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{rec.workingHours ? `${rec.workingHours} hrs` : '--'}</span>
                  </div>
                </td>
                <td className="px-5 py-4 whitespace-nowrap">
                  <StatusBadge status={rec.status} />
                </td>
                <td className="px-5 py-4 max-w-xs">
                  {rec.location ? (
                    <div
                      onClick={() => onViewLocation && onViewLocation(rec)}
                      className="flex items-start gap-1 text-xs text-matikkal-primary cursor-pointer hover:underline"
                    >
                      <MapPin className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                      <span className="truncate">{rec.location.address || `${rec.location.latitude.toFixed(4)}, ${rec.location.longitude.toFixed(4)}`}</span>
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400">No GPS data</span>
                  )}
                </td>
                <td className="px-5 py-4 text-right whitespace-nowrap">
                  {rec.selfieUrl ? (
                    <span className="inline-flex items-center gap-1 text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded border border-emerald-200">
                      <Camera className="w-3 h-3" />
                      Verified
                    </span>
                  ) : (
                    <span className="text-xs text-slate-400">None</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendanceTable;
