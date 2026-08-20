import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./login/login').then(m => m.Login)
  },

  {
    path: 'register',
    loadComponent: () =>
      import('./register/register').then(m => m.Register)
  },

  {
    path: 'forgot-password',
    loadComponent: () =>
      import('./forgot-password/forgot-password')
        .then(m => m.ForgotPassword)
  },
 {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/dashboard')
        .then(m => m.Dashboard)
  },
  {
  path: 'student',
  loadComponent: () =>
    import('./student/student')
      .then(m => m.Student)
},
{
  path: 'reports',
  loadComponent: () =>
    import('./reports/reports')
      .then(m => m.Reports)
},
{
  path: 'settings',
  loadComponent: () =>
    import('./settings/settings')
      .then(m => m.Settings)
}
];