import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { catchError, of } from 'rxjs';
import { EmployeeApiService } from '../../core/http/employee.service';
import { LeaveApiService } from '../../core/http/leave.service';
import { ExpenseApiService } from '../../core/http/expense.service';
import { LeaveRequest } from '../../core/models/leave.model';
import { ExpenseReport } from '../../core/models/expense.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, RouterLink,
    MatCardModule, MatIconModule, MatButtonModule,
    MatTableModule, MatProgressSpinnerModule,
  ],
  template: `
    <div class="page-header"><h1>Dashboard</h1></div>

    <div class="stat-cards">
      <mat-card class="stat-card mat-elevation-z2">
        <mat-icon style="font-size:36px;height:36px;width:36px;color:#3f51b5">people</mat-icon>
        <div class="stat-number">{{ totalEmployees ?? '…' }}</div>
        <div class="stat-label">Employés actifs</div>
      </mat-card>
      <mat-card class="stat-card mat-elevation-z2">
        <mat-icon style="font-size:36px;height:36px;width:36px;color:#ff9800">pending_actions</mat-icon>
        <div class="stat-number">{{ pendingLeaves ?? '…' }}</div>
        <div class="stat-label">Congés en attente</div>
      </mat-card>
      <mat-card class="stat-card mat-elevation-z2">
        <mat-icon style="font-size:36px;height:36px;width:36px;color:#f44336">receipt_long</mat-icon>
        <div class="stat-number">{{ pendingExpenses ?? '…' }}</div>
        <div class="stat-label">Notes de frais en attente</div>
      </mat-card>
      <mat-card class="stat-card mat-elevation-z2" style="cursor:pointer" routerLink="/employees">
        <mat-icon style="font-size:36px;height:36px;width:36px;color:#4caf50">group_add</mat-icon>
        <div class="stat-number" style="font-size:20px;margin-top:12px">Gérer</div>
        <div class="stat-label">les employés</div>
      </mat-card>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
      <mat-card class="mat-elevation-z2">
        <mat-card-header style="display:flex;align-items:center">
          <mat-card-title>Congés récents</mat-card-title>
          <span class="spacer"></span>
          <a mat-button routerLink="/leaves" color="primary">Voir tout</a>
        </mat-card-header>
        <mat-card-content>
          <table mat-table [dataSource]="recentLeaves" style="width:100%">
            <ng-container matColumnDef="type">
              <th mat-header-cell *matHeaderCellDef>Type</th>
              <td mat-cell *matCellDef="let l">{{ typeLabel(l.type) }}</td>
            </ng-container>
            <ng-container matColumnDef="dates">
              <th mat-header-cell *matHeaderCellDef>Période</th>
              <td mat-cell *matCellDef="let l">{{ l.startDate | date:'dd/MM' }} → {{ l.endDate | date:'dd/MM/yy' }}</td>
            </ng-container>
            <ng-container matColumnDef="status">
              <th mat-header-cell *matHeaderCellDef>Statut</th>
              <td mat-cell *matCellDef="let l">
                <span [class]="'status-chip status-' + l.status">{{ statusLabel(l.status) }}</span>
              </td>
            </ng-container>
            <tr mat-header-row *matHeaderRowDef="['type','dates','status']"></tr>
            <tr mat-row *matRowDef="let row; columns: ['type','dates','status']"></tr>
          </table>
          <p *ngIf="recentLeaves.length === 0" style="padding:16px;color:#757575;text-align:center">Aucun congé</p>
        </mat-card-content>
      </mat-card>

      <mat-card class="mat-elevation-z2">
        <mat-card-header style="display:flex;align-items:center">
          <mat-card-title>Notes de frais récentes</mat-card-title>
          <span class="spacer"></span>
          <a mat-button routerLink="/expenses" color="primary">Voir tout</a>
        </mat-card-header>
        <mat-card-content>
          <table mat-table [dataSource]="recentExpenses" style="width:100%">
            <ng-container matColumnDef="title">
              <th mat-header-cell *matHeaderCellDef>Titre</th>
              <td mat-cell *matCellDef="let e">{{ e.title }}</td>
            </ng-container>
            <ng-container matColumnDef="amount">
              <th mat-header-cell *matHeaderCellDef>Montant</th>
              <td mat-cell *matCellDef="let e">{{ e.totalAmount | currency:'EUR':'symbol':'1.2-2' }}</td>
            </ng-container>
            <ng-container matColumnDef="status">
              <th mat-header-cell *matHeaderCellDef>Statut</th>
              <td mat-cell *matCellDef="let e">
                <span [class]="'status-chip status-' + e.status">{{ e.status }}</span>
              </td>
            </ng-container>
            <tr mat-header-row *matHeaderRowDef="['title','amount','status']"></tr>
            <tr mat-row *matRowDef="let row; columns: ['title','amount','status']"></tr>
          </table>
          <p *ngIf="recentExpenses.length === 0" style="padding:16px;color:#757575;text-align:center">Aucune note de frais</p>
        </mat-card-content>
      </mat-card>
    </div>
  `,
})
export class DashboardComponent implements OnInit {
  totalEmployees: number | null = null;
  pendingLeaves: number | null = null;
  pendingExpenses: number | null = null;
  recentLeaves: LeaveRequest[] = [];
  recentExpenses: ExpenseReport[] = [];

  constructor(
    private employeeApi: EmployeeApiService,
    private leaveApi: LeaveApiService,
    private expenseApi: ExpenseApiService,
  ) {}

  ngOnInit(): void {
    this.employeeApi.getEmployees(0, 1).pipe(catchError(() => of(null))).subscribe(r => {
      this.totalEmployees = r?.totalElements ?? 0;
    });
    this.leaveApi.getPendingRequests().pipe(catchError(() => of([]))).subscribe(r => {
      this.pendingLeaves = r.length;
      this.recentLeaves = r.slice(0, 5);
    });
    this.expenseApi.getReports().pipe(catchError(() => of([]))).subscribe(r => {
      this.pendingExpenses = r.filter(e => e.status === 'SUBMITTED').length;
      this.recentExpenses = r.slice(0, 5);
    });
  }

  typeLabel(t: string): string {
    const m: Record<string, string> = { ANNUAL: 'Annuel', SICK: 'Maladie', PARENTAL: 'Parental', UNPAID: 'Non payé', OTHER: 'Autre' };
    return m[t] ?? t;
  }

  statusLabel(s: string): string {
    const m: Record<string, string> = {
      PENDING_BALANCE_CHECK: 'Vérif.', PENDING_MANAGER_APPROVAL: 'Manager',
      PENDING_HR_VALIDATION: 'RH', APPROVED: 'Approuvé', REJECTED: 'Refusé',
    };
    return m[s] ?? s;
  }
}
