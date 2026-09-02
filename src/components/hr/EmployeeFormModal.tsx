import React, { useState } from 'react';
import Modal from '../common/Modal';
import { useApp } from '../../context/AppContext';
import type { Employee } from '../../types/hr';

interface EmployeeFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EmployeeFormModal: React.FC<EmployeeFormModalProps> = ({ isOpen, onClose }) => {
  const { addEmployee, employees } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    designation: 'Medical Representative',
    department: 'Sales',
    hq: 'Kochi',
    territory: 'Kochi Central',
    region: 'Kerala',
    reportingManagerId: 'E004',
    joiningDate: new Date().toISOString().split('T')[0],
    dateOfBirth: '1995-01-01',
    address: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedManager = employees.find(e => e.id === formData.reportingManagerId);
    const nextIdNumber = employees.length + 1;
    const prefix = formData.designation.includes('Manager') ? 'MA-MGR' : 'MA-MR';

    const newEmp: Employee = {
      id: `E${String(nextIdNumber).padStart(3, '0')}`,
      employeeId: `${prefix}-${String(100 + nextIdNumber)}`,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      designation: formData.designation,
      department: formData.department,
      hq: formData.hq,
      territory: formData.territory,
      region: formData.region,
      reportingManager: selectedManager ? selectedManager.name : 'Rajesh Kumar',
      reportingManagerId: formData.reportingManagerId,
      joiningDate: formData.joiningDate,
      dateOfBirth: formData.dateOfBirth,
      address: formData.address,
      isActive: true
    };

    addEmployee(newEmp);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add New Employee (Matikkal One HR)"
      size="lg"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="px-5 py-2 text-sm font-medium text-white bg-matikkal-primary hover:bg-matikkal-secondary rounded-lg transition-colors shadow-sm"
          >
            Save Employee
          </button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Anand Varma"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="anand.varma@matikkal.com"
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
              placeholder="+91 9847000000"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Designation</label>
            <select
              value={formData.designation}
              onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            >
              <option value="Medical Representative">Medical Representative (MR)</option>
              <option value="Senior Medical Representative">Senior Medical Representative</option>
              <option value="Area Sales Manager">Area Sales Manager (ASM)</option>
              <option value="Regional Sales Manager">Regional Sales Manager (RSM)</option>
              <option value="Accounts Executive">Accounts Executive</option>
              <option value="HR Executive">HR Executive</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Headquarters (HQ)</label>
            <input
              type="text"
              value={formData.hq}
              onChange={(e) => setFormData({ ...formData, hq: e.target.value })}
              placeholder="e.g. Kochi, Calicut, Thrissur"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Territory</label>
            <input
              type="text"
              value={formData.territory}
              onChange={(e) => setFormData({ ...formData, territory: e.target.value })}
              placeholder="e.g. Ernakulam Central"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Reporting Manager</label>
            <select
              value={formData.reportingManagerId}
              onChange={(e) => setFormData({ ...formData, reportingManagerId: e.target.value })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            >
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name} ({emp.designation})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Date of Joining</label>
            <input
              type="date"
              value={formData.joiningDate}
              onChange={(e) => setFormData({ ...formData, joiningDate: e.target.value })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Residential Address</label>
          <textarea
            rows={2}
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            placeholder="Address details..."
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-matikkal-primary focus:outline-none"
          />
        </div>
      </form>
    </Modal>
  );
};

export default EmployeeFormModal;
