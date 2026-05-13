import { Routes } from '@angular/router';

import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [

  // DEFAULT ROUTE
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  // LOGIN PAGE
  {
    path: 'login',

    loadComponent: () =>
      import('./pages/login/login')
      .then(m => m.LoginComponent)
  },

  // DASHBOARD PAGE
  {
    path: 'dashboard',

    canActivate: [authGuard],

    loadComponent: () =>
      import('./pages/dashboard/dashboard')
      .then(m => m.DashboardComponent)
  },

  // EXAM PAGE
  {
    path: 'exam',

    canActivate: [authGuard],

    loadComponent: () =>
      import('./pages/student-exam/student-exam')
      .then(m => m.StudentExamComponent)
  },

  // INVALID ROUTE
  {
    path: '**',
    redirectTo: 'login'
  }

];