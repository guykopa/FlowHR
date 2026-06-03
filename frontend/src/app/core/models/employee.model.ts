export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
  hireDate: string;
  active: boolean;
  departmentId?: string;
  departmentName?: string;
  createdAt: string;
}

export interface Department {
  id: string;
  name: string;
  description?: string;
  employeeCount: number;
}

export interface PagedResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface CreateEmployeeRequest {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
  hireDate: string;
  departmentId?: string;
}
