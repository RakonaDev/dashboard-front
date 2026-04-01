import { Routes } from '@angular/router';
import { AUTH_ROUTES, DASHBOARD_ROUTES, PUBLIC_ROUTES, APP_ROUTE_PATHS } from './core/routes';

export const routes: Routes = [
  ...PUBLIC_ROUTES,
  ...AUTH_ROUTES,
  ...DASHBOARD_ROUTES,
  {
    path: '**',
    redirectTo: APP_ROUTE_PATHS.home,
  },
];
