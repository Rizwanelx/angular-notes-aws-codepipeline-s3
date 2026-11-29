import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then(m => m.HomeComponent),
  },
  {
    path: 'login',
    loadComponent: () => import('./features/login/login').then(m => m.LoginComponent),
  },
  {
    path: 'notes',
    loadComponent: () => import('./features/notes/notes').then(m => m.NotesComponent),
    canActivate: [authGuard],
  },
  { path: '**', redirectTo: '' },
];
