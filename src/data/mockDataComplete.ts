// Matikkal One - Complete Data (DPRs, Expenses, Tour Plans, Stockist Inventory, Incentives)
// Populate from your backend API in production.

import type { Dpr, TourPlan } from '../types/sfa';
import type { ExpenseClaim } from '../types/expense';
import type { StockistInventoryItem, IncentiveCalculation } from '../types/sales';

// ============= STOCKIST INVENTORY =============
export const stockistInventory: StockistInventoryItem[] = [];

// ============= TOUR PLANS =============
export const tourPlans: TourPlan[] = [];

// ============= DPR (Daily Performance Reports) =============
export const dprRecords: Dpr[] = [];

// ============= EXPENSE CLAIMS =============
export const expenseClaims: ExpenseClaim[] = [];

// ============= INCENTIVE CALCULATIONS & LEADERBOARD =============
export const leaderboardData: IncentiveCalculation[] = [];
