import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { NotificationApiService } from '../../core/http/notification.service';
import { AuthService } from '../../core/auth/auth.service';
import { Notification } from '../../core/models/notification.model';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule, MatIconModule, MatButtonModule,
    MatProgressSpinnerModule, MatDividerModule, MatSnackBarModule,
  ],
  template: `
    <div class="page-header">
      <h1>Notifications</h1>
      <button mat-stroked-button (click)="markAllRead()" [disabled]="unread.length === 0">
        <mat-icon>done_all</mat-icon> Tout marquer comme lu
      </button>
    </div>

    <div *ngIf="loading" style="display:flex;justify-content:center;padding:64px">
      <mat-spinner diameter="40"></mat-spinner>
    </div>

    <mat-card class="mat-elevation-z2" *ngIf="!loading">
      <mat-card-content style="padding:0">
        <div *ngIf="notifications.length === 0"
             style="padding:48px;text-align:center;color:#757575">
          <mat-icon style="font-size:48px;height:48px;width:48px;opacity:0.3">notifications_none</mat-icon>
          <p style="margin-top:16px">Aucune notification</p>
        </div>

        <div *ngFor="let n of notifications; let last = last">
          <div style="display:flex;align-items:flex-start;padding:16px 24px;gap:16px"
               [style.background]="n.status === 'UNREAD' ? '#f3f4ff' : 'transparent'">
            <mat-icon [style.color]="iconColor(n.type)" style="margin-top:2px;flex-shrink:0">
              {{ iconName(n.type) }}
            </mat-icon>
            <div style="flex:1">
              <div style="font-weight:500;margin-bottom:4px">{{ n.title }}</div>
              <div style="color:#616161;font-size:14px">{{ n.message }}</div>
              <div style="color:#9e9e9e;font-size:12px;margin-top:6px">
                {{ n.createdAt | date:'dd/MM/yyyy HH:mm' }}
              </div>
            </div>
            <button *ngIf="n.status === 'UNREAD'" mat-icon-button
                    (click)="markRead(n)" style="color:#3f51b5" matTitle="Marquer lu">
              <mat-icon>mark_email_read</mat-icon>
            </button>
            <mat-icon *ngIf="n.status === 'READ'" style="color:#bdbdbd">check</mat-icon>
          </div>
          <mat-divider *ngIf="!last"></mat-divider>
        </div>
      </mat-card-content>
    </mat-card>
  `,
})
export class NotificationsComponent implements OnInit {
  loading = true;
  notifications: Notification[] = [];

  get unread(): Notification[] { return this.notifications.filter(n => n.status === 'UNREAD'); }

  constructor(
    private api: NotificationApiService,
    private auth: AuthService,
    private snack: MatSnackBar,
  ) {}

  ngOnInit(): void {
    const userId = this.auth.getUserClaim('sub') ?? '';
    this.api.getNotifications(userId).subscribe({
      next: n => { this.notifications = n; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  markRead(n: Notification): void {
    this.api.markAsRead(n.id).subscribe({
      next: updated => {
        const i = this.notifications.findIndex(x => x.id === n.id);
        if (i !== -1) this.notifications[i] = updated;
      },
      error: () => this.snack.open('Erreur', 'OK', { duration: 3000 }),
    });
  }

  markAllRead(): void {
    this.unread.forEach(n => this.markRead(n));
  }

  iconName(type: string): string {
    const m: Record<string, string> = {
      LEAVE_APPROVED: 'event_available', LEAVE_REJECTED: 'event_busy',
      EXPENSE_APPROVED: 'payments', EXPENSE_REJECTED: 'money_off',
      GENERAL: 'info',
    };
    return m[type] ?? 'notifications';
  }

  iconColor(type: string): string {
    if (type.includes('APPROVED')) return '#2e7d32';
    if (type.includes('REJECTED')) return '#c62828';
    return '#1565c0';
  }
}
