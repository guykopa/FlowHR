import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatCardModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatIconModule, MatProgressSpinnerModule,
  ],
  template: `
    <div style="display:flex;align-items:center;justify-content:center;min-height:100vh;background:#f5f5f5">
      <mat-card style="width:380px;padding:32px">
        <mat-card-header style="justify-content:center;margin-bottom:24px;flex-direction:column;align-items:center">
          <mat-icon style="font-size:48px;height:48px;width:48px;color:#3f51b5">business_center</mat-icon>
          <mat-card-title style="font-size:28px;margin-top:8px">FlowHR</mat-card-title>
          <mat-card-subtitle>Connectez-vous à votre espace</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <form [formGroup]="form" (ngSubmit)="login()">
            <mat-form-field appearance="outline" style="width:100%;margin-bottom:8px">
              <mat-label>Email</mat-label>
              <input matInput formControlName="email" type="email" autocomplete="email">
              <mat-icon matSuffix>email</mat-icon>
            </mat-form-field>
            <mat-form-field appearance="outline" style="width:100%;margin-bottom:16px">
              <mat-label>Mot de passe</mat-label>
              <input matInput formControlName="password" [type]="hide ? 'password' : 'text'" autocomplete="current-password">
              <button mat-icon-button matSuffix type="button" (click)="hide = !hide">
                <mat-icon>{{ hide ? 'visibility_off' : 'visibility' }}</mat-icon>
              </button>
            </mat-form-field>
            <div *ngIf="error" style="color:#c62828;margin-bottom:16px;text-align:center;font-size:14px">
              {{ error }}
            </div>
            <button mat-raised-button color="primary" type="submit"
                    style="width:100%;height:48px;font-size:16px" [disabled]="loading || form.invalid">
              <mat-spinner *ngIf="loading" diameter="20" style="display:inline-block;margin-right:8px"></mat-spinner>
              {{ loading ? '' : 'Connexion' }}
            </button>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
})
export class LoginComponent {
  hide = true;
  loading = false;
  error = '';

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}

  login(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';
    const { email, password } = this.form.value;
    this.auth.login(email!, password!).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: () => { this.error = 'Email ou mot de passe incorrect'; this.loading = false; },
    });
  }
}
