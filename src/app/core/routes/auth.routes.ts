import { Routes } from '@angular/router';
import { APP_ROUTE_PATHS } from './route-paths';

export const AUTH_ROUTES: Routes = [
  {
    path: APP_ROUTE_PATHS.login,
    loadComponent: () => import('../../features/auth/login/login').then((module) => module.Login),
  },
];