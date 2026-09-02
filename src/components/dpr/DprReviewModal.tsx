import React, { useState } from 'react';
import Modal from '../common/Modal';
import { useApp } from '../../context/AppContext';
import type { Dpr } from '../../types/sfa';
import { CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/formatters';

interface DprReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  dpr: Dpr | null;
  reviewerName: string;
}

const DprReviewModal: React.FC<DprReviewModalProps> = ({
  isOpen,
  onClose,
  dpr,
  reviewerName
}) => {
  const { updateDprStatus } = useApp();
  const [managerRemarks, setManagerRemarks] = useState('');
  const [action, setAction] = useState<'approve' | 'revision' | null>(null);

  if (!dpr) return null;

  const handleSubmit = () => {
    if (action === 'approve') {
      updateDprStatus(dpr.id, 'approved', managerRemarks || 'Approved by manager', reviewerName);
    } else if (action === 'revision') {
      updateDprStatus(dpr.id, 'revision_requested', managerRemarks || 'Revision required', reviewerName);
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Review Daily Performance Report"
      size="xl"
      footer={
        <>
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              setAction('revision');
              handleSubmit();
            }}
            className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-lg"
          >
            <AlertCircle className="w-4 h-4" />
            Request Revision
          </button>
          <button
            onClick={() => {
              setAction('approve');
              handleSubmit();
            }}
            className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 rounded-lg shadow-sm"
          >
            <CheckCircle2 className="w-4 h-4" />
            Approve DPR
          </button>
        </>
      }
    >
      <div className="space-y-6">
        {/* Header Info */}
        <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded-xl">
          <div>
            <p className="text-xs text-slate-500">Employee</p>
            <p className="font-bold text-slate-900">{dpr.employeeName}</p>
            <p className="text-xs text-slate-500">{dpr.employeeId}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Date & Territory</p>
            <p className="font-bold text-slate-900">{formatDate(dpr.date)}</p>
            <p className="text-xs text-slate-500">{dpr.territory}</p>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-xs text-blue-600 font-semibold">Doctors Visited</p>
            <p className="text-2xl font-bold text-blue-900">{dpr.doctorsVisited.length}</p>
          </div>
          <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200">
            <p className="text-xs text-emerald-600 font-semibold">Chemists Visited</p>
            <p className="text-2xl font-bold text-emerald-900">{dpr.chemistsVisited.length}</p>
          </div>
          <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
            <p className="text-xs text-purple-600 font-semibold">Total Sales</p>
            <p className="text-xl font-bold text-purple-900">{formatCurrency(dpr.totalSalesAmount)}</p>
          </div>
        </div>

        {/* Doctor Visits Details */}
        {dpr.doctorsVisited.length > 0 && (
          <div>
            <h4 className="text-sm font-bold text-slate-900 mb-2">Doctor Call Details</h4>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {dpr.doctorsVisited.map((doc, idx) => (
                <div key={idx} className="p-3 bg-blue-50 rounded-lg border border-blue-100 text-xs">
                  <p className="font-bold text-blue-900">{doc.doctorName}</p>
                  <p className="text-blue-600">{doc.clinicName} • {doc.visitTime}</p>
                  <p className="text-slate-700 mt-1"><strong>Products:</strong> {doc.productsDiscussed.join(', ')}</p>
                  {doc.samplesGiven.length > 0 && (
                    <p className="text-amber-700"><strong>Samples:</strong> {doc.samplesGiven.join(', ')}</p>
                  )}
                  {doc.feedback && <p className="text-slate-600 italic mt-1">"{doc.feedback}"</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Products Booked */}
        {dpr.bookedProducts.length > 0 && (
          <div>
            <h4 className="text-sm font-bold text-slate-900 mb-2">Products Ordered (POB)</h4>
            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <table className="w-full text-xs">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold text-slate-700">Product</th>
                    <th className="px-3 py-2 text-right font-semibold text-slate-700">Qty</th>
                    <th className="px-3 py-2 text-right font-semibold text-slate-700">Free</th>
                    <th className="px-3 py-2 text-right font-semibold text-slate-700">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {dpr.bookedProducts.map((prod, idx) => (
                    <tr key={idx} className="border-t border-slate-100">
                      <td className="px-3 py-2 text-slate-900">{prod.productName}</td>
                      <td className="px-3 py-2 text-right font-medium">{prod.quantity}</td>
                      <td className="px-3 py-2 text-right text-amber-600">{prod.freeQuantity || 0}</td>
                      <td className="px-3 py-2 text-right font-bold text-slate-900">₹{prod.totalAmount.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Activities & Feedback */}
        <div className="space-y-3">
          {dpr.promotionalActivity && (
            <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
              <p className="text-xs font-semibold text-amber-800 mb-1">Promotional Activity</p>
              <p className="text-sm text-slate-700">{dpr.promotionalActivity}</p>
            </div>
          )}
          {dpr.marketFeedback && (
            <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
              <p className="text-xs font-semibold text-purple-800 mb-1">Market Feedback</p>
              <p className="text-sm text-slate-700">{dpr.marketFeedback}</p>
            </div>
          )}
          {dpr.nextDayPlan && (
            <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200">
              <p className="text-xs font-semibold text-emerald-800 mb-1">Next Day Plan</p>
              <p className="text-sm text-slate-700">
                <strong>Route:</strong> {dpr.nextDayPlan.route} •
                <strong> Target:</strong> ₹{dpr.nextDayPlan.targetSales.toLocaleString()}
              </p>
            </div>
          )}
        </div>

        {/* Manager Remarks */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Your Review Comments (Manager)</label>
          <textarea
            rows={3}
            value={managerRemarks}
            onChange={(e) => setManagerRemarks(e.target.value)}
            placeholder="Provide feedback on coverage, product focus, market intelligence..."
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
          />
        </div>
      </div>
    </Modal>
  );
};

export default DprReviewModal;
