// Sales, Products, Stockists and Target/Incentive Types

export type ProductCategory =
  | 'Arishtam / Asavam'
  | 'Kwath / Kashayam'
  | 'Guggulu / Vati'
  | 'Thailam / Medicated Oil'
  | 'Lehyam / Rasayanam'
  | 'Churna / Powder'
  | 'Proprietary Capsules'
  | 'Herbal Syrups';

export interface Product {
  id: string;
  code: string;
  name: string;
  category: ProductCategory;
  packSize: string;
  mrp: number; // Maximum Retail Price
  pts: number; // Price to Stockist
  ptr: number; // Price to Retailer (Chemist)
  gstRate: number; // 5%, 12%, 18%
  keyIndications: string[];
  dosage: string;
  composition: string;
  stockAvailable: number;
  isFocusProduct?: boolean;
}

export interface Stockist {
  id: string;
  name: string;
  firmName: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  territory: string;
  gstin: string;
  drugLicenseNo: string;
  creditLimit: number;
  currentOutstanding: number;
  creditDays: number;
  openingStockValue: number;
  currentStockValue: number;
  assignedRsmName: string;
  assignedAsmName: string;
  isActive: boolean;
}

export interface StockistInventoryItem {
  id: string;
  stockistId: string;
  productId: string;
  productName: string;
  packSize: string;
  batchNumber: string;
  mfgDate: string;
  expiryDate: string;
  openingStock: number;
  purchasesThisMonth: number;
  salesThisMonth: number;
  closingStock: number;
  ptr: number;
  totalValue: number;
  lowStockThreshold: number; // e.g. < 20 units
  isNearExpiry: boolean; // within 90 days
  isLowStock: boolean;
}

export interface Target {
  id: string;
  employeeId: string;
  employeeName: string;
  month: string; // "2026-09"
  targetAmount: number; // in INR
  achievedAmount: number; // in INR
  primaryTargetAmount: number;
  primaryAchievedAmount: number;
  doctorVisitTarget: number;
  doctorVisitAchieved: number;
  focusProductTargets: {
    productId: string;
    productName: string;
    targetQty: number;
    achievedQty: number;
  }[];
}

export interface IncentiveSlab {
  minPercentage: number;
  maxPercentage: number;
  incentivePercentage: number;
  bonusAmount?: number;
}

export interface IncentiveCalculation {
  employeeId: string;
  employeeName: string;
  month: string;
  target: number;
  achievement: number;
  achievementPercentage: number;
  baseIncentive: number;
  focusProductBonus: number;
  starBonus: number;
  totalIncentive: number;
  rank: number;
  badge: 'crown' | 'gold' | 'silver' | 'bronze' | 'none';
}

export interface PrimaryOrder {
  id: string;
  orderNumber: string;
  stockistId: string;
  stockistName: string;
  orderDate: string;
  items: {
    productId: string;
    productName: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }[];
  subtotal: number;
  gstAmount: number;
  totalAmount: number;
  status: 'pending' | 'dispatched' | 'delivered' | 'cancelled';
  remarks?: string;
}
