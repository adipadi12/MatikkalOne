import React, { useState } from 'react';
import Modal from '../common/Modal';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import type { Dpr, DprProductItem, DprSampleItem } from '../../types/sfa';
import { Plus, Trash2 } from 'lucide-react';

interface DprFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DprFormModal: React.FC<DprFormModalProps> = ({ isOpen, onClose }) => {
  const { addDpr, doctors, chemists, products } = useApp();
  const { user } = useAuth();

  const [dprDate, setDprDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedDoctors, setSelectedDoctors] = useState<string[]>([]);
  const [selectedChemists, setSelectedChemists] = useState<string[]>([]);
  const [bookedProducts, setBookedProducts] = useState<DprProductItem[]>([]);
  const [samples, setSamples] = useState<DprSampleItem[]>([]);
  const [promotionalActivity, setPromotionalActivity] = useState('');
  const [marketFeedback, setMarketFeedback] = useState('');
  const [nextDayRoute, setNextDayRoute] = useState('');
  const [nextDayTargetSales, setNextDayTargetSales] = useState(25000);

  const addProductRow = () => {
    setBookedProducts([
      ...bookedProducts,
      {
        productId: products[0]?.id || 'P001',
        productName: products[0]?.name || 'Maharasnadi Kwath Tablets',
        quantity: 10,
        unitPrice: products[0]?.ptr || 228,
        freeQuantity: 0,
        totalAmount: 2280
      }
    ]);
  };

  const updateProduct = (index: number, field: keyof DprProductItem, value: any) => {
    const updated = [...bookedProducts];
    updated[index] = { ...updated[index], [field]: value };

    if (field === 'productId') {
      const prod = products.find(p => p.id === value);
      if (prod) {
        updated[index].productName = prod.name;
        updated[index].unitPrice = prod.ptr;
      }
    }

    if (field === 'quantity' || field === 'unitPrice') {
      updated[index].totalAmount = updated[index].quantity * updated[index].unitPrice;
    }

    setBookedProducts(updated);
  };

  const removeProduct = (index: number) => {
    setBookedProducts(bookedProducts.filter((_, i) => i !== index));
  };

  const addSampleRow = () => {
    setSamples([
      ...samples,
      {
        productId: products[0]?.id || 'P001',
        productName: products[0]?.name || 'Maharasnadi Kwath Tablets',
        quantity: 1,
        doctorName: doctors[0]?.name || 'Dr. Sample'
      }
    ]);
  };

  const updateSample = (index: number, field: keyof DprSampleItem, value: any) => {
    const updated = [...samples];
    updated[index] = { ...updated[index], [field]: value };

    if (field === 'productId') {
      const prod = products.find(p => p.id === value);
      if (prod) {
        updated[index].productName = prod.name;
      }
    }

    setSamples(updated);
  };

