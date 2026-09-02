// Mock Data for DPRs, Expenses, Tour Plans & Stockist Inventory

import type { Dpr, TourPlan } from '../types/sfa';
import type { ExpenseClaim } from '../types/expense';
import type { StockistInventoryItem, IncentiveCalculation } from '../types/sales';

// ============= STOCKIST INVENTORY =============
export const stockistInventory: StockistInventoryItem[] = [
  {
    id: 'INV001',
    stockistId: 'S001',
    productId: 'P001',
    productName: 'Maharasnadi Kwath Tablets',
    packSize: '100 Tablets',
    batchNumber: 'MK-2026-A12',
    mfgDate: '2026-02-15',
    expiryDate: '2029-02-14',
    openingStock: 450,
    purchasesThisMonth: 200,
    salesThisMonth: 180,
    closingStock: 470,
    ptr: 228,
    totalValue: 107160,
    lowStockThreshold: 100,
    isNearExpiry: false,
    isLowStock: false
  },
  {
    id: 'INV002',
    stockistId: 'S001',
    productId: 'P002',
    productName: 'Ashwagandharishta Special',
    packSize: '450ml',
    batchNumber: 'AS-2026-C04',
    mfgDate: '2026-01-10',
    expiryDate: '2026-10-31', // Near expiry (< 60 days)
    openingStock: 180,
    purchasesThisMonth: 50,
    salesThisMonth: 140,
    closingStock: 90,
    ptr: 176,
    totalValue: 15840,
    lowStockThreshold: 100,
    isNearExpiry: true,
    isLowStock: true
  },
  {
    id: 'INV003',
    stockistId: 'S001',
    productId: 'P004',
    productName: 'Yogaraja Guggulu DS',
    packSize: '60 Tablets',
    batchNumber: 'YG-2026-F08',
    mfgDate: '2026-03-01',
    expiryDate: '2029-02-28',
    openingStock: 80,
    purchasesThisMonth: 100,
    salesThisMonth: 120,
    closingStock: 60,
    ptr: 272,
    totalValue: 16320,
    lowStockThreshold: 75,
    isNearExpiry: false,
    isLowStock: true
  },
  {
    id: 'INV004',
    stockistId: 'S001',
    productId: 'P005',
    productName: 'Matikkal Rheuma-Care Thailam',
    packSize: '100ml',
    batchNumber: 'RC-2026-H11',
    mfgDate: '2026-04-12',
    expiryDate: '2029-04-11',
    openingStock: 600,
    purchasesThisMonth: 300,
    salesThisMonth: 280,
    closingStock: 620,
    ptr: 156,
    totalValue: 96720,
    lowStockThreshold: 150,
    isNearExpiry: false,
    isLowStock: false
  }
];

// ============= TOUR PLANS =============
export const tourPlans: TourPlan[] = [
  {
    id: 'TP001',
    employeeId: 'E001',
    employeeName: 'Arun Nair',
    date: '2026-09-02',
    dayOfWeek: 'Wednesday',
    routeTitle: 'Palarivattom - Kaloor Medical Route',
    territory: 'Kochi Central',
    plannedDoctors: ['D001', 'D002', 'D003'],
    plannedChemists: ['C001', 'C002'],
    plannedStockists: ['S001'],
    status: 'approved',
    approvedBy: 'Suresh Menon',
    remarks: 'Focus on Rheuma-Care oil and Maharasnadi Kwath promotion'
  },
  {
    id: 'TP002',
    employeeId: 'E002',
    employeeName: 'Priya Krishnan',
    date: '2026-09-02',
    dayOfWeek: 'Wednesday',
    routeTitle: 'Thrissur Town - Round South Route',
    territory: 'Thrissur Town',
    plannedDoctors: ['D004'],
    plannedChemists: ['C003'],
    plannedStockists: [],
    status: 'approved',
    approvedBy: 'Suresh Menon'
  }
];

