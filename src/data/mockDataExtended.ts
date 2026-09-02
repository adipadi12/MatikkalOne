// Mock Data Continued - Doctors, Chemists, Stockists, DPRs, etc.

import type { Doctor, Chemist, TourPlan, Dpr } from '../types/sfa';
import type { Stockist, StockistInventoryItem, Target, IncentiveCalculation } from '../types/sales';
import type { ExpenseClaim } from '../types/expense';
import type { Attendance, LeaveRequest, LeaveBalance } from '../types/hr';

// ============= DOCTORS =============
export const doctors: Doctor[] = [
  {
    id: 'D001',
    name: 'Dr. K. Narayanan Namboothiri',
    qualification: 'BAMS, MD (Kayachikitsa)',
    specialty: 'Kayachikitsa',
    clinicName: 'Narayaneeyam Ayurvedic Hospital',
    address: 'Palarivattom, Kochi',
    city: 'Kochi',
    territory: 'Kochi Central',
    phone: '+91 9895123456',
    email: 'narayanan@narayaneeyam.com',
    category: 'A',
    potentialValueMonthly: 85000,
    currentMonthlyPrescription: 72000,
    lastVisitDate: '2026-08-28',
    nextFollowUpDate: '2026-09-10',
    productsDiscussed: ['P001', 'P004', 'P005'],
    conversionStatus: 'loyal_prescriber',
    assignedMrId: 'E001',
    assignedMrName: 'Arun Nair',
    isActive: true,
    latitude: 10.0049,
    longitude: 76.3133,
    notes: 'Prefers combination therapy for arthritis patients'
  },
  {
    id: 'D002',
    name: 'Dr. Sreelatha Vijayan',
    qualification: 'BAMS',
    specialty: 'Panchakarma',
    clinicName: 'Sreedhareeyam Panchakarma Centre',
    address: 'Kaloor, Kochi',
    city: 'Kochi',
    territory: 'Kochi Central',
    phone: '+91 9895223456',
    category: 'B',
    potentialValueMonthly: 45000,
    currentMonthlyPrescription: 38000,
    lastVisitDate: '2026-08-25',
    nextFollowUpDate: '2026-09-08',
    productsDiscussed: ['P002', 'P003', 'P005'],
    conversionStatus: 'trial_prescriber',
    assignedMrId: 'E001',
    assignedMrName: 'Arun Nair',
    isActive: true,
    latitude: 10.0144,
    longitude: 76.3047
  },
  {
    id: 'D003',
    name: 'Dr. Murali Krishna',
    qualification: 'BAMS, MS (Shalya Tantra)',
    specialty: 'Shalya Tantra',
    clinicName: 'AVP Ayurveda Medical College Hospital',
    address: 'Rajagiri, Kochi',
    city: 'Kochi',
    territory: 'Kochi Central',
    phone: '+91 9895323456',
    category: 'A',
    potentialValueMonthly: 95000,
    currentMonthlyPrescription: 89000,
    lastVisitDate: '2026-08-30',
    nextFollowUpDate: '2026-09-12',
    productsDiscussed: ['P001', 'P004', 'P005', 'P011'],
    conversionStatus: 'loyal_prescriber',
    assignedMrId: 'E001',
    assignedMrName: 'Arun Nair',
    isActive: true,
    latitude: 10.0372,
    longitude: 76.3509
  },
  {
    id: 'D004',
    name: 'Dr. Anitha Radhakrishnan',
    qualification: 'BAMS',
    specialty: 'Prasuti & Stri Roga',
    clinicName: 'Sree Krishna Ayurveda Clinic',
    address: 'Thrissur Town',
    city: 'Thrissur',
    territory: 'Thrissur Town',
    phone: '+91 9495123456',
    category: 'B',
    potentialValueMonthly: 52000,
    currentMonthlyPrescription: 48000,
    lastVisitDate: '2026-08-27',
    nextFollowUpDate: '2026-09-09',
    productsDiscussed: ['P002', 'P003', 'P006', 'P007'],
    conversionStatus: 'trial_prescriber',
    assignedMrId: 'E002',
    assignedMrName: 'Priya Krishnan',
    isActive: true,
    latitude: 10.5276,
    longitude: 76.2144
  },
  {
    id: 'D005',
    name: 'Dr. Ramesh Warrier',
    qualification: 'BAMS, MD (Kayachikitsa)',
    specialty: 'General Ayurvedic Physician',
    clinicName: 'Dhanwantari Ayurveda Clinic',
    address: 'Medical College Road, Trivandrum',
    city: 'Trivandrum',
    territory: 'Trivandrum North',
    phone: '+91 9447123456',
    category: 'A',
    potentialValueMonthly: 78000,
    currentMonthlyPrescription: 68000,
    lastVisitDate: '2026-08-29',
    nextFollowUpDate: '2026-09-11',
    productsDiscussed: ['P001', 'P004', 'P008', 'P009'],
    conversionStatus: 'loyal_prescriber',
    assignedMrId: 'E003',
    assignedMrName: 'Deepak Pillai',
    isActive: true,
    latitude: 8.5241,
    longitude: 76.9366
  },
  {
    id: 'D006',
    name: 'Dr. Sindhu Menon',
    qualification: 'BAMS',
    specialty: 'General Ayurvedic Physician',
    clinicName: 'Ayur Sree Clinic',
    address: 'Pattom, Trivandrum',
    city: 'Trivandrum',
    territory: 'Trivandrum North',
    phone: '+91 9447223456',
    category: 'C',
    potentialValueMonthly: 28000,
    currentMonthlyPrescription: 18000,
    lastVisitDate: '2026-08-26',
    nextFollowUpDate: '2026-09-10',
    productsDiscussed: ['P006', 'P007', 'P009'],
    conversionStatus: 'sample_given',
    assignedMrId: 'E003',
    assignedMrName: 'Deepak Pillai',
    isActive: true,
    latitude: 8.5136,
    longitude: 76.9488
  }
];

