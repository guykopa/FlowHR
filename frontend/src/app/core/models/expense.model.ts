export type ExpenseStatus = 'DRAFT' | 'SUBMITTED' | 'APPROVED' | 'REJECTED' | 'EXPORTED';
export type ExpenseCategory = 'TRAVEL' | 'ACCOMMODATION' | 'MEALS' | 'EQUIPMENT' | 'TRAINING' | 'OTHER';

export interface ExpenseLine {
  id: string;
  description: string;
  amount: number;
  category: ExpenseCategory;
  date: string;
}

export interface ExpenseReport {
  id: string;
  employeeId: string;
  title: string;
  description?: string;
  totalAmount: number;
  status: ExpenseStatus;
  month: number;
  year: number;
  submittedAt?: string;
  lines: ExpenseLine[];
}

export interface CreateExpenseReportRequest {
  title: string;
  description?: string;
  employeeId: string;
  month: number;
  year: number;
  lines: { description: string; amount: number; category: ExpenseCategory; date: string }[];
}
