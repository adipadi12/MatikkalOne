// User Roles and Authentication Types

export type UserRole = 'admin' | 'mr' | 'asm' | 'rsm' | 'stockist' | 'hr';

export interface User {
  id: string;
  employeeId?: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  designation: string;
  hq?: string;
  territory?: string;
  region?: string;
  reportingTo?: string;
  avatar?: string;
  isActive: boolean;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  token?: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}
