// LocalStorage utilities for data persistence

const STORAGE_KEYS = {
  AUTH_USER: 'matikkal_auth_user',
  AUTH_TOKEN: 'matikkal_auth_token',
  DPR_RECORDS: 'matikkal_dpr_records',
  DOCTORS: 'matikkal_doctors',
  CHEMISTS: 'matikkal_chemists',
  ATTENDANCE: 'matikkal_attendance',
  LEAVE_REQUESTS: 'matikkal_leave_requests',
  EXPENSE_CLAIMS: 'matikkal_expense_claims',
  TOUR_PLANS: 'matikkal_tour_plans',
  TARGETS: 'matikkal_targets',
};

export const storage = {
  // Generic get/set with JSON parsing
  get<T>(key: string, defaultValue: T): T {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Error reading from localStorage key "${key}":`, error);
      return defaultValue;
    }
  },

  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error writing to localStorage key "${key}":`, error);
    }
  },

  remove(key: string): void {
    localStorage.removeItem(key);
  },

  clear(): void {
    localStorage.clear();
  },

  // Specific accessors
  getAuthUser() {
    return this.get(STORAGE_KEYS.AUTH_USER, null);
  },

  setAuthUser(user: any) {
    this.set(STORAGE_KEYS.AUTH_USER, user);
  },

  clearAuth() {
    this.remove(STORAGE_KEYS.AUTH_USER);
    this.remove(STORAGE_KEYS.AUTH_TOKEN);
  },

  getDprRecords() {
    return this.get(STORAGE_KEYS.DPR_RECORDS, []);
  },

  setDprRecords(records: any[]) {
    this.set(STORAGE_KEYS.DPR_RECORDS, records);
  },

  getDoctors() {
    return this.get(STORAGE_KEYS.DOCTORS, []);
  },

  setDoctors(doctors: any[]) {
    this.set(STORAGE_KEYS.DOCTORS, doctors);
  },

  getChemists() {
    return this.get(STORAGE_KEYS.CHEMISTS, []);
  },

  setChemists(chemists: any[]) {
    this.set(STORAGE_KEYS.CHEMISTS, chemists);
  },

  getAttendance() {
    return this.get(STORAGE_KEYS.ATTENDANCE, []);
  },

  setAttendance(attendance: any[]) {
    this.set(STORAGE_KEYS.ATTENDANCE, attendance);
  },

  getLeaveRequests() {
    return this.get(STORAGE_KEYS.LEAVE_REQUESTS, []);
  },

  setLeaveRequests(requests: any[]) {
    this.set(STORAGE_KEYS.LEAVE_REQUESTS, requests);
  },

  getExpenseClaims() {
    return this.get(STORAGE_KEYS.EXPENSE_CLAIMS, []);
  },

  setExpenseClaims(claims: any[]) {
    this.set(STORAGE_KEYS.EXPENSE_CLAIMS, claims);
  },

  getTourPlans() {
    return this.get(STORAGE_KEYS.TOUR_PLANS, []);
  },

  setTourPlans(plans: any[]) {
    this.set(STORAGE_KEYS.TOUR_PLANS, plans);
  },

  getTargets() {
    return this.get(STORAGE_KEYS.TARGETS, []);
  },

  setTargets(targets: any[]) {
    this.set(STORAGE_KEYS.TARGETS, targets);
  },
};
