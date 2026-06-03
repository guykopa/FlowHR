import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { LeaveApiService } from '../../core/http/leave.service';
import { LeaveRequest } from '../../core/models/leave.model';
import { ConfirmDialogComponent, ConfirmDialogData } from '../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-leave-list',
  standalone: true,
  imports: [
    CommonModule, RouterLink,
    MatTableModule, MatCardModule, MatButtonModule,
    MatIconModule, MatProgressSpinnerModule, MatTooltipModule,
    MatSnackBarModule, MatTabsModule, MatDialogModule,
  ],
  template: `
    <div class="page-header">
      <h1>Demandes de congés</h1>
      <a mat-raised-button color="primary" routerLink="/leaves/new">
        <mat-icon>add</mat-icon> Nouvelle demande
      </a>
    </div>

    <div *ngIf="loading" style="display:flex;justify-content:center;padding:64px">
      <mat-spinner diameter="40"></mat-spinner>
    </div>

    <mat-card class="mat-elevation-z2" *ngIf="!loading">
      <mat-tab-group>
        <mat-tab [label]="'En attente (' + pending.length + ')'">
          <div class="table-container" style="padding:16px">
            <table mat-table [dataSource]="pending" style="width:100%">
              <ng-container matColumnDef="employeeId">
                <th mat-header-cell *matHeaderCellDef>Employé (ID)</th>
                <td mat-cell *matCellDef="let l">{{ l.employeeId | slice:0:8 }}…</td>
              </ng-container>
              <ng-container matColumnDef="type">
                <th mat-header-cell *matHeaderCellDef>Type</th>
                <td mat-cell *matCellDef="let l">{{ typeLabel(l.type) }}</td>
              </ng-container>
              <ng-container matColumnDef="dates">
                <th mat-header-cell *matHeaderCellDef>Période</th>
                <td mat-cell *matCellDef="let l">{{ l.startDate | date:'dd/MM/yy' }} → {{ l.endDate | date:'dd/MM/yy' }}</td>
              </ng-container>
              <ng-container matColumnDef="days">
                <th mat-header-cell *matHeaderCellDef>Jours</th>
                <td mat-cell *matCellDef="let l">{{ l.daysRequested }}</td>
              </ng-container>
              <ng-container matColumnDef="status">
                <th mat-header-cell *matHeaderCellDef>Statut</th>
                <td mat-cell *matCellDef="let l">
                  <span [class]="'status-chip status-' + l.status">{{ statusLabel(l.status) }}</span>
                </td>
              </ng-container>
              <ng-container matColumnDef="actions">
                <th mat-header-cell *matHeaderCellDef>Actions</th>
                <td mat-cell *matCellDef="let l" class="action-col">
                  <button mat-icon-button color="primary" (click)="approve(l)" matTooltip="Approuver">
                    <mat-icon>check_circle</mat-icon>
                  </button>
                  <button mat-icon-button color="warn" (click)="reject(l)" matTooltip="Refuser">
                    <mat-icon>cancel</mat-icon>
                  </button>
                </td>
              </ng-container>
              <tr mat-header-row *matHeaderRowDef="pendingCols"></tr>
              <tr mat-row *matRowDef="let row; columns: pendingCols"></tr>
              <tr *matNoDataRow>
                <td [attr.colspan]="pendingCols.length" style="padding:32px;text-align:center;color:#757575">
                  Aucune demande en attente
                </td>
              </tr>
            </table>
          </div>
        </mat-tab>

        <mat-tab [label]="'Toutes (' + all.length + ')'">
          <div class="table-container" style="padding:16px">
            <table mat-table [dataSource]="all" style="width:100%">
              <ng-container matColumnDef="type">
                <th mat-header-cell *matHeaderCellDef>Type</th>
                <td mat-cell *matCellDef="let l">{{ typeLabel(l.type) }}</td>
              </ng-container>
              <ng-container matColumnDef="dates">
                <th mat-header-cell *matHeaderCellDef>Période</th>
                <td mat-cell *matCellDef="let l">{{ l.startDate | date:'dd/MM/yy' }} → {{ l.endDate | date:'dd/MM/yy' }}</td>
              </ng-container>
              <ng-container matColumnDef="days">
                <th mat-header-cell *matHeaderCellDef>Jours</th>
                <td mat-cell *matCellDef="let l">{{ l.daysRequested }}</td>
              </ng-container>
              <ng-container matColumnDef="reason">
                <th mat-header-cell *matHeaderCellDef>Motif</th>
                <td mat-cell *matCellDef="let l">{{ l.reason ?? '—' }}</td>
              </ng-container>
              <ng-container matColumnDef="status">
                <th mat-header-cell *matHeaderCellDef>Statut</th>
                <td mat-cell *matCellDef="let l">
                  <span [class]="'status-chip status-' + l.status">{{ statusLabel(l.status) }}</span>
                </td>
              </ng-container>
              <tr mat-header-row *matHeaderRowDef="allCols"></tr>
              <tr mat-row *matRowDef="let row; columns: allCols"></tr>
              <tr *matNoDataRow>
                <td [attr.colspan]="allCols.length" style="padding:32px;text-align:center;color:#757575">Aucun congé</td>
              </tr>
            </table>
          </div>
        </mat-tab>
      </mat-tab-group>
    </mat-card>
  `,
})
export class LeaveListComponent implements OnInit {
  loading = true;
  pending: LeaveRequest[] = [];
  all: LeaveRequest[] = [];
  pendingCols = ['employeeId', 'type', 'dates', 'days', 'status', 'actions'];
  allCols = ['type', 'dates', 'days', 'reason', 'status'];

