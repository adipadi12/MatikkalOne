// Matikkal One - Extended Data (Doctors, Chemists, Stockists, Targets, Attendance, Leave)
// Populate from your backend API in production.

import type { Doctor, Chemist } from '../types/sfa';
import type { Stockist, Target } from '../types/sales';
import type { Attendance, LeaveRequest, LeaveBalance } from '../types/hr';

// ============= DOCTORS =============
export const doctors: Doctor[] = [];

// ============= CHEMISTS =============
export const chemists: Chemist[] = [];

// ============= STOCKISTS =============
export const stockists: Stockist[] = [];

// ============= ATTENDANCE =============
export const attendanceRecords: Attendance[] = [];

// ============= LEAVE BALANCES =============
export const leaveBalances: LeaveBalance[] = [];

// ============= LEAVE REQUESTS =============
export const leaveRequests: LeaveRequest[] = [];

// ============= TARGETS =============
export const targets: Target[] = [];
