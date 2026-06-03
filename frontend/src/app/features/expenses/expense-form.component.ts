import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormArray, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ExpenseApiService } from '../../core/http/expense.service';
import { EmployeeApiService } from '../../core/http/employee.service';
import { ExpenseCategory } from '../../core/models/expense.model';
import { Employee } from '../../core/models/employee.model';

@Component({
  selector: 'app-expense-form',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatCardModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatIconModule, MatSelectModule,
    MatDatepickerModule, MatNativeDateModule, MatDividerModule,
    MatProgressSpinnerModule, MatSnackBarModule,
  ],
  template: `
    <div class="page-header">
      <h1>Nouvelle note de frais</h1>
      <button mat-button (click)="router.navigate(['/expenses'])">
        <mat-icon>arrow_back</mat-icon> Retour
      </button>
    </div>

    <mat-card class="mat-elevation-z2" style="max-width:900px">
      <mat-card-content style="padding:24px">
        <form [formGroup]="form" (ngSubmit)="submit()">

          <h3 style="margin-bottom:16px;color:#555;font-weight:500">Informations générales</h3>

          <mat-form-field appearance="outline" style="width:100%;margin-bottom:16px">
            <mat-label>Employé concerné</mat-label>
            <mat-select formControlName="employeeId">
              <mat-option *ngFor="let e of employees" [value]="e.id">
                {{ e.firstName }} {{ e.lastName }}
              </mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field appearance="outline" style="width:100%;margin-bottom:16px">
            <mat-label>Titre</mat-label>
            <input matInput formControlName="title">
          </mat-form-field>

          <mat-form-field appearance="outline" style="width:100%;margin-bottom:16px">
            <mat-label>Description (optionnelle)</mat-label>
            <textarea matInput formControlName="description" rows="2"></textarea>
          </mat-form-field>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:24px">
            <mat-form-field appearance="outline">
              <mat-label>Mois</mat-label>
              <mat-select formControlName="month">
                <mat-option *ngFor="let m of months; let i = index" [value]="i + 1">{{ m }}</mat-option>
              </mat-select>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Année</mat-label>
              <input matInput type="number" formControlName="year" min="2020">
            </mat-form-field>
          </div>

          <mat-divider style="margin-bottom:24px"></mat-divider>

          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
            <h3 style="color:#555;margin:0;font-weight:500">Lignes de dépenses</h3>
            <button mat-stroked-button type="button" (click)="addLine()">
              <mat-icon>add</mat-icon> Ajouter une ligne
            </button>
          </div>

          <div formArrayName="lines">
            <div *ngFor="let line of lines.controls; let i = index" [formGroupName]="i"
                 style="display:grid;grid-template-columns:2fr 1fr 1fr 1fr auto;gap:12px;align-items:start;margin-bottom:4px">
              <mat-form-field appearance="outline">
                <mat-label>Description</mat-label>
                <input matInput formControlName="description">
              </mat-form-field>
              <mat-form-field appearance="outline">
                <mat-label>Montant (€)</mat-label>
                <input matInput type="number" formControlName="amount" min="0" step="0.01">
              </mat-form-field>
              <mat-form-field appearance="outline">
                <mat-label>Catégorie</mat-label>
                <mat-select formControlName="category">
                  <mat-option value="TRAVEL">Déplacement</mat-option>
                  <mat-option value="ACCOMMODATION">Hébergement</mat-option>
                  <mat-option value="MEALS">Repas</mat-option>
                  <mat-option value="EQUIPMENT">Équipement</mat-option>
                  <mat-option value="TRAINING">Formation</mat-option>
                  <mat-option value="OTHER">Autre</mat-option>
                </mat-select>
              </mat-form-field>
              <mat-form-field appearance="outline">
                <mat-label>Date</mat-label>
                <input matInput [matDatepicker]="dp" formControlName="date">
                <mat-datepicker-toggle matSuffix [for]="dp"></mat-datepicker-toggle>
                <mat-datepicker #dp></mat-datepicker>
              </mat-form-field>
              <button mat-icon-button type="button" color="warn" (click)="removeLine(i)" style="margin-top:4px">
                <mat-icon>delete</mat-icon>
              </button>
            </div>
          </div>

          <div *ngIf="lines.length === 0"
               style="text-align:center;padding:24px;color:#9e9e9e;border:1px dashed #e0e0e0;border-radius:4px;margin-bottom:16px">
            Aucune ligne — cliquez sur « Ajouter une ligne »
          </div>

          <div style="text-align:right;font-weight:600;margin:16px 0;font-size:18px;color:#3f51b5">
            Total : {{ total | currency:'EUR':'symbol':'1.2-2' }}
          </div>

          <div *ngIf="error" style="color:#c62828;margin-bottom:16px">{{ error }}</div>
          <div style="display:flex;gap:16px">
            <button mat-raised-button color="primary" type="submit"
                    [disabled]="saving || form.invalid || lines.length === 0">
              <mat-spinner *ngIf="saving" diameter="18" style="display:inline-block;margin-right:8px"></mat-spinner>
              Soumettre
            </button>
            <button mat-button type="button" (click)="router.navigate(['/expenses'])">Annuler</button>
          </div>
        </form>
      </mat-card-content>
    </mat-card>
  `,
})
export class ExpenseFormComponent implements OnInit {
  saving = false;
  error = '';
  employees: Employee[] = [];
  months = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];

  private now = new Date();

  form = this.fb.group({
    employeeId:  ['' as string, Validators.required],
    title:       ['', Validators.required],
    description: [''],
    month:       [this.now.getMonth() + 1, Validators.required],
    year:        [this.now.getFullYear(), Validators.required],
    lines:       this.fb.array([]),
  });

  get lines(): FormArray { return this.form.get('lines') as FormArray; }

  get total(): number {
    return this.lines.controls.reduce((sum, c) => sum + (Number(c.get('amount')?.value) || 0), 0);
  }

  constructor(
    private fb: FormBuilder,
    private api: ExpenseApiService,
    private employeeApi: EmployeeApiService,
    public router: Router,
    private snack: MatSnackBar,
  ) {}

  ngOnInit(): void {
    this.employeeApi.getEmployees(0, 200).subscribe({
      next: r => { this.employees = r.content.filter(e => e.active); }
    });
    this.addLine();
  }

  addLine(): void {
    this.lines.push(this.fb.group({
      description: ['', Validators.required],
      amount:      [null, [Validators.required, Validators.min(0.01)]],
      category:    ['OTHER' as ExpenseCategory, Validators.required],
      date:        [null as Date | null, Validators.required],
    }));
  }

  removeLine(i: number): void { this.lines.removeAt(i); }

  submit(): void {
    if (this.form.invalid || this.lines.length === 0) return;
    this.saving = true;
    const v = this.form.value;
    const fmt = (d: unknown) => d instanceof Date ? d.toISOString().split('T')[0] : String(d);
    this.api.createReport({
      title:       v.title!,
      description: v.description || undefined,
      employeeId:  v.employeeId!,
      month:       v.month!,
      year:        v.year!,
      lines: this.lines.value.map((l: any) => ({
        ...l, date: fmt(l.date), amount: Number(l.amount),
      })),
    }).subscribe({
      next: () => {
        this.snack.open('Note soumise !', 'OK', { duration: 3000 });
        this.router.navigate(['/expenses']);
      },
      error: (e) => {
        this.error = e?.error?.detail ?? 'Erreur lors de la soumission';
        this.saving = false;
      },
    });
  }
}