  constructor(private api: LeaveApiService, private snack: MatSnackBar, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.api.getLeaveRequests().subscribe({
      next: r => { this.all = r; this.loading = false; },
      error: () => { this.loading = false; }
    });
    this.api.getPendingRequests().subscribe({ next: r => this.pending = r });
  }

  approve(l: LeaveRequest): void {
    this.api.approve(l.id).subscribe({
      next: updated => {
        this.pending = this.pending.filter(x => x.id !== l.id);
        this.all = this.all.map(x => x.id === l.id ? updated : x);
        this.snack.open('Congé approuvé', 'OK', { duration: 3000 });
      },
      error: () => this.snack.open('Erreur', 'OK', { duration: 3000 }),
    });
  }

  reject(l: LeaveRequest): void {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      width: '450px',
      data: {
        title: 'Refuser la demande de congé',
        message: 'Indiquez le motif du refus (optionnel).',
        confirmLabel: 'Refuser',
        confirmColor: 'warn',
        withInput: true,
        inputLabel: 'Motif du refus',
      } as ConfirmDialogData,
    });
    ref.afterClosed().subscribe(result => {
      if (result === undefined) return;
      this.api.reject(l.id, result as string).subscribe({
        next: () => {
          this.pending = this.pending.filter(x => x.id !== l.id);
          this.all = this.all.map(x => x.id === l.id ? { ...x, status: 'REJECTED' as any } : x);
          this.snack.open('Congé refusé', 'OK', { duration: 3000 });
        },
        error: () => this.snack.open('Erreur', 'OK', { duration: 3000 }),
      });
    });
  }

  typeLabel(t: string): string {
    const m: Record<string, string> = { ANNUAL: 'Annuel', SICK: 'Maladie', PARENTAL: 'Parental', UNPAID: 'Non payé', OTHER: 'Autre' };
    return m[t] ?? t;
  }

  statusLabel(s: string): string {
    const m: Record<string, string> = {
      PENDING_BALANCE_CHECK: 'Vérif. solde', PENDING_MANAGER_APPROVAL: 'Manager',
      PENDING_HR_VALIDATION: 'RH', APPROVED: 'Approuvé', REJECTED: 'Refusé',
    };
    return m[s] ?? s;
  }
}
