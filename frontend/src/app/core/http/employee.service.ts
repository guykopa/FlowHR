import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee, Department, PagedResponse, CreateEmployeeRequest } from '../models/employee.model';

@Injectable({ providedIn: 'root' })
export class EmployeeApiService {
  private api = '/api/employees';

  constructor(private http: HttpClient) {}

  getEmployees(page = 0, size = 20): Observable<PagedResponse<Employee>> {
    return this.http.get<PagedResponse<Employee>>(this.api, { params: { page, size } });
  }

  getEmployee(id: string): Observable<Employee> {
    return this.http.get<Employee>(`${this.api}/${id}`);
  }

  createEmployee(req: CreateEmployeeRequest): Observable<Employee> {
    return this.http.post<Employee>(this.api, req);
  }

  updateEmployee(id: string, req: Partial<CreateEmployeeRequest>): Observable<Employee> {
    return this.http.put<Employee>(`${this.api}/${id}`, req);
  }

  deleteEmployee(id: string): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }

  getDepartments(): Observable<Department[]> {
    return this.http.get<Department[]>('/api/departments');
  }
}
