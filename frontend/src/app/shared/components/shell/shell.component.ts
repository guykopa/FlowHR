import { Component, OnInit, ViewChild } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive, NavigationStart, NavigationEnd, NavigationCancel, NavigationError } from '@angular/router';
import { CommonModule } from '@angular/common';
import { catchError, of } from 'rxjs';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule, MatSidenav } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatBadgeModule } from '@angular/material/badge';
import { AuthService } from '../../../core/auth/auth.service';
import { NotificationApiService } from '../../../core/http/notification.service';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [
    CommonModule, RouterOutlet, RouterLink, RouterLinkActive,
    MatToolbarModule, MatSidenavModule, MatListModule,
    MatIconModule, MatButtonModule, MatDividerModule,
    MatTooltipModule, MatProgressBarModule, MatBadgeModule,
  ],
  template: `
    <mat-toolbar color="primary" style="position:fixed;top:0;left:0;right:0;z-index:100;height:64px">
      <button mat-icon-button (click)="sidenav.toggle()" matTooltip="Menu">
        <mat-icon>menu</mat-icon>
      </button>
      <span style="margin-left:8px;font-size:20px;font-weight:500">FlowHR</span>
      <span class="spacer"></span>
      <span style="font-size:14px;opacity:0.85;margin-right:16px">{{ userEmail }}</span>
      <a mat-icon-button routerLink="/notifications" matTooltip="Notifications" (click)="unreadCount = 0">
        <mat-icon [matBadge]="unreadCount || null" matBadgeColor="warn" matBadgeSize="small">notifications</mat-icon>
      </a>
      <button mat-icon-button (click)="logout()" matTooltip="Déconnexion">
        <mat-icon>logout</mat-icon>
      </button>
    </mat-toolbar>

    <mat-progress-bar *ngIf="loading" mode="indeterminate" color="accent"
      style="position:fixed;top:64px;left:0;right:0;z-index:99"></mat-progress-bar>

    <mat-sidenav-container class="sidenav-container" style="margin-top:64px">
      <mat-sidenav #sidenav [mode]="sidenavMode" [opened]="sidenavOpened" class="sidenav">
        <mat-nav-list>
          <a mat-list-item routerLink="/dashboard" routerLinkActive="active-link" (click)="closeMobile()">
            <mat-icon matListItemIcon>dashboard</mat-icon>
            <span matListItemTitle>Dashboard</span>
          </a>
          <a mat-list-item routerLink="/employees" routerLinkActive="active-link" (click)="closeMobile()">
            <mat-icon matListItemIcon>people</mat-icon>
            <span matListItemTitle>Employés</span>
          </a>
          <mat-divider></mat-divider>
          <a mat-list-item routerLink="/leaves" routerLinkActive="active-link" (click)="closeMobile()">
            <mat-icon matListItemIcon>event_available</mat-icon>
            <span matListItemTitle>Congés</span>
          </a>
          <a mat-list-item routerLink="/expenses" routerLinkActive="active-link" (click)="closeMobile()">
            <mat-icon matListItemIcon>receipt_long</mat-icon>
            <span matListItemTitle>Notes de frais</span>
          </a>
          <mat-divider></mat-divider>
          <a mat-list-item routerLink="/notifications" routerLinkActive="active-link" (click)="closeMobile()">
            <mat-icon matListItemIcon>notifications</mat-icon>
            <span matListItemTitle>Notifications</span>
          </a>
        </mat-nav-list>
      </mat-sidenav>
      <mat-sidenav-content class="main-content">
        <router-outlet />
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
})
export class ShellComponent implements OnInit {
  @ViewChild('sidenav') sidenav!: MatSidenav;

  userEmail = '';
  loading = false;
  unreadCount = 0;
  sidenavMode: 'side' | 'over' = 'side';
  sidenavOpened = true;

  constructor(
    private auth: AuthService,
    private router: Router,
    private notificationApi: NotificationApiService,
  ) {}

  ngOnInit(): void {
    this.userEmail = this.auth.getUserClaim('email') ?? '';
    const userId = this.auth.getUserClaim('sub') ?? '';
    if (userId) {
      this.notificationApi.getNotifications(userId)
        .pipe(catchError(() => of([])))
        .subscribe(n => { this.unreadCount = n.filter(x => x.status === 'UNREAD').length; });
    }
    this.updateSidenavMode();
    window.addEventListener('resize', () => this.updateSidenavMode());

    this.router.events.subscribe(e => {
      if (e instanceof NavigationStart)   this.loading = true;
      if (e instanceof NavigationEnd ||
          e instanceof NavigationCancel ||
          e instanceof NavigationError)   this.loading = false;
    });
  }

  private updateSidenavMode(): void {
    const isMobile = window.innerWidth < 768;
    this.sidenavMode = isMobile ? 'over' : 'side';
    this.sidenavOpened = !isMobile;
  }

  closeMobile(): void {
    if (this.sidenavMode === 'over') this.sidenav.close();
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
