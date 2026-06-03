import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ExpenseApiService } from '../../core/http/expense.service';
import { ExpenseReport } from '../../core/models/expense.model';
import { ConfirmDialogComponent, ConfirmDialogData } from '../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-expense-list',
  standalone: true,
  imports: [
    CommonModule, RouterLink, FormsModule,
    MatTableModule, MatCardModule, MatButtonModule,
    MatIconModule, MatProgressSpinnerModule, MatTooltipModule,
    MatSnackBarModule, MatFormFieldModule, MatSelectModule, MatDialogModule,
  ],
  template: `
    <div class="page-header">
      <h1>Notes de frais</h1>
      <div style="display:flex;gap:8px">
        <button mat-stroked-button color="accent" (click)="exportBatch()" [disabled]="exporting">
          <mat-spinner *ngIf="exporting" diameter="18" style="display:inline-block;margin-right:4px"></mat-spinner>
          <mat-icon *ngIf="!exporting">download</mat-icon>
          Export mensuel
        </button>
        <a mat-raised-button color="primary" routerLink="/expenses/new">
          <mat-icon>add</mat-icon> Nouvelle note
        </a>
      </div>
    </div>

    <div *ngIf="loading" style="display:flex;justify-content:center;padding:64px">
      <mat-spinner diameter="40"></mat-spinner>
    </div>

    <mat-card class="mat-elevation-z2" *ngIf="!loading">
      <div style="padding:16px;display:flex;gap:16px;align-items:center">
        <mat-form-field appearance="outline" style="width:200px">
          <mat-label>Filtrer par statut</mat-label>
          <mat-select [(ngModel)]="filterStatus" (ngModelChange)="applyFilter()">
            <mat-option value="">Tous</mat-option>
            <mat-option value="DRAFT">Brouillon</mat-option>
            <mat-option value="SUBMITTED">Soumis</mat-option>
            <mat-option value="APPROVED">Approuvé</mat-option>
            <mat-option value="REJECTED">Refusé</mat-option>
            <mat-option value="EXPORTED">Exporté</mat-option>
          </mat-select>
        </mat-form-field>
      </div>

      <div class="table-container">
        <table mat-table [dataSource]="filtered" style="width:100%">
          <ng-container matColumnDef="title">
            <th mat-header-cell *matHeaderCellDef>Titre</th>
            <td mat-cell *matCellDef="let e">{{ e.title }}</td>
          </ng-container>
          <ng-container matColumnDef="period">
            <th mat-header-cell *matHeaderCellDef>Période</th>
            <td mat-cell *matCellDef="let e">{{ e.month }}/{{ e.year }}</td>
          </ng-container>
          <ng-container matColumnDef="amount">
            <th mat-header-cell *matHeaderCellDef>Montant</th>
            <td mat-cell *matCellDef="let e">{{ e.totalAmount | currency:'EUR':'symbol':'1.2-2' }}</td>
          </ng-container>
          <ng-container matColumnDef="status">
            <th mat-header-cell *matHeaderCellDef>Statut</th>
            <td mat-cell *matCellDef="let e">
              <span [class]="'status-chip status-' + e.status">{{ statusLabel(e.status) }}</span>
            </td>
          </ng-container>
          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef>Actions</th>
            <td mat-cell *matCellDef="let e" class="action-col">
              <button *ngIf="e.status === 'SUBMITTED'" mat-icon-button color="primary" (click)="approve(e)" matTooltip="Approuver">
                <mat-icon>check_circle</mat-icon>
              </button>
              <button *ngIf="e.status === 'SUBMITTED'" mat-icon-button color="warn" (click)="reject(e)" matTooltip="Refuser">
                <mat-icon>cancel</mat-icon>
              </button>
            </td>
          </ng-container>
          <tr mat-header-row *matHeaderRowDef="cols"></tr>
          <tr mat-row *matRowDef="let row; columns: cols"></tr>
          <tr *matNoDataRow>
            <td [attr.colspan]="cols.length" style="padding:32px;text-align:center;color:#757575">Aucune note de frais</td>
          </tr>
        </table>
      </div>
    </mat-card>
  `,
})
export class ExpenseListComponent implements OnInit {
  loading = true;
  exporting = false;
  all: ExpenseReport[] = [];
  filtered: ExpenseReport[] = [];
  filterStatus = '';
  cols = ['title', 'period', 'amount', 'status', 'actions'];

  constructor(private api: ExpenseApiService, private snack: MatSnackBar, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.api.getReports().subscribe({
      next: r => { this.all = r; this.filtered = r; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  applyFilter(): void {
    this.filtered = this.filterStatus ? this.all.filter(e => e.status === this.filterStatus) : this.all;
  }

  approve(e: ExpenseReport): void {
    this.api.approve(e.id).subscribe({
      next: updated => {
        const i = this.all.findIndex(x => x.id === e.id);
        if (i !== -1) this.all[i] = updated;
        this.applyFilter();
        this.snack.open('Approuvé', 'OK', { duration: 3000 });
      },
      error: () => this.snack.open('Erreur', 'OK', { duration: 3000 }),
    });
  }

  reject(e: ExpenseReport): void {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      width: '450px',
      data: {
        title: 'Refuser la note de frais',
        message: `Refuser « ${e.title} » ?`,
        confirmLabel: 'Refuser',
        confirmColor: 'warn',
        withInput: true,
        inputLabel: 'Motif du refus',
      } as ConfirmDialogData,
    });
    ref.afterClosed().subscribe(result => {
      if (result === undefined) return;
      this.api.reject(e.id, result as string).subscribe({
        next: updated => {
          const i = this.all.findIndex(x => x.id === e.id);
          if (i !== -1) this.all[i] = updated;
          this.applyFilter();
          this.snack.open('Refusé', 'OK', { duration: 3000 });
        },
        error: () => this.snack.open('Erreur', 'OK', { duration: 3000 }),
      });
    });
  }

  exportBatch(): void {
    const now = new Date();
    this.exporting = true;
    this.api.triggerExport(now.getMonth() + 1, now.getFullYear()).subscribe({
      next: () => { this.snack.open('Export lancé !', 'OK', { duration: 3000 }); this.exporting = false; },
      error: () => { this.snack.open('Erreur export', 'OK', { duration: 3000 }); this.exporting = false; },
    });
  }

  statusLabel(s: string): string {
    const m: Record<string, string> = {
      DRAFT: 'Brouillon', SUBMITTED: 'Soumis',
      APPROVED: 'Approuvé', REJECTED: 'Refusé', EXPORTED: 'Exporté',
    };
    return m[s] ?? s;
  }
}
