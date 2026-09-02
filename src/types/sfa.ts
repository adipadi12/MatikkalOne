// Sales Force Automation (SFA) Types

export type DoctorCategory = 'A' | 'B' | 'C';
export type SpecialtyType =
  | 'Kayachikitsa'
  | 'Panchakarma'
  | 'Shalya Tantra'
  | 'Shalakya Tantra'
  | 'Prasuti & Stri Roga'
  | 'Kaumarbhritya'
  | 'General Ayurvedic Physician'
  | 'Ayurvedic MD'
  | 'Integrated Medicine';

export interface Doctor {
  id: string;
  name: string;
  qualification: string;
  specialty: SpecialtyType;
  clinicName: string;
  address: string;
  city: string;
  territory: string;
  phone: string;
  email?: string;
  category: DoctorCategory;
  potentialValueMonthly: number; // in INR
  currentMonthlyPrescription: number; // in INR
  lastVisitDate?: string;
  nextFollowUpDate?: string;
  productsDiscussed: string[];
  conversionStatus: 'prospect' | 'sample_given' | 'trial_prescriber' | 'loyal_prescriber';
  assignedMrId: string;
  assignedMrName: string;
  isActive: boolean;
  latitude?: number;
  longitude?: number;
  notes?: string;
}

export interface Chemist {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  territory: string;
  drugLicenseNo: string;
  gstin?: string;
  linkedStockistId: string;
  linkedStockistName: string;
  monthlyPurchaseAvg: number; // in INR
  availableProducts: string[];
  lastOrderDate?: string;
  assignedMrId: string;
  assignedMrName: string;
  isActive: boolean;
  latitude?: number;
  longitude?: number;
}

export interface TourPlan {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  dayOfWeek: string;
  routeTitle: string;
  territory: string;
  plannedDoctors: string[];
  plannedChemists: string[];
  plannedStockists: string[];
  status: 'draft' | 'submitted' | 'approved' | 'rejected';
  approvedBy?: string;
  remarks?: string;
}

export interface DprProductItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  freeQuantity?: number;
  totalAmount: number;
}

export interface DprSampleItem {
  productId: string;
  productName: string;
  quantity: number;
  doctorName: string;
}

export interface Dpr {
  id: string;
  date: string;
  employeeId: string;
  employeeName: string;
  territory: string;
  headquarters: string;
  doctorsVisited: {
    doctorId: string;
    doctorName: string;
    clinicName: string;
    productsDiscussed: string[];
    samplesGiven: string[];
    feedback?: string;
    pobBooked?: number;
    visitTime: string;
  }[];
  chemistsVisited: {
    chemistId: string;
    chemistName: string;
    pobAmount: number;
    stockChecked: boolean;
    remarks?: string;
    visitTime: string;
  }[];
  stockistsVisited: {
    stockistId: string;
    stockistName: string;
    ordersBooked: number;
    paymentCollected: number;
    remarks?: string;
    visitTime: string;
  }[];
  bookedProducts: DprProductItem[];
  distributedSamples: DprSampleItem[];
  totalSalesAmount: number;
  totalPobAmount: number;
  totalPaymentCollected: number;
  promotionalActivity: string;
  marketFeedback: string;
  competitorActivity?: string;
  nextDayPlan: {
    route: string;
    targetDoctors: number;
    targetChemists: number;
    targetSales: number;
  };
  status: 'draft' | 'submitted' | 'approved' | 'revision_requested';
  reviewedBy?: string;
  reviewedDate?: string;
  managerRemarks?: string;
  createdAt: string;
}
