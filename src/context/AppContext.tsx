import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Doctor, Chemist, Dpr, TourPlan } from '../types/sfa';
import type { Attendance, LeaveRequest, Employee } from '../types/hr';
import type { ExpenseClaim } from '../types/expense';
import type { Product, Stockist, Target, StockistInventoryItem } from '../types/sales';
import {
  doctors as initialDoctors,
  chemists as initialChemists,
  dprRecords as initialDprs,
  tourPlans as initialTourPlans,
  attendanceRecords as initialAttendance,
  leaveRequests as initialLeaves,
  expenseClaims as initialExpenses,
  employees as initialEmployees,
  products as initialProducts,
  stockists as initialStockists,
  targets as initialTargets,
  stockistInventory as initialInventory
} from '../data';
import { storage } from '../data/storage';

interface AppContextType {
  // SFA
  doctors: Doctor[];
  chemists: Chemist[];
  dprs: Dpr[];
  tourPlans: TourPlan[];
  addDoctor: (doctor: Doctor) => void;
  updateDoctor: (id: string, doctor: Partial<Doctor>) => void;
  addChemist: (chemist: Chemist) => void;
  updateChemist: (id: string, chemist: Partial<Chemist>) => void;
  addDpr: (dpr: Dpr) => void;
  updateDprStatus: (id: string, status: Dpr['status'], remarks?: string, reviewer?: string) => void;
  addTourPlan: (plan: TourPlan) => void;

  // HR
  employees: Employee[];
  attendance: Attendance[];
  leaveRequests: LeaveRequest[];
  addAttendance: (record: Attendance) => void;
  addLeaveRequest: (request: LeaveRequest) => void;
  updateLeaveStatus: (id: string, status: LeaveRequest['status'], reviewer?: string, remarks?: string) => void;
  addEmployee: (employee: Employee) => void;

  // Expense
  expenses: ExpenseClaim[];
  addExpense: (expense: ExpenseClaim) => void;
  updateExpenseStatus: (
    id: string,
    status: ExpenseClaim['status'],
    approverRole: 'manager' | 'accounts',
    approverName: string,
    remarks?: string,
    approvedAmount?: number,
    utr?: string
  ) => void;

