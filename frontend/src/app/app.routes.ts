import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';
import { ShellComponent } from './shared/components/shell/shell.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login.component').then(m => m.LoginComponent)
  },
  {
    path: '',
    component: ShellComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'employees',
        loadComponent: () => import('./features/employees/employee-list.component').then(m => m.EmployeeListComponent)
      },
      {
        path: 'employees/new',
        loadComponent: () => import('./features/employees/employee-detail.component').then(m => m.EmployeeDetailComponent)
      },
      {
        path: 'employees/:id',
        loadComponent: () => import('./features/employees/employee-detail.component').then(m => m.EmployeeDetailComponent)
      },
      {
        path: 'leaves',
        loadComponent: () => import('./features/leaves/leave-list.component').then(m => m.LeaveListComponent)
      },
      {
        path: 'leaves/new',
        loadComponent: () => import('./features/leaves/leave-form.component').then(m => m.LeaveFormComponent)
      },
      {
        path: 'expenses',
        loadComponent: () => import('./features/expenses/expense-list.component').then(m => m.ExpenseListComponent)
      },
      {
        path: 'expenses/new',
        loadComponent: () => import('./features/expenses/expense-form.component').then(m => m.ExpenseFormComponent)
      },
      {
        path: 'notifications',
        loadComponent: () => import('./features/notifications/notifications.component').then(m => m.NotificationsComponent)
      },
      {
        path: '**',
        loadComponent: () => import('./shared/components/not-found/not-found.component').then(m => m.NotFoundComponent)
      },
    ]
  },
];
