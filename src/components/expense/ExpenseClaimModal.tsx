import React, { useState } from 'react';
import Modal from '../common/Modal';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import type { ExpenseClaim, ExpenseItem, ExpenseCategory } from '../../types/expense';
import { Plus, Trash2, IndianRupee } from 'lucide-react';

interface ExpenseClaimModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ExpenseClaimModal: React.FC<ExpenseClaimModalProps> = ({ isOpen, onClose }) => {
  const { addExpense } = useApp();
  const { user } = useAuth();

  const [items, setItems] = useState<ExpenseItem[]>([
    {
      id: 'EXI001',
      date: new Date().toISOString().split('T')[0],
      category: 'daily_allowance_hq',
      description: 'Daily Field Allowance (Kochi HQ)',
      amount: 350
    }
  ]);

  const categories: { label: string; value: ExpenseCategory }[] = [
    { label: 'Daily Allowance - HQ (₹350)', value: 'daily_allowance_hq' },
    { label: 'Daily Allowance - Ex-HQ (₹550)', value: 'daily_allowance_exhq' },
    { label: 'Daily Allowance - Outstation (₹850)', value: 'daily_allowance_outstation' },
    { label: 'Travel - Fuel / Km Rate', value: 'travel_allowance_fuel' },
    { label: 'Travel - Bus / Train Fare', value: 'travel_allowance_fare' },
    { label: 'Hotel & Lodging', value: 'hotel_lodging' },
    { label: 'Toll & Parking', value: 'toll_parking' },
    { label: 'Doctor Engagement / CME Tea', value: 'doctor_engagement' },
    { label: 'Courier & Postage', value: 'courier_postage' },
    { label: 'Miscellaneous', value: 'miscellaneous' }
  ];

  const addItemRow = () => {
    setItems([
      ...items,
      {
        id: `EXI${Date.now().toString().slice(-4)}`,
        date: new Date().toISOString().split('T')[0],
        category: 'daily_allowance_hq',
        description: 'Field DA',
        amount: 350
      }
    ]);
  };

  const updateItem = (index: number, field: keyof ExpenseItem, value: any) => {
    const updated = [...items];
    updated[index] = { ...updated[index], [field]: value };
    setItems(updated);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const totalClaim = items.reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const claim: ExpenseClaim = {
      id: `EXP${Date.now().toString().slice(-4)}`,
      claimNumber: `EXP-2026-09-${Date.now().toString().slice(-3)}`,
      employeeId: user?.employeeId || 'E001',
      employeeName: user?.name || 'Arun Nair',
      designation: user?.designation || 'Medical Representative',
      territory: user?.territory || 'Kochi Central',
      month: 'September 2026',
      startDate: items[0]?.date || new Date().toISOString().split('T')[0],
      endDate: items[items.length - 1]?.date || new Date().toISOString().split('T')[0],
      items,
      totalAmount: totalClaim,
      status: 'submitted',
      createdAt: new Date().toISOString()
    };

    addExpense(claim);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Submit Field Expense Claim (3-Tier Approval)"
      size="xl"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 rounded-lg"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="px-5 py-2 text-sm font-semibold text-white bg-matikkal-primary hover:bg-matikkal-secondary rounded-lg shadow-sm"
          >
            Submit for Manager Review
          </button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
          <div>
            <p className="text-xs text-slate-500">Claimant</p>
            <p className="font-bold text-slate-900">{user?.name} ({user?.employeeId})</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Territory</p>
            <p className="font-bold text-slate-900">{user?.territory}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Total Claim Amount</p>
            <p className="text-xl font-bold text-matikkal-primary">₹{totalClaim.toLocaleString('en-IN')}</p>
          </div>
        </div>

        {/* Expense Items List */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-bold text-slate-900">Expense Items</label>
            <button
              type="button"
              onClick={addItemRow}
              className="flex items-center gap-1 px-3 py-1.5 bg-matikkal-primary text-white rounded-lg text-xs font-semibold"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Expense Item
            </button>
          </div>

          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <table className="w-full text-xs">
              <thead className="bg-slate-50 text-slate-700 font-semibold">
                <tr>
                  <th className="px-3 py-2.5 text-left">Date</th>
                  <th className="px-3 py-2.5 text-left">Category</th>
                  <th className="px-3 py-2.5 text-left">Description</th>
                  <th className="px-3 py-2.5 text-left">Amount (₹)</th>
                  <th className="px-3 py-2.5"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((item, idx) => (
                  <tr key={idx}>
                    <td className="px-3 py-2">
                      <input
                        type="date"
                        value={item.date}
                        onChange={(e) => updateItem(idx, 'date', e.target.value)}
                        className="border border-slate-200 rounded px-2 py-1 text-xs"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <select
                        value={item.category}
                        onChange={(e) => updateItem(idx, 'category', e.target.value as ExpenseCategory)}
                        className="border border-slate-200 rounded px-2 py-1 text-xs max-w-xs"
                      >
                        {categories.map((c) => (
                          <option key={c.value} value={c.value}>{c.label}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => updateItem(idx, 'description', e.target.value)}
                        placeholder="Details..."
                        className="w-full border border-slate-200 rounded px-2 py-1 text-xs"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        value={item.amount}
                        onChange={(e) => updateItem(idx, 'amount', Number(e.target.value))}
                        className="w-24 border border-slate-200 rounded px-2 py-1 text-xs font-bold"
                      />
                    </td>
                    <td className="px-3 py-2 text-right">
                      <button
                        type="button"
                        onClick={() => removeItem(idx)}
                        className="p-1 text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-between">
          <span className="text-xs font-bold text-emerald-900">Total Claim Payable:</span>
          <span className="text-lg font-bold text-emerald-900">₹{totalClaim.toLocaleString('en-IN')}</span>
        </div>
      </form>
    </Modal>
  );
};

export default ExpenseClaimModal;