  // Products & Stockists
  products: Product[];
  stockists: Stockist[];
  inventory: StockistInventoryItem[];
  targets: Target[];
  updateInventoryStock: (id: string, newStock: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // State initialization with localStorage fallback to mock data
  const [doctors, setDoctors] = useState<Doctor[]>(() => {
    const saved = storage.getDoctors();
    return saved && saved.length > 0 ? saved : initialDoctors;
  });

  const [chemists, setChemists] = useState<Chemist[]>(() => {
    const saved = storage.getChemists();
    return saved && saved.length > 0 ? saved : initialChemists;
  });

  const [dprs, setDprs] = useState<Dpr[]>(() => {
    const saved = storage.getDprRecords();
    return saved && saved.length > 0 ? saved : initialDprs;
  });

  const [tourPlans, setTourPlans] = useState<TourPlan[]>(() => {
    const saved = storage.getTourPlans();
    return saved && saved.length > 0 ? saved : initialTourPlans;
  });

  const [attendance, setAttendance] = useState<Attendance[]>(() => {
    const saved = storage.getAttendance();
    return saved && saved.length > 0 ? saved : initialAttendance;
  });

  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>(() => {
    const saved = storage.getLeaveRequests();
    return saved && saved.length > 0 ? saved : initialLeaves;
  });

  const [expenses, setExpenses] = useState<ExpenseClaim[]>(() => {
    const saved = storage.getExpenseClaims();
    return saved && saved.length > 0 ? saved : initialExpenses;
  });

  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [products] = useState<Product[]>(initialProducts);
  const [stockists] = useState<Stockist[]>(initialStockists);
  const [inventory, setInventory] = useState<StockistInventoryItem[]>(initialInventory);
  const [targets] = useState<Target[]>(() => {
    const saved = storage.getTargets();
    return saved && saved.length > 0 ? saved : initialTargets;
  });

  // Sync state to LocalStorage
  useEffect(() => {
    storage.setDoctors(doctors);
  }, [doctors]);

  useEffect(() => {
    storage.setChemists(chemists);
  }, [chemists]);

  useEffect(() => {
    storage.setDprRecords(dprs);
  }, [dprs]);

  useEffect(() => {
    storage.setTourPlans(tourPlans);
  }, [tourPlans]);

  useEffect(() => {
    storage.setAttendance(attendance);
  }, [attendance]);

  useEffect(() => {
    storage.setLeaveRequests(leaveRequests);
  }, [leaveRequests]);

  useEffect(() => {
    storage.setExpenseClaims(expenses);
  }, [expenses]);

  // Handler functions
  const addDoctor = (doctor: Doctor) => {
    setDoctors(prev => [doctor, ...prev]);
  };

  const updateDoctor = (id: string, updatedFields: Partial<Doctor>) => {
    setDoctors(prev => prev.map(d => (d.id === id ? { ...d, ...updatedFields } : d)));
  };

  const addChemist = (chemist: Chemist) => {
    setChemists(prev => [chemist, ...prev]);
  };

  const updateChemist = (id: string, updatedFields: Partial<Chemist>) => {
    setChemists(prev => prev.map(c => (c.id === id ? { ...c, ...updatedFields } : c)));
  };

  const addDpr = (dpr: Dpr) => {
    setDprs(prev => [dpr, ...prev]);
  };

  const updateDprStatus = (id: string, status: Dpr['status'], remarks?: string, reviewer?: string) => {
    setDprs(prev =>
      prev.map(d =>
        d.id === id
          ? {
              ...d,
              status,
              managerRemarks: remarks || d.managerRemarks,
              reviewedBy: reviewer || d.reviewedBy,
              reviewedDate: new Date().toISOString()
            }
          : d
      )
    );
  };

  const addTourPlan = (plan: TourPlan) => {
    setTourPlans(prev => [plan, ...prev]);
  };

  const addAttendance = (record: Attendance) => {
    setAttendance(prev => {
      // Check if attendance already exists for this employee and date
      const index = prev.findIndex(a => a.employeeId === record.employeeId && a.date === record.date);
      if (index >= 0) {
        const updated = [...prev];
        updated[index] = record;
        return updated;
      }
      return [record, ...prev];
    });
  };

  const addLeaveRequest = (request: LeaveRequest) => {
    setLeaveRequests(prev => [request, ...prev]);
  };

  const updateLeaveStatus = (id: string, status: LeaveRequest['status'], reviewer?: string, remarks?: string) => {
    setLeaveRequests(prev =>
      prev.map(l =>
        l.id === id
          ? {
              ...l,
              status,
              approvedBy: reviewer,
              approvedDate: new Date().toISOString().split('T')[0],
              rejectionReason: status === 'rejected' ? remarks : undefined
            }
          : l
      )
    );
  };

  const addEmployee = (employee: Employee) => {
    setEmployees(prev => [...prev, employee]);
  };

  const addExpense = (expense: ExpenseClaim) => {
    setExpenses(prev => [expense, ...prev]);
  };

  const updateExpenseStatus = (
    id: string,
    status: ExpenseClaim['status'],
    approverRole: 'manager' | 'accounts',
    approverName: string,
    remarks?: string,
    approvedAmount?: number,
    utr?: string
  ) => {
    setExpenses(prev =>
      prev.map(exp => {
        if (exp.id !== id) return exp;

        if (approverRole === 'manager') {
          return {
            ...exp,
            status,
            managerName: approverName,
            managerApprovedDate: new Date().toISOString().split('T')[0],
            managerRemarks: remarks,
            managerApprovedAmount: approvedAmount ?? exp.totalAmount
          };
        } else {
          return {
            ...exp,
            status,
            accountsName: approverName,
            accountsApprovedDate: new Date().toISOString().split('T')[0],
            accountsRemarks: remarks,
            accountsApprovedAmount: approvedAmount ?? exp.managerApprovedAmount ?? exp.totalAmount,
            paymentReferenceUtr: utr,
            settlementDate: status === 'accounts_approved' ? new Date().toISOString().split('T')[0] : undefined
          };
        }
      })
    );
  };

  const updateInventoryStock = (id: string, newStock: number) => {
    setInventory(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              closingStock: newStock,
              isLowStock: newStock <= item.lowStockThreshold
            }
          : item
      )
    );
  };

  return (
    <AppContext.Provider
      value={{
        doctors,
        chemists,
        dprs,
        tourPlans,
        addDoctor,
        updateDoctor,
        addChemist,
        updateChemist,
        addDpr,
        updateDprStatus,
        addTourPlan,
        employees,
        attendance,
        leaveRequests,
        addAttendance,
        addLeaveRequest,
        updateLeaveStatus,
        addEmployee,
        expenses,
        addExpense,
        updateExpenseStatus,
        products,
        stockists,
        inventory,
        targets,
        updateInventoryStock
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
