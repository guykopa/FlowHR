import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ExpenseReport, CreateExpenseReportRequest } from '../models/expense.model';

@Injectable({ providedIn: 'root' })
export class ExpenseApiService {
  private api = '/api/expense-reports';

  constructor(private http: HttpClient) {}

  getReports(): Observable<ExpenseReport[]> {
    return this.http.get<ExpenseReport[]>(this.api);
  }

  getReport(id: string): Observable<ExpenseReport> {
    return this.http.get<ExpenseReport>(`${this.api}/${id}`);
  }

  createReport(req: CreateExpenseReportRequest): Observable<ExpenseReport> {
    return this.http.post<ExpenseReport>(this.api, req);
  }

  approve(id: string): Observable<ExpenseReport> {
    return this.http.post<ExpenseReport>(`${this.api}/${id}/approve`, {});
  }

  reject(id: string, reason: string): Observable<ExpenseReport> {
    return this.http.post<ExpenseReport>(`${this.api}/${id}/reject`, { reason });
  }

  triggerExport(month: number, year: number): Observable<string> {
    return this.http.post(`/api/batch/export`, null, { params: { month, year }, responseType: 'text' });
  }
}
