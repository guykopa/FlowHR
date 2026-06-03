import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { EmployeeApiService } from '../../core/http/employee.service';
import { Department } from '../../core/models/employee.model';

@Component({
  selector: 'app-employee-detail',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatCardModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatIconModule, MatSelectModule,
    MatDatepickerModule, MatNativeDateModule, MatSlideToggleModule,
    MatProgressSpinnerModule, MatSnackBarModule,
  ],
  template: `
    <div class="page-header">
      <h1>{{ isNew ? 'Nouvel employé' : 'Modifier l\'employé' }}</h1>
      <button mat-button (click)="router.navigate(['/employees'])">
        <mat-icon>arrow_back</mat-icon> Retour
      </button>
    </div>

    <mat-card class="mat-elevation-z2" style="max-width:700px">
      <mat-card-content style="padding:24px">
        <div *ngIf="loading" style="display:flex;justify-content:center;padding:48px">
          <mat-spinner diameter="40"></mat-spinner>
        </div>
        <form *ngIf="!loading" [formGroup]="form" (ngSubmit)="save()">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
            <mat-form-field appearance="outline">
              <mat-label>Prénom</mat-label>
              <input matInput formControlName="firstName">
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Nom</mat-label>
              <input matInput formControlName="lastName">
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Email</mat-label>
              <input matInput formControlName="email" type="email">
              <mat-icon matSuffix>email</mat-icon>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Téléphone</mat-label>
              <input matInput formControlName="phoneNumber">
              <mat-icon matSuffix>phone</mat-icon>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Date d'embauche</mat-label>
              <input matInput [matDatepicker]="picker" formControlName="hireDate">
              <mat-datepicker-toggle matSuffix [for]="picker"></mat-datepicker-toggle>
              <mat-datepicker #picker></mat-datepicker>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Département</mat-label>
              <mat-select formControlName="departmentId">
                <mat-option [value]="null">— Aucun —</mat-option>
                <mat-option *ngFor="let d of departments" [value]="d.id">{{ d.name }}</mat-option>
              </mat-select>
            </mat-form-field>
          </div>
          <mat-slide-toggle formControlName="active" color="primary" style="margin:16px 0 24px">
            Employé actif
          </mat-slide-toggle>
          <div *ngIf="error" style="color:#c62828;margin-bottom:16px">{{ error }}</div>
          <div style="display:flex;gap:16px">
            <button mat-raised-button color="primary" type="submit" [disabled]="saving || form.invalid">
              <mat-spinner *ngIf="saving" diameter="18" style="display:inline-block;margin-right:8px"></mat-spinner>
              {{ saving ? '' : 'Enregistrer' }}
            </button>
            <button mat-button type="button" (click)="router.navigate(['/employees'])">Annuler</button>
          </div>
        </form>
      </mat-card-content>
    </mat-card>
  `,
})
export class EmployeeDetailComponent implements OnInit {
  isNew = false;
  loading = true;
  saving = false;
  error = '';
  departments: Department[] = [];

  form = this.fb.group({
    firstName:    ['', Validators.required],
    lastName:     ['', Validators.required],
    email:        ['', [Validators.required, Validators.email]],
    phoneNumber:  [''],
    hireDate:     [null as Date | null, Validators.required],
    departmentId: [null as string | null],
    active:       [true],
  });

  constructor(
    private fb: FormBuilder,
    private api: EmployeeApiService,
    private route: ActivatedRoute,
    public router: Router,
    private snack: MatSnackBar,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.isNew = !id || id === 'new';
    this.api.getDepartments().subscribe(d => { this.departments = d; });
    if (this.isNew) { this.loading = false; return; }
    this.api.getEmployee(id!).subscribe({
      next: e => {
        this.form.patchValue({ ...e, hireDate: new Date(e.hireDate) });
        this.loading = false;
      },
      error: () => { this.error = 'Employé introuvable'; this.loading = false; }
    });
  }

  save(): void {
    if (this.form.invalid) return;
    this.saving = true;
    const id = this.route.snapshot.paramMap.get('id');
    const v = this.form.value;
    const req = {
      ...v,
      hireDate: v.hireDate instanceof Date
        ? (v.hireDate as Date).toISOString().split('T')[0]
        : String(v.hireDate),
    };
    const obs = this.isNew
      ? this.api.createEmployee(req as any)
      : this.api.updateEmployee(id!, req as any);
    obs.subscribe({
      next: () => {
        this.snack.open('Enregistré !', 'OK', { duration: 3000 });
        this.router.navigate(['/employees']);
      },
      error: () => { this.error = 'Erreur lors de la sauvegarde'; this.saving = false; }
    });
  }
}