// ============= CHEMISTS =============
export const chemists: Chemist[] = [
  {
    id: 'C001',
    name: 'Santhigiri Pharmacy',
    contactPerson: 'Rajeev Kumar',
    phone: '+91 9847001234',
    email: 'santhigiri@pharmacy.com',
    address: 'Broadway, Kochi',
    city: 'Kochi',
    territory: 'Kochi Central',
    drugLicenseNo: 'DL-KL-KOC-12345',
    gstin: '32ABCDE1234F1Z5',
    linkedStockistId: 'S001',
    linkedStockistName: 'Malabar Ayurvedic Distributors',
    monthlyPurchaseAvg: 125000,
    availableProducts: ['P001', 'P002', 'P003', 'P004', 'P005', 'P006', 'P007'],
    lastOrderDate: '2026-08-30',
    assignedMrId: 'E001',
    assignedMrName: 'Arun Nair',
    isActive: true,
    latitude: 9.9816,
    longitude: 76.2999
  },
  {
    id: 'C002',
    name: 'Kottakkal Agency Retail',
    contactPerson: 'Sunil Varma',
    phone: '+91 9847002345',
    address: 'Kadavanthra, Kochi',
    city: 'Kochi',
    territory: 'Kochi Central',
    drugLicenseNo: 'DL-KL-KOC-12346',
    gstin: '32FGHIJ5678K1Z5',
    linkedStockistId: 'S001',
    linkedStockistName: 'Malabar Ayurvedic Distributors',
    monthlyPurchaseAvg: 98000,
    availableProducts: ['P001', 'P002', 'P004', 'P005', 'P008', 'P009'],
    lastOrderDate: '2026-08-28',
    assignedMrId: 'E001',
    assignedMrName: 'Arun Nair',
    isActive: true,
    latitude: 9.9674,
    longitude: 76.2932
  },
  {
    id: 'C003',
    name: 'Kerala Medicals',
    contactPerson: 'Pradeep Nair',
    phone: '+91 9495001234',
    address: 'Round South, Thrissur',
    city: 'Thrissur',
    territory: 'Thrissur Town',
    drugLicenseNo: 'DL-KL-TCR-12347',
    gstin: '32KLMNO9012P1Z5',
    linkedStockistId: 'S002',
    linkedStockistName: 'Travancore Pharma Agencies',
    monthlyPurchaseAvg: 87000,
    availableProducts: ['P001', 'P002', 'P003', 'P006', 'P007', 'P009'],
    lastOrderDate: '2026-08-29',
    assignedMrId: 'E002',
    assignedMrName: 'Priya Krishnan',
    isActive: true,
    latitude: 10.5222,
    longitude: 76.2144
  },
  {
    id: 'C004',
    name: 'Ayur Plus Medicals',
    contactPerson: 'Vijayan Pillai',
    phone: '+91 9447001234',
    address: 'Kesavadasapuram, Trivandrum',
    city: 'Trivandrum',
    territory: 'Trivandrum North',
    drugLicenseNo: 'DL-KL-TVM-12348',
    gstin: '32QRSTU3456V1Z5',
    linkedStockistId: 'S002',
    linkedStockistName: 'Travancore Pharma Agencies',
    monthlyPurchaseAvg: 105000,
    availableProducts: ['P001', 'P002', 'P004', 'P005', 'P007', 'P008', 'P009'],
    lastOrderDate: '2026-08-31',
    assignedMrId: 'E003',
    assignedMrName: 'Deepak Pillai',
    isActive: true,
    latitude: 8.5407,
    longitude: 76.9395
  }
];

