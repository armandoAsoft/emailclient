import { Routes } from '@angular/router';
import { authGuard } from './auth/auth-guard';

export const routes: Routes = [
  {
    path: 'inbox',
    loadChildren: () => import('./inbox/inbox.routing').then(r => r.InboxRoutes),
    // canActivate: [authGuard]
  },
  {
    path: 'signout',
    loadComponent: () => import('./auth/signout/signout.component').then(m => m.SignoutComponent)
  },
  {
    path: 'signup',
    loadComponent: () => import('./auth/signup/signup.component').then(m => m.SignupComponent)
  },
  {
    path: '',
    loadComponent: () => import('./auth/signin/signin.component').then(m => m.SigninComponent)
  }
];