// ============= DPR (Daily Performance Reports) =============
export const dprRecords: Dpr[] = [
  {
    id: 'DPR001',
    date: '2026-09-01',
    employeeId: 'E001',
    employeeName: 'Arun Nair',
    territory: 'Kochi Central',
    headquarters: 'Kochi',
    doctorsVisited: [
      {
        doctorId: 'D001',
        doctorName: 'Dr. K. Narayanan Namboothiri',
        clinicName: 'Narayaneeyam Ayurvedic Hospital',
        productsDiscussed: ['Maharasnadi Kwath', 'Yogaraja Guggulu DS', 'Rheuma-Care Thailam'],
        samplesGiven: ['Maharasnadi Kwath 100T (1x)', 'Rheuma-Care 100ml (2x)'],
        feedback: 'Dr praised the efficacy of Rheuma-Care Thailam in acute osteo-arthritis. Promised 15+ prescriptions this week.',
        pobBooked: 12500,
        visitTime: '10:30 AM'
      },
      {
        doctorId: 'D002',
        doctorName: 'Dr. Sreelatha Vijayan',
        clinicName: 'Sreedhareeyam Panchakarma Centre',
        productsDiscussed: ['Ashwagandharishta Special', 'Balarishtam Premium'],
        samplesGiven: ['Ashwagandharishta 450ml (1x)'],
        feedback: 'Interested in clinical trials data for Balarishtam. Requested literature on pediatric safety.',
        pobBooked: 6800,
        visitTime: '01:15 PM'
      },
      {
        doctorId: 'D003',
        doctorName: 'Dr. Murali Krishna',
        clinicName: 'AVP Ayurveda Medical College Hospital',
        productsDiscussed: ['Maharasnadi Kwath Tablets', 'Ksheerabala 101'],
        samplesGiven: ['Ksheerabala 101 (2x)'],
        feedback: 'Wants hospital bulk supply terms for surgical department.',
        pobBooked: 24000,
        visitTime: '04:00 PM'
      }
    ],
    chemistsVisited: [
      {
        chemistId: 'C001',
        chemistName: 'Santhigiri Pharmacy',
        pobAmount: 28500,
        stockChecked: true,
        remarks: 'Stock of Rheuma-Care 100ml was low. Booked 2 cartons.',
        visitTime: '11:45 AM'
      },
      {
        chemistId: 'C002',
        chemistName: 'Kottakkal Agency Retail',
        pobAmount: 14800,
        stockChecked: true,
        remarks: 'Collected order for Liv-Pure Forte and Triphala Churna.',
        visitTime: '02:30 PM'
      }
    ],
    stockistsVisited: [
      {
        stockistId: 'S001',
        stockistName: 'Malabar Ayurvedic Distributors',
        ordersBooked: 185000,
        paymentCollected: 120000,
        remarks: 'Handed over POB orders from Santhigiri and Kottakkal agencies. Collected cheque of ₹1.2L.',
        visitTime: '05:30 PM'
      }
    ],
    bookedProducts: [
      { productId: 'P001', productName: 'Maharasnadi Kwath Tablets', quantity: 40, unitPrice: 228, totalAmount: 9120 },
      { productId: 'P004', productName: 'Yogaraja Guggulu DS', quantity: 25, unitPrice: 272, totalAmount: 6800 },
      { productId: 'P005', productName: 'Matikkal Rheuma-Care Thailam', quantity: 60, unitPrice: 156, totalAmount: 9360 },
      { productId: 'P002', productName: 'Ashwagandharishta Special', quantity: 30, unitPrice: 176, totalAmount: 5280 },
      { productId: 'P008', productName: 'Matikkal Liv-Pure Forte', quantity: 20, unitPrice: 236, totalAmount: 4720 }
    ],
    distributedSamples: [
      { productId: 'P001', productName: 'Maharasnadi Kwath Tablets', quantity: 2, doctorName: 'Dr. K. Narayanan Namboothiri' },
      { productId: 'P005', productName: 'Matikkal Rheuma-Care Thailam', quantity: 4, doctorName: 'Dr. K. Narayanan Namboothiri' },
      { productId: 'P002', productName: 'Ashwagandharishta Special', quantity: 2, doctorName: 'Dr. Sreelatha Vijayan' },
      { productId: 'P011', productName: 'Ksheerabala 101 Softgels', quantity: 3, doctorName: 'Dr. Murali Krishna' }
    ],
    totalSalesAmount: 43300,
    totalPobAmount: 43300,
    totalPaymentCollected: 120000,
    promotionalActivity: 'Placed Matikkal Rheuma-Care desktop counter displays at Santhigiri Pharmacy & Kottakkal Agency.',
    marketFeedback: 'Competitor Brand X increased retailer margin by 3% on Arishtams. Doctors still trust Matikkal standard decoction quality.',
    competitorActivity: 'AVP launched new Joint-Care Gel in TVM region.',
    nextDayPlan: {
      route: 'Edappally - Aluva Hospital Belt',
      targetDoctors: 4,
      targetChemists: 3,
      targetSales: 35000
    },
    status: 'approved',
    reviewedBy: 'Suresh Menon (ASM)',
    reviewedDate: '2026-09-01T20:45:00Z',
    managerRemarks: 'Excellent doctor coverage and POB collection. Keep pushing Rheuma-Care display scheme.',
    createdAt: '2026-09-01T18:45:00Z'
  },
  {
    id: 'DPR002',
    date: '2026-09-02',
    employeeId: 'E001',
    employeeName: 'Arun Nair',
    territory: 'Kochi Central',
    headquarters: 'Kochi',
    doctorsVisited: [
      {
        doctorId: 'D001',
        doctorName: 'Dr. K. Narayanan Namboothiri',
        clinicName: 'Narayaneeyam Ayurvedic Hospital',
        productsDiscussed: ['Maharasnadi Kwath Tablets', 'Rheuma-Care Thailam'],
        samplesGiven: ['Rheuma-Care 100ml (2x)'],
        feedback: 'Follow up on previous visit. Prescribed 12 bottles today.',
        pobBooked: 18000,
        visitTime: '11:00 AM'
      }
    ],
    chemistsVisited: [
      {
        chemistId: 'C001',
        chemistName: 'Santhigiri Pharmacy',
        pobAmount: 22000,
        stockChecked: true,
        remarks: 'Order booked for fast moving Arishtams.',
        visitTime: '01:30 PM'
      }
    ],
    stockistsVisited: [],
    bookedProducts: [
      { productId: 'P005', productName: 'Matikkal Rheuma-Care Thailam', quantity: 50, unitPrice: 156, totalAmount: 7800 },
      { productId: 'P001', productName: 'Maharasnadi Kwath Tablets', quantity: 30, unitPrice: 228, totalAmount: 6840 }
    ],
    distributedSamples: [
      { productId: 'P005', productName: 'Matikkal Rheuma-Care Thailam', quantity: 2, doctorName: 'Dr. K. Narayanan Namboothiri' }
    ],
    totalSalesAmount: 22000,
    totalPobAmount: 22000,
    totalPaymentCollected: 0,
    promotionalActivity: 'Doctor meeting regarding Clinical efficacy of Yogaraja Guggulu.',
    marketFeedback: 'Positive response to Matikkal new tamper-proof bottle caps.',
    nextDayPlan: {
      route: 'Fort Kochi - Mattancherry Traditional Vaidya Circuit',
      targetDoctors: 3,
      targetChemists: 2,
      targetSales: 25000
    },
    status: 'submitted',
    createdAt: '2026-09-02T17:15:00Z'
  }
];