// ============= STOCKISTS =============
export const stockists: Stockist[] = [
  {
    id: 'S001',
    name: 'Malabar Ayurvedic Distributors',
    firmName: 'Malabar Ayurvedic Distributors Pvt Ltd',
    contactPerson: 'Mohammed Basheer',
    phone: '+91 9847100001',
    email: 'malabar@distributors.com',
    address: 'Industrial Estate, Calicut',
    city: 'Calicut',
    territory: 'Malabar Region',
    gstin: '32ABCDE1111F1Z5',
    drugLicenseNo: 'DL-KL-CLT-11001',
    creditLimit: 1500000,
    currentOutstanding: 850000,
    creditDays: 30,
    openingStockValue: 2850000,
    currentStockValue: 2450000,
    assignedRsmName: 'Vineeth Thomas',
    assignedAsmName: 'Suresh Menon',
    isActive: true
  },
  {
    id: 'S002',
    name: 'Travancore Pharma Agencies',
    firmName: 'Travancore Pharma Agencies LLP',
    contactPerson: 'Krishnakumar P',
    phone: '+91 9447100002',
    email: 'travancore@pharma.com',
    address: 'Pettah, Trivandrum',
    city: 'Trivandrum',
    territory: 'South Kerala',
    gstin: '32FGHIJ2222K1Z5',
    drugLicenseNo: 'DL-KL-TVM-11002',
    creditLimit: 1200000,
    currentOutstanding: 620000,
    creditDays: 30,
    openingStockValue: 1950000,
    currentStockValue: 1680000,
    assignedRsmName: 'Vineeth Thomas',
    assignedAsmName: 'Suresh Menon',
    isActive: true
  }
];

