export type LeaveType = 'ANNUAL' | 'SICK' | 'PARENTAL' | 'UNPAID' | 'OTHER';
export type LeaveStatus = 'PENDING_BALANCE_CHECK' | 'PENDING_MANAGER_APPROVAL' | 'PENDING_HR_VALIDATION' | 'APPROVED' | 'REJECTED';

export interface LeaveRequest {
  id: string;
  employeeId: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  daysRequested: number;
  reason?: string;
  status: LeaveStatus;
  rejectionReason?: string;
  createdAt: string;
}

export interface LeaveBalance {
  employeeId: string;
  annualRemaining: number;
  annualTotal: number;
  sickRemaining: number;
  sickTotal: number;
  year: number;
}

export interface CreateLeaveRequest {
  employeeId: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  reason?: string;
}
