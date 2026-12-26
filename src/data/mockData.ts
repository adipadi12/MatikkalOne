// Matikkal One - Core Data
// This file exports the base data arrays. In production, populate these
// from your backend API. The app falls back to these when localStorage
// is empty, so keeping them empty means new installations start clean.

import type { User } from '../types/auth';
import type { Employee } from '../types/hr';
import type { Product } from '../types/sales';

// ============= PRODUCTS =============
// Add your product catalogue here, or load from API.
export const products: Product[] = [];

// ============= USERS =============
// Each user needs: id, name, email, phone, role, designation, isActive.
// Roles: 'admin' | 'mr' | 'asm' | 'rsm' | 'stockist' | 'hr'
export const users: User[] = [];

// ============= EMPLOYEES =============
// Employee records for the HR module.
export const employees: Employee[] = [];
