import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

export interface ConfirmDialogData {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmColor?: 'primary' | 'warn' | 'accent';
  withInput?: boolean;
  inputLabel?: string;
  inputRequired?: boolean;
}

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatDialogModule, MatButtonModule,
    MatFormFieldModule, MatInputModule,
  ],
  template: `
    <h2 mat-dialog-title>{{ data.title }}</h2>
    <mat-dialog-content>
      <p style="margin:0 0 8px;color:#424242">{{ data.message }}</p>
      <mat-form-field *ngIf="data.withInput" appearance="outline" style="width:100%;margin-top:8px">
        <mat-label>{{ data.inputLabel ?? 'Commentaire' }}</mat-label>
        <textarea matInput [formControl]="inputControl" rows="3"></textarea>
      </mat-form-field>
    </mat-dialog-content>
    <mat-dialog-actions align="end" style="padding:8px 24px 16px">
      <button mat-button mat-dialog-close>{{ data.cancelLabel ?? 'Annuler' }}</button>
      <button mat-raised-button [color]="data.confirmColor ?? 'primary'"
              [disabled]="data.withInput && data.inputRequired && !inputControl.value?.trim()"
              (click)="confirm()">
        {{ data.confirmLabel ?? 'Confirmer' }}
      </button>
    </mat-dialog-actions>
  `,
})
export class ConfirmDialogComponent {
  inputControl = new FormControl('');

  constructor(
    private dialogRef: MatDialogRef<ConfirmDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ConfirmDialogData,
  ) {}

  confirm(): void {
    this.dialogRef.close(this.data.withInput ? (this.inputControl.value ?? '') : true);
  }
}