// ============= ATTENDANCE =============
export const attendanceRecords: Attendance[] = [
  {
    id: 'ATT001',
    employeeId: 'E001',
    employeeName: 'Arun Nair',
    date: '2026-09-02',
    checkIn: '09:15:00',
    checkOut: '18:30:00',
    workingHours: 9.25,
    status: 'present',
    location: {
      latitude: 10.0049,
      longitude: 76.3133,
      accuracy: 12,
      address: 'Palarivattom, Kochi, Kerala',
      timestamp: '2026-09-02T09:15:00Z'
    },
    selfieUrl: '/mock/selfie-arun-sep02.jpg'
  },
  {
    id: 'ATT002',
    employeeId: 'E002',
    employeeName: 'Priya Krishnan',
    date: '2026-09-02',
    checkIn: '09:10:00',
    checkOut: '18:45:00',
    workingHours: 9.58,
    status: 'present',
    location: {
      latitude: 10.5276,
      longitude: 76.2144,
      accuracy: 15,
      address: 'Round South, Thrissur, Kerala',
      timestamp: '2026-09-02T09:10:00Z'
    },
    selfieUrl: '/mock/selfie-priya-sep02.jpg'
  }
];

// ============= LEAVE BALANCES =============
export const leaveBalances: LeaveBalance[] = [
  {
    employeeId: 'E001',
    casual: 8,
    sick: 10,
    earned: 12,
    year: 2026
  },
  {
    employeeId: 'E002',
    casual: 10,
    sick: 12,
    earned: 15,
    year: 2026
  },
  {
    employeeId: 'E003',
    casual: 12,
    sick: 12,
    earned: 8,
    year: 2026
  }
];

// ============= LEAVE REQUESTS =============
export const leaveRequests: LeaveRequest[] = [
  {
    id: 'LV001',
    employeeId: 'E001',
    employeeName: 'Arun Nair',
    leaveType: 'casual',
    fromDate: '2026-09-10',
    toDate: '2026-09-11',
    days: 2,
    reason: 'Personal work',
    status: 'pending',
    appliedDate: '2026-09-01'
  }
];

// ============= TARGETS =============
export const targets: Target[] = [
  {
    id: 'T001',
    employeeId: 'E001',
    employeeName: 'Arun Nair',
    month: '2026-09',
    targetAmount: 450000,
    achievedAmount: 285000,
    primaryTargetAmount: 200000,
    primaryAchievedAmount: 140000,
    doctorVisitTarget: 60,
    doctorVisitAchieved: 38,
    focusProductTargets: [
      { productId: 'P001', productName: 'Maharasnadi Kwath Tablets', targetQty: 80, achievedQty: 52 },
      { productId: 'P004', productName: 'Yogaraja Guggulu DS', targetQty: 50, achievedQty: 35 },
      { productId: 'P005', productName: 'Matikkal Rheuma-Care Thailam', targetQty: 120, achievedQty: 78 }
    ]
  },
  {
    id: 'T002',
    employeeId: 'E002',
    employeeName: 'Priya Krishnan',
    month: '2026-09',
    targetAmount: 380000,
    achievedAmount: 312000,
    primaryTargetAmount: 180000,
    primaryAchievedAmount: 165000,
    doctorVisitTarget: 55,
    doctorVisitAchieved: 48,
    focusProductTargets: [
      { productId: 'P002', productName: 'Ashwagandharishta Special', targetQty: 70, achievedQty: 68 },
      { productId: 'P007', productName: 'Chyawanprash Gold 500g', targetQty: 40, achievedQty: 38 }
    ]
  },
  {
    id: 'T003',
    employeeId: 'E003',
    employeeName: 'Deepak Pillai',
    month: '2026-09',
    targetAmount: 420000,
    achievedAmount: 198000,
    primaryTargetAmount: 190000,
    primaryAchievedAmount: 92000,
    doctorVisitTarget: 58,
    doctorVisitAchieved: 28,
    focusProductTargets: [
      { productId: 'P001', productName: 'Maharasnadi Kwath Tablets', targetQty: 75, achievedQty: 32 },
      { productId: 'P008', productName: 'Matikkal Liv-Pure Forte Capsules', targetQty: 45, achievedQty: 22 }
    ]
  }
];

// Export all mock data
export * from './mockData';
