// User types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: "Admin" | "User";
  createdAt?: Date;
  updatedAt?: Date;
}

// Customer types
export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  address?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Loan types
export interface Loan {
  id: string;
  customerId: string;
  principalAmount: number;
  interestRate: number;
  termMonths: number;
  startDate: Date;
  status: "Active" | "Paid Off" | "Default" | "Pending";
  monthlyPayment: number;
  remainingBalance: number;
  createdAt: Date;
  updatedAt: Date;
}

// Payment types
export interface Payment {
  id: string;
  loanId: string;
  amount: number;
  paymentDate: Date;
  principalPaid: number;
  interestPaid: number;
  remainingBalance: number;
  paymentMethod?: string;
  notes?: string;
  createdAt: Date;
}

// Loan Adjustment types
export interface LoanAdjustment {
  id: string;
  loanId: string;
  adjustmentType: "Interest Rate Change" | "Principal Adjustment" | "Term Extension" | "Other";
  amount: number;
  reason: string;
  effectiveDate: Date;
  createdBy: string;
  createdAt: Date;
}

// Loan Attachment types
export interface LoanAttachment {
  id: string;
  loanId: string;
  fileName: string;
  fileUrl: string;
  fileType: string;
  fileSize: number;
  description?: string;
  uploadedBy: string;
  uploadedAt: Date;
}

// Interest Log types
export interface InterestLog {
  id: string;
  loanId: string;
  calculationDate: Date;
  interestAmount: number;
  principalBalance: number;
  interestRate: number;
  daysAccrued: number;
  createdAt: Date;
}

// API Response types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}
