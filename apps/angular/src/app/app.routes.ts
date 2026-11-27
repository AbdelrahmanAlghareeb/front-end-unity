import { inject } from '@angular/core';
import { Router, type CanActivateFn, type Routes } from '@angular/router';
import { ContactDetail } from './pages/contact-detail';
import { ContactList } from './pages/contact-list';
import { ContactNew } from './pages/contact-new';
import { NotFound } from './pages/not-found';
import { Session } from './session';

// Functional guard: true to continue, a UrlTree to redirect
const signedInGuard: CanActivateFn = () =>
  inject(Session).signedIn() ||
  inject(Router).createUrlTree(['/'], { queryParams: { signin: 'required' } });

export const routes: Routes = [
  { path: '', component: ContactList },
  { path: 'contacts/new', component: ContactNew, canActivate: [signedInGuard] },
  { path: 'contacts/:id', component: ContactDetail },
  // Loaded only when visited
  { path: 'settings', loadComponent: () => import('./pages/settings').then((m) => m.Settings) },
  { path: '**', component: NotFound },
];
