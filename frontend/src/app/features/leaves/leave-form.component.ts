import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { LeaveApiService } from '../../core/http/leave.service';
import { EmployeeApiService } from '../../core/http/employee.service';
import { LeaveType } from '../../core/models/leave.model';
import { Employee } from '../../core/models/employee.model';

@Component({
  selector: 'app-leave-form',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatCardModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatIconModule, MatSelectModule,
    MatDatepickerModule, MatNativeDateModule,
    MatProgressSpinnerModule, MatSnackBarModule,
  ],
  template: `
    <div class="page-header">
      <h1>Nouvelle demande de congé</h1>
      <button mat-button (click)="router.navigate(['/leaves'])">
        <mat-icon>arrow_back</mat-icon> Retour
      </button>
    </div>

    <mat-card class="mat-elevation-z2" style="max-width:600px">
      <mat-card-content style="padding:24px">
        <form [formGroup]="form" (ngSubmit)="submit()">

          <mat-form-field appearance="outline" style="width:100%;margin-bottom:16px">
            <mat-label>Employé concerné</mat-label>
            <mat-select formControlName="employeeId">
              <mat-option *ngFor="let e of employees" [value]="e.id">
                {{ e.firstName }} {{ e.lastName }}
              </mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field appearance="outline" style="width:100%;margin-bottom:16px">
            <mat-label>Type de congé</mat-label>
            <mat-select formControlName="type">
              <mat-option value="ANNUAL">Congé annuel</mat-option>
              <mat-option value="SICK">Maladie</mat-option>
              <mat-option value="PARENTAL">Congé parental</mat-option>
              <mat-option value="UNPAID">Sans solde</mat-option>
              <mat-option value="OTHER">Autre</mat-option>
            </mat-select>
          </mat-form-field>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px">
            <mat-form-field appearance="outline">
              <mat-label>Date de début</mat-label>
              <input matInput [matDatepicker]="startPicker" formControlName="startDate">
              <mat-datepicker-toggle matSuffix [for]="startPicker"></mat-datepicker-toggle>
              <mat-datepicker #startPicker></mat-datepicker>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Date de fin</mat-label>
              <input matInput [matDatepicker]="endPicker" formControlName="endDate">
              <mat-datepicker-toggle matSuffix [for]="endPicker"></mat-datepicker-toggle>
              <mat-datepicker #endPicker></mat-datepicker>
            </mat-form-field>
          </div>

          <mat-form-field appearance="outline" style="width:100%;margin-bottom:24px">
            <mat-label>Motif (optionnel)</mat-label>
            <textarea matInput formControlName="reason" rows="3"></textarea>
          </mat-form-field>

          <div *ngIf="error" style="color:#c62828;margin-bottom:16px">{{ error }}</div>
          <div style="display:flex;gap:16px">
            <button mat-raised-button color="primary" type="submit" [disabled]="saving || form.invalid">
              <mat-spinner *ngIf="saving" diameter="18" style="display:inline-block;margin-right:8px"></mat-spinner>
              Soumettre la demande
            </button>
            <button mat-button type="button" (click)="router.navigate(['/leaves'])">Annuler</button>
          </div>
        </form>
      </mat-card-content>
    </mat-card>
  `,
})
export class LeaveFormComponent implements OnInit {
  saving = false;
  error = '';
  employees: Employee[] = [];

  form = this.fb.group({
    employeeId: ['' as string, Validators.required],
    type:       ['ANNUAL' as LeaveType, Validators.required],
    startDate:  [null as Date | null, Validators.required],
    endDate:    [null as Date | null, Validators.required],
    reason:     [''],
  });

  constructor(
    private fb: FormBuilder,
    private api: LeaveApiService,
    private employeeApi: EmployeeApiService,
    public router: Router,
    private snack: MatSnackBar,
  ) {}

  ngOnInit(): void {
    this.employeeApi.getEmployees(0, 200).subscribe({
      next: r => { this.employees = r.content.filter(e => e.active); }
    });
  }

  submit(): void {
    if (this.form.invalid) return;
    this.saving = true;
    const v = this.form.value;
    const fmt = (d: Date | null | undefined) => d ? d.toISOString().split('T')[0] : '';
    this.api.createLeaveRequest({
      employeeId: v.employeeId!,
      type:       v.type as LeaveType,
      startDate:  fmt(v.startDate),
      endDate:    fmt(v.endDate),
      reason:     v.reason || undefined,
    }).subscribe({
      next: () => {
        this.snack.open('Demande soumise !', 'OK', { duration: 3000 });
        this.router.navigate(['/leaves']);
      },
      error: (e) => {
        this.error = e?.error?.detail ?? 'Erreur lors de la soumission';
        this.saving = false;
      },
    });
  }
}