  const removeSample = (index: number) => {
    setSamples(samples.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const totalSales = bookedProducts.reduce((sum, p) => sum + p.totalAmount, 0);

    const newDpr: Dpr = {
      id: `DPR${Date.now().toString().slice(-4)}`,
      date: dprDate,
      employeeId: user?.employeeId || 'E001',
      employeeName: user?.name || 'Arun Nair',
      territory: user?.territory || 'Kochi Central',
      headquarters: user?.hq || 'Kochi',
      doctorsVisited: selectedDoctors.map(docId => {
        const doc = doctors.find(d => d.id === docId);
        return {
          doctorId: docId,
          doctorName: doc?.name || '',
          clinicName: doc?.clinicName || '',
          productsDiscussed: ['Maharasnadi Kwath', 'Rheuma-Care Oil'],
          samplesGiven: samples.filter(s => s.doctorName === doc?.name).map(s => `${s.productName} (${s.quantity}x)`),
          feedback: 'Positive response',
          pobBooked: 5000,
          visitTime: '10:30 AM'
        };
      }),
      chemistsVisited: selectedChemists.map(chemId => {
        const chem = chemists.find(c => c.id === chemId);
        return {
          chemistId: chemId,
          chemistName: chem?.name || '',
          pobAmount: 15000,
          stockChecked: true,
          remarks: 'Stock replenished',
          visitTime: '02:00 PM'
        };
      }),
      stockistsVisited: [],
      bookedProducts,
      distributedSamples: samples,
      totalSalesAmount: totalSales,
      totalPobAmount: totalSales,
      totalPaymentCollected: 0,
      promotionalActivity,
      marketFeedback,
      nextDayPlan: {
        route: nextDayRoute,
        targetDoctors: selectedDoctors.length,
        targetChemists: selectedChemists.length,
        targetSales: nextDayTargetSales
      },
      status: 'submitted',
      createdAt: new Date().toISOString()
    };

    addDpr(newDpr);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Daily Performance Report (DPR) Submission"
      size="xl"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="px-5 py-2 text-sm font-semibold text-white bg-matikkal-primary hover:bg-matikkal-secondary rounded-lg shadow-sm"
          >
            Submit DPR
          </button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Header Info */}
        <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded-xl">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Report Date</label>
            <input
              type="date"
              value={dprDate}
              onChange={(e) => setDprDate(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Territory</label>
            <input
              type="text"
              value={user?.territory || 'Kochi Central'}
              disabled
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-100 text-slate-600"
            />
          </div>
        </div>

        {/* Doctor Visits */}
        <div>
          <label className="block text-sm font-bold text-slate-900 mb-2">Doctors Visited</label>
          <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto p-2 border border-slate-200 rounded-lg bg-slate-50">
            {doctors.slice(0, 10).map((doc) => (
              <label
                key={doc.id}
                className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer text-xs ${
                  selectedDoctors.includes(doc.id) ? 'bg-emerald-100 font-semibold' : 'bg-white hover:bg-slate-100'
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedDoctors.includes(doc.id)}
                  onChange={() => {
                    setSelectedDoctors(prev =>
                      prev.includes(doc.id) ? prev.filter(d => d !== doc.id) : [...prev, doc.id]
                    );
                  }}
                  className="rounded text-matikkal-primary"
                />
                <span className="truncate">{doc.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Chemist Visits */}
        <div>
          <label className="block text-sm font-bold text-slate-900 mb-2">Chemists Visited</label>
          <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto p-2 border border-slate-200 rounded-lg bg-slate-50">
            {chemists.slice(0, 8).map((chem) => (
              <label
                key={chem.id}
                className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer text-xs ${
                  selectedChemists.includes(chem.id) ? 'bg-emerald-100 font-semibold' : 'bg-white hover:bg-slate-100'
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedChemists.includes(chem.id)}
                  onChange={() => {
                    setSelectedChemists(prev =>
                      prev.includes(chem.id) ? prev.filter(c => c !== chem.id) : [...prev, chem.id]
                    );
                  }}
                  className="rounded text-matikkal-primary"
                />
                <span className="truncate">{chem.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Product Orders Booked */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-bold text-slate-900">Products Ordered (POB)</label>
            <button
              type="button"
              onClick={addProductRow}
              className="flex items-center gap-1 px-2 py-1 bg-matikkal-primary text-white rounded text-xs font-semibold"
            >
              <Plus className="w-3 h-3" />
              Add Product
            </button>
          </div>
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <div className="overflow-x-auto max-h-48">
              <table className="w-full text-xs">
                <thead className="bg-slate-50 text-slate-700 font-semibold">
                  <tr>
                    <th className="px-2 py-2 text-left">Product</th>
                    <th className="px-2 py-2 text-left">Qty</th>
                    <th className="px-2 py-2 text-left">PTR (₹)</th>
                    <th className="px-2 py-2 text-left">Free</th>
                    <th className="px-2 py-2 text-left">Total</th>
                    <th className="px-2 py-2"></th>
                  </tr>
                </thead>
                <tbody>
                  {bookedProducts.map((prod, idx) => (
                    <tr key={idx} className="border-t border-slate-100">
                      <td className="px-2 py-2">
                        <select
                          value={prod.productId}
                          onChange={(e) => updateProduct(idx, 'productId', e.target.value)}
                          className="w-full border border-slate-200 rounded px-1 py-1 text-xs"
                        >
                          {products.map(p => (
                            <option key={p.id} value={p.id}>{p.name}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-2 py-2">
                        <input
                          type="number"
                          value={prod.quantity}
                          onChange={(e) => updateProduct(idx, 'quantity', Number(e.target.value))}
                          className="w-16 border border-slate-200 rounded px-1 py-1 text-xs"
                        />
                      </td>
                      <td className="px-2 py-2">
                        <input
                          type="number"
                          value={prod.unitPrice}
                          onChange={(e) => updateProduct(idx, 'unitPrice', Number(e.target.value))}
                          className="w-20 border border-slate-200 rounded px-1 py-1 text-xs"
                        />
                      </td>
                      <td className="px-2 py-2">
                        <input
                          type="number"
                          value={prod.freeQuantity || 0}
                          onChange={(e) => updateProduct(idx, 'freeQuantity', Number(e.target.value))}
                          className="w-12 border border-slate-200 rounded px-1 py-1 text-xs"
                        />
                      </td>
                      <td className="px-2 py-2 font-bold">₹{prod.totalAmount}</td>
                      <td className="px-2 py-2">
                        <button
                          type="button"
                          onClick={() => removeProduct(idx)}
                          className="p-1 text-red-600 hover:bg-red-50 rounded"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-emerald-50 px-3 py-2 flex justify-between items-center border-t border-emerald-200">
              <span className="text-xs font-bold text-emerald-900">Total POB Amount:</span>
              <span className="text-sm font-bold text-emerald-900">
                ₹{bookedProducts.reduce((sum, p) => sum + p.totalAmount, 0).toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>

        {/* Samples Distributed */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-bold text-slate-900">Samples Distributed</label>
            <button
              type="button"
              onClick={addSampleRow}
              className="flex items-center gap-1 px-2 py-1 bg-amber-600 text-white rounded text-xs font-semibold"
            >
              <Plus className="w-3 h-3" />
              Add Sample
            </button>
          </div>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {samples.map((samp, idx) => (
              <div key={idx} className="flex items-center gap-2 bg-amber-50 p-2 rounded-lg border border-amber-200">
                <select
                  value={samp.productId}
                  onChange={(e) => updateSample(idx, 'productId', e.target.value)}
                  className="flex-1 border border-slate-200 rounded px-2 py-1 text-xs"
                >
                  {products.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
                <input
                  type="number"
                  value={samp.quantity}
                  onChange={(e) => updateSample(idx, 'quantity', Number(e.target.value))}
                  className="w-16 border border-slate-200 rounded px-2 py-1 text-xs"
                  placeholder="Qty"
                />
                <input
                  type="text"
                  value={samp.doctorName}
                  onChange={(e) => updateSample(idx, 'doctorName', e.target.value)}
                  className="flex-1 border border-slate-200 rounded px-2 py-1 text-xs"
                  placeholder="Doctor name"
                />
                <button
                  type="button"
                  onClick={() => removeSample(idx)}
                  className="p-1 text-red-600 hover:bg-red-50 rounded"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Promotional & Feedback */}
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Promotional Activity</label>
            <input
              type="text"
              value={promotionalActivity}
              onChange={(e) => setPromotionalActivity(e.target.value)}
              placeholder="e.g., Desktop display installed at Santhigiri Pharmacy"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Market Feedback & Competitor Activity</label>
            <textarea
              rows={2}
              value={marketFeedback}
              onChange={(e) => setMarketFeedback(e.target.value)}
              placeholder="Competitor insights, doctor prescriptions, market trends..."
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Next Day Plan - Route</label>
            <input
              type="text"
              value={nextDayRoute}
              onChange={(e) => setNextDayRoute(e.target.value)}
              placeholder="e.g., Edappally - Aluva Medical College Beat"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            />
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default DprFormModal;
