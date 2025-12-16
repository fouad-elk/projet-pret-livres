import { Routes } from '@angular/router';

export const securityRoutes: Routes = [
  {
    path: 'signin',
    loadComponent: () => import('./page/sign-in-page/sign-in-page').then(m => m.SignInPage)
  },

  {
    path: 'signup',
    loadComponent: () => import('./page/sign-up-page/sign-up-page').then(m => m.SignUpPage)
  },

  {
    path: '',
    redirectTo: 'signin',
    pathMatch: 'full'
  }
];