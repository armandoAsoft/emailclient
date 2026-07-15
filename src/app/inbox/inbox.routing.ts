import { Routes } from "@angular/router";
import { emailResolver } from "./email-resolver";
import { authGuard } from "../auth/auth-guard";

export const InboxRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home.component').then(m => m.HomeComponent),
    children: [
      {
        path: 'not-found',
        loadComponent: () => import('./not-found/not-found.component').then(m => m.NotFoundComponent)
      },
      {
        path: ':id',
        loadComponent: () => import('./email-show/email-show.component').then(m => m.EmailShowComponent),
        canActivate: [authGuard],
        resolve: {
          email: emailResolver
        }
      },
      {
        path: '',
        loadComponent: () => import('./placeholder/placeholder.component').then(m => m.PlaceholderComponent),
        canActivate: [authGuard]
      },
      {
        path: '**',
        redirectTo: 'not-found'
      }
    ]
  },
]