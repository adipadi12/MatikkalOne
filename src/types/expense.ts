// Expense Management Types

export type ExpenseCategory =
  | 'daily_allowance_hq'
  | 'daily_allowance_exhq'
  | 'daily_allowance_outstation'
  | 'travel_allowance_fare'
  | 'travel_allowance_fuel'
  | 'hotel_lodging'
  | 'toll_parking'
  | 'doctor_engagement'
  | 'promotional_event'
  | 'courier_postage'
  | 'miscellaneous';

export type ExpenseApprovalStatus =
  | 'draft'
  | 'submitted'
  | 'manager_approved'
  | 'manager_rejected'
  | 'accounts_approved'
  | 'accounts_rejected'
  | 'settled';

export interface ExpenseItem {
  id: string;
  date: string;
  category: ExpenseCategory;
  description: string;
  amount: number;
  fromLocation?: string;
  toLocation?: string;
  kilometers?: number;
  ratePerKm?: number;
  billReceiptUrl?: string;
  billNumber?: string;
}

export interface ExpenseClaim {
  id: string;
  claimNumber: string;
  employeeId: string;
  employeeName: string;
  designation: string;
  territory: string;
  month: string; // e.g. "September 2026"
  startDate: string;
  endDate: string;
  items: ExpenseItem[];
  totalAmount: number;
  status: ExpenseApprovalStatus;

  // Manager Approval Level (Tier 1)
  managerId?: string;
  managerName?: string;
  managerApprovedDate?: string;
  managerRemarks?: string;
  managerApprovedAmount?: number;

  // Accounts Approval Level (Tier 2)
  accountsId?: string;
  accountsName?: string;
  accountsApprovedDate?: string;
  accountsRemarks?: string;
  accountsApprovedAmount?: number;
  settlementDate?: string;
  paymentReferenceUtr?: string;

  createdAt: string;
}
