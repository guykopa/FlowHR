import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LeaveRequest, LeaveBalance, CreateLeaveRequest } from '../models/leave.model';

@Injectable({ providedIn: 'root' })
export class LeaveApiService {
  private api = '/api/leave-requests';

  constructor(private http: HttpClient) {}

  getLeaveRequests(): Observable<LeaveRequest[]> {
    return this.http.get<LeaveRequest[]>(this.api);
  }

  getLeaveRequest(id: string): Observable<LeaveRequest> {
    return this.http.get<LeaveRequest>(`${this.api}/${id}`);
  }

  createLeaveRequest(req: CreateLeaveRequest): Observable<LeaveRequest> {
    return this.http.post<LeaveRequest>(this.api, req);
  }

  getPendingRequests(): Observable<LeaveRequest[]> {
    return this.http.get<LeaveRequest[]>(`${this.api}/pending`);
  }

  approve(id: string, comment?: string): Observable<LeaveRequest> {
    return this.http.post<LeaveRequest>(`${this.api}/${id}/approve`, { comment });
  }

  reject(id: string, comment?: string): Observable<LeaveRequest> {
    return this.http.post<LeaveRequest>(`${this.api}/${id}/reject`, { comment });
  }

  getLeaveBalance(employeeId: string): Observable<LeaveBalance> {
    return this.http.get<LeaveBalance>(`/api/leave-balances/${employeeId}`);
  }
}