// ============= EXPENSE CLAIMS (3-TIER APPROVAL) =============
export const expenseClaims: ExpenseClaim[] = [
  {
    id: 'EXP001',
    claimNumber: 'EXP-2026-08-01',
    employeeId: 'E001',
    employeeName: 'Arun Nair',
    designation: 'Medical Representative',
    territory: 'Kochi Central',
    month: 'August 2026',
    startDate: '2026-08-01',
    endDate: '2026-08-31',
    items: [
      {
        id: 'EXI001',
        date: '2026-08-05',
        category: 'daily_allowance_hq',
        description: 'Daily Field Allowance - Kochi HQ',
        amount: 350
      },
      {
        id: 'EXI002',
        date: '2026-08-12',
        category: 'travel_allowance_fuel',
        description: 'Two-wheeler fuel allowance (48 km @ ₹3.50/km)',
        amount: 168,
        fromLocation: 'Kochi HQ',
        toLocation: 'Aluva Hospital Belt',
        kilometers: 48,
        ratePerKm: 3.50
      },
      {
        id: 'EXI003',
        date: '2026-08-18',
        category: 'daily_allowance_exhq',
        description: 'Ex-HQ Visit to Angamaly Ayurvedic Hospitals',
        amount: 550
      },
      {
        id: 'EXI004',
        date: '2026-08-25',
        category: 'doctor_engagement',
        description: 'CME Tea & Snacks with Dr. Murali Krishna & resident doctors',
        amount: 420,
        billNumber: 'BILL-RC-889'
      }
    ],
    totalAmount: 1488,
    status: 'accounts_approved',
    managerId: 'E004',
    managerName: 'Suresh Menon (ASM)',
    managerApprovedDate: '2026-09-01',
    managerRemarks: 'Verified against August tour plan and doctor call logs. Recommended for full payment.',
    managerApprovedAmount: 1488,
    accountsId: 'U007',
    accountsName: 'Lakshmi Menon (Accounts/HR)',
    accountsApprovedDate: '2026-09-02',
    accountsRemarks: 'Audited and passed for direct bank transfer in September payroll cycle.',
    accountsApprovedAmount: 1488,
    paymentReferenceUtr: 'NEFT-MAT-20260902-88192',
    settlementDate: '2026-09-02',
    createdAt: '2026-08-31T18:00:00Z'
  },
  {
    id: 'EXP002',
    claimNumber: 'EXP-2026-09-01',
    employeeId: 'E001',
    employeeName: 'Arun Nair',
    designation: 'Medical Representative',
    territory: 'Kochi Central',
    month: 'September 2026',
    startDate: '2026-09-01',
    endDate: '2026-09-02',
    items: [
      {
        id: 'EXI005',
        date: '2026-09-01',
        category: 'daily_allowance_hq',
        description: 'Field DA Kochi HQ',
        amount: 350
      },
      {
        id: 'EXI006',
        date: '2026-09-01',
        category: 'travel_allowance_fuel',
        description: 'Fuel allowance (35 km)',
        amount: 122.50,
        kilometers: 35,
        ratePerKm: 3.50
      },
      {
        id: 'EXI007',
        date: '2026-09-02',
        category: 'daily_allowance_hq',
        description: 'Field DA Kochi HQ',
        amount: 350
      }
    ],
    totalAmount: 822.50,
    status: 'submitted',
    createdAt: '2026-09-02T18:30:00Z'
  }
];

// ============= INCENTIVE CALCULATIONS & LEADERBOARD =============
export const leaderboardData: IncentiveCalculation[] = [
  {
    employeeId: 'E002',
    employeeName: 'Priya Krishnan',
    month: '2026-09',
    target: 380000,
    achievement: 312000,
    achievementPercentage: 82.1,
    baseIncentive: 12480,
    focusProductBonus: 4000,
    starBonus: 2500,
    totalIncentive: 18980,
    rank: 1,
    badge: 'crown'
  },
  {
    employeeId: 'E001',
    employeeName: 'Arun Nair',
    month: '2026-09',
    target: 450000,
    achievement: 285000,
    achievementPercentage: 63.3,
    baseIncentive: 8550,
    focusProductBonus: 3500,
    starBonus: 0,
    totalIncentive: 12050,
    rank: 2,
    badge: 'gold'
  },
  {
    employeeId: 'E003',
    employeeName: 'Deepak Pillai',
    month: '2026-09',
    target: 420000,
    achievement: 198000,
    achievementPercentage: 47.1,
    baseIncentive: 3960,
    focusProductBonus: 1000,
    starBonus: 0,
    totalIncentive: 4960,
    rank: 3,
    badge: 'silver'
  }
];
