import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EmployeeApiService } from '../../core/http/employee.service';
import { Employee } from '../../core/models/employee.model';
import { ConfirmDialogComponent, ConfirmDialogData } from '../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [
    CommonModule, RouterLink, FormsModule,
    MatTableModule, MatPaginatorModule, MatSortModule,
    MatFormFieldModule, MatInputModule, MatButtonModule,
    MatIconModule, MatCardModule, MatProgressSpinnerModule,
    MatTooltipModule, MatSnackBarModule, MatDialogModule,
  ],
  template: `
    <div class="page-header">
      <h1>Employés</h1>
      <a mat-raised-button color="primary" routerLink="/employees/new">
        <mat-icon>add</mat-icon> Nouvel employé
      </a>
    </div>

    <mat-card class="mat-elevation-z2">
      <div class="filter-bar" style="padding:16px">
        <mat-form-field appearance="outline">
          <mat-label>Rechercher</mat-label>
          <input matInput [(ngModel)]="filterValue" (ngModelChange)="applyFilter($event)" placeholder="Nom, email...">
          <mat-icon matSuffix>search</mat-icon>
        </mat-form-field>
      </div>

      <div *ngIf="loading" style="display:flex;justify-content:center;padding:48px">
        <mat-spinner diameter="40"></mat-spinner>
      </div>

      <div class="table-container" *ngIf="!loading">
        <table mat-table [dataSource]="dataSource" matSort>
          <ng-container matColumnDef="name">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Nom</th>
            <td mat-cell *matCellDef="let e">{{ e.firstName }} {{ e.lastName }}</td>
          </ng-container>
          <ng-container matColumnDef="email">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Email</th>
            <td mat-cell *matCellDef="let e">{{ e.email }}</td>
          </ng-container>
          <ng-container matColumnDef="department">
            <th mat-header-cell *matHeaderCellDef>Département</th>
            <td mat-cell *matCellDef="let e">{{ e.departmentName ?? '—' }}</td>
          </ng-container>
          <ng-container matColumnDef="hireDate">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Embauche</th>
            <td mat-cell *matCellDef="let e">{{ e.hireDate | date:'dd/MM/yyyy' }}</td>
          </ng-container>
          <ng-container matColumnDef="status">
            <th mat-header-cell *matHeaderCellDef>Statut</th>
            <td mat-cell *matCellDef="let e">
              <span [class]="'status-chip ' + (e.active ? 'status-active' : 'status-inactive')">
                {{ e.active ? 'Actif' : 'Inactif' }}
              </span>
            </td>
          </ng-container>
          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef class="action-col">Actions</th>
            <td mat-cell *matCellDef="let e" class="action-col">
              <a mat-icon-button [routerLink]="['/employees', e.id]" matTooltip="Modifier" color="primary">
                <mat-icon>edit</mat-icon>
              </a>
              <button mat-icon-button (click)="delete(e)" matTooltip="Supprimer" color="warn">
                <mat-icon>delete</mat-icon>
              </button>
            </td>
          </ng-container>
          <tr mat-header-row *matHeaderRowDef="columns"></tr>
          <tr mat-row *matRowDef="let row; columns: columns"></tr>
          <tr class="mat-row" *matNoDataRow>
            <td class="mat-cell" [attr.colspan]="columns.length" style="padding:32px;text-align:center;color:#757575">
              Aucun employé trouvé
            </td>
          </tr>
        </table>
        <mat-paginator [pageSizeOptions]="[10, 25, 50]" showFirstLastButtons></mat-paginator>
      </div>
    </mat-card>
  `,
})
export class EmployeeListComponent implements OnInit, AfterViewInit {
  columns = ['name', 'email', 'department', 'hireDate', 'status', 'actions'];
  dataSource = new MatTableDataSource<Employee>();
  loading = true;
  filterValue = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private api: EmployeeApiService, private snack: MatSnackBar, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.api.getEmployees(0, 200).subscribe({
      next: r => {
        this.dataSource.data = r.content;
        this.dataSource.filterPredicate = (e: Employee, f: string) =>
          (e.firstName + ' ' + e.lastName + ' ' + e.email).toLowerCase().includes(f);
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(value: string): void {
    this.dataSource.filter = value.trim().toLowerCase();
  }

  delete(e: Employee): void {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      width: '420px',
      data: {
        title: 'Supprimer l\'employé',
        message: `Supprimer ${e.firstName} ${e.lastName} ? Cette action est irréversible.`,
        confirmLabel: 'Supprimer',
        confirmColor: 'warn',
      } as ConfirmDialogData,
    });
    ref.afterClosed().subscribe(result => {
      if (!result) return;
      this.api.deleteEmployee(e.id).subscribe({
        next: () => {
          this.dataSource.data = this.dataSource.data.filter((x: Employee) => x.id !== e.id);
          this.snack.open('Employé supprimé', 'OK', { duration: 3000 });
        },
        error: () => this.snack.open('Erreur lors de la suppression', 'OK', { duration: 3000 }),
      });
    });
  }
}
