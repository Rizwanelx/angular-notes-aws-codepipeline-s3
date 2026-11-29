import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'notes', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./features/login/login').then(m => m.LoginComponent),
  },
  {
    path: 'notes',
    loadComponent: () => import('./features/notes/notes').then(m => m.NotesComponent),
    canActivate: [authGuard],
  },
  { path: '**', redirectTo: 'notes' },
];
