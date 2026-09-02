// HR and Employee Management Types

export type LeaveType = 'casual' | 'sick' | 'earned' | 'unpaid';
export type LeaveStatus = 'pending' | 'approved' | 'rejected';
export type DocumentType = 'aadhaar' | 'pan' | 'license' | 'driving_license' | 'qualification' | 'other';

export interface Employee {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  designation: string;
  department: string;
  hq: string;
  territory: string;
  region?: string;
  reportingManager: string;
  reportingManagerId: string;
  joiningDate: string;
  dateOfBirth?: string;
  address?: string;
  emergencyContact?: string;
  isActive: boolean;
  avatar?: string;
}

export interface LeaveBalance {
  employeeId: string;
  casual: number;
  sick: number;
  earned: number;
  year: number;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  leaveType: LeaveType;
  fromDate: string;
  toDate: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  appliedDate: string;
  approvedBy?: string;
  approvedDate?: string;
  rejectionReason?: string;
}

export interface Document {
  id: string;
  employeeId: string;
  type: DocumentType;
  name: string;
  url: string;
  uploadedDate: string;
}

export interface Attendance {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  checkIn?: string;
  checkOut?: string;
  workingHours?: number;
  status: 'present' | 'absent' | 'half-day' | 'on-leave' | 'holiday';
  location?: GeoLocation;
  selfieUrl?: string;
  remarks?: string;
}

export interface GeoLocation {
  latitude: number;
  longitude: number;
  accuracy?: number;
  address?: string;
  timestamp: string;
}
