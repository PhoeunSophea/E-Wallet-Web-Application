import { Routes } from '@angular/router';
import { authGuard } from './auth';
import { Dashboard } from './pages/dashboard';
import { Detail } from './pages/detail';
import { History } from './pages/history';
import { Login } from './pages/login';
import { Transfer } from './pages/transfer';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
  { path: 'history', component: History, canActivate: [authGuard] },
  { path: 'history/:id', component: Detail, canActivate: [authGuard] },
  { path: 'transfer', component: Transfer, canActivate: [authGuard] },
  { path: '**', redirectTo: 'dashboard' },
];
