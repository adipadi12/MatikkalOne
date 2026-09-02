import React, { useState } from 'react';
import Modal from '../common/Modal';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import type { Doctor, DoctorCategory, SpecialtyType } from '../../types/sfa';

interface DoctorFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  doctor?: Doctor | null;
}

const DoctorFormModal: React.FC<DoctorFormModalProps> = ({ isOpen, onClose, doctor }) => {
  const { addDoctor, updateDoctor } = useApp();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    name: doctor?.name || '',
    qualification: doctor?.qualification || 'BAMS',
    specialty: doctor?.specialty || 'General Ayurvedic Physician' as SpecialtyType,
    clinicName: doctor?.clinicName || '',
    address: doctor?.address || '',
    city: doctor?.city || user?.hq || 'Kochi',
    phone: doctor?.phone || '',
    email: doctor?.email || '',
    category: doctor?.category || 'B' as DoctorCategory,
    potentialValueMonthly: doctor?.potentialValueMonthly || 50000,
    currentMonthlyPrescription: doctor?.currentMonthlyPrescription || 0
  });

  const specialties: SpecialtyType[] = [
    'General Ayurvedic Physician',
    'Kayachikitsa',
    'Panchakarma',
    'Shalya Tantra',
    'Shalakya Tantra',
    'Prasuti & Stri Roga',
    'Kaumarbhritya',
    'Ayurvedic MD',
    'Integrated Medicine'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (doctor) {
      // Update existing doctor
      updateDoctor(doctor.id, formData);
    } else {
      // Add new doctor
      const newDoctor: Doctor = {
        id: `D${Date.now().toString().slice(-4)}`,
        ...formData,
        territory: user?.territory || 'Kochi Central',
        productsDiscussed: [],
        conversionStatus: 'prospect',
        assignedMrId: user?.employeeId || 'E001',
        assignedMrName: user?.name || 'Arun Nair',
        isActive: true
      };
      addDoctor(newDoctor);
    }

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={doctor ? 'Edit Doctor Profile' : 'Add New Doctor to CRM'}
      size="lg"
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
            {doctor ? 'Update Doctor' : 'Add to CRM'}
          </button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Doctor Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Dr. Narayanan Namboothiri"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Qualification</label>
            <input
              type="text"
              value={formData.qualification}
              onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
              placeholder="BAMS, MD (Kayachikitsa)"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Specialty</label>
            <select
              value={formData.specialty}
              onChange={(e) => setFormData({ ...formData, specialty: e.target.value as SpecialtyType })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            >
              {specialties.map((spec) => (
                <option key={spec} value={spec}>
                  {spec}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Category (A/B/C)</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as DoctorCategory })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            >
              <option value="A">Category A - High Yield Prescriber</option>
              <option value="B">Category B - Moderate Prescriber</option>
              <option value="C">Category C - Developing Prescriber</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Clinic / Hospital Name</label>
            <input
              type="text"
              value={formData.clinicName}
              onChange={(e) => setFormData({ ...formData, clinicName: e.target.value })}
              placeholder="e.g., Narayaneeyam Ayurvedic Hospital"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">City</label>
            <input
              type="text"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              placeholder="Kochi"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number *</label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+91 9847123456"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email (Optional)</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="doctor@clinic.com"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Potential Monthly Value (₹)</label>
            <input
              type="number"
              value={formData.potentialValueMonthly}
              onChange={(e) => setFormData({ ...formData, potentialValueMonthly: Number(e.target.value) })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Current Monthly Prescription (₹)</label>
            <input
              type="number"
              value={formData.currentMonthlyPrescription}
              onChange={(e) => setFormData({ ...formData, currentMonthlyPrescription: Number(e.target.value) })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Full Address</label>
          <textarea
            rows={2}
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            placeholder="Complete clinic/hospital address..."
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
          />
        </div>
      </form>
    </Modal>
  );
};

export default DoctorFormModal;
